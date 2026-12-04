// Echochain game logic: pure functions over a plain state object, no DOM.
// The twist: every word you play must begin with the last two letters of the
// word before it (PLANET -> ETCH -> CHAIR -> IRON ...), so the chain echoes.
// Version 2 adds Rescue Echoes (a one-letter echo when a two-letter ending is
// a dead end, so a chain never dies on NT/NG/SS), rotating Echo Quests,
// open/risky echo bonuses, bridge re-seeds that keep your chain, and two new
// modes (Blitz and Quest) alongside Rush, Daily and Practice.

import { WORD_SET, STARTERS, wordsStartingWith, wordsStartingWithLetter } from './words.js';

/** Points per letter: common letters 1, middling 2, awkward 3, rare 5. */
export const LETTER_POINTS = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 3, G: 2, H: 3, I: 1, J: 5, K: 4, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 5, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 5, Y: 3, Z: 5,
};

export const MODES = {
  rush: { label: 'Chain Rush', seconds: 60, timed: true },
  blitz: { label: 'Blitz', seconds: 30, timed: true, blurb: '30 seconds, hotter bonuses' },
  daily: { label: 'Daily Chain', seconds: 90, timed: true, target: 12 },
  quest: { label: 'Echo Quest', seconds: 120, timed: true, target: 15 },
  practice: { label: 'Practice', seconds: Infinity, timed: false },
};

/** Rotating mini-goals. Completing one pays bonus points and time, then the
 *  next quest is drawn, so every run asks for a different kind of word. */
export const QUESTS = [
  { id: 'long', label: 'Play a word of 7+ letters', check: (w) => w.length >= 7 },
  { id: 'rare', label: 'Play a word with J, Q, X or Z', check: (w) => /[JQXZ]/.test(w) },
  { id: 'open', label: 'End on an open echo (25+ follow-ups)', check: (w, ctx) => ctx.continuations >= 25 },
  { id: 'risky', label: 'End on a tight echo (1–6 follow-ups)', check: (w, ctx) => ctx.continuations >= 1 && ctx.continuations <= 6 },
  { id: 'vowels', label: 'Play a word with 3+ vowels', check: (w) => (w.match(/[AEIOU]/g) ?? []).length >= 3 },
  { id: 'double', label: 'Play a word with a double letter', check: (w) => /(.)\1/.test(w) },
  { id: 'unique', label: 'Play a word with no repeated letters', check: (w) => new Set(w).size === w.length },
  { id: 'ende', label: 'Play a word ending in E', check: (w) => w.endsWith('E') },
];
export const QUEST_POINTS = 150;
export const QUEST_TIME = 3;

/** Small deterministic PRNG so daily games and screenshot scenes repeat exactly. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Hash a string to a 32-bit seed (used for the daily game). */
export function seedFromString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Difficulty ramp: longer chains demand longer words and pay less time back.
 *  `chainLength` counts the starter, so 6 means five links already played. */
export function levelFor(chainLength) {
  if (chainLength >= 14) return { level: 3, minLength: 5, timeScale: 0.55 };
  if (chainLength >= 6) return { level: 2, minLength: 4, timeScale: 0.8 };
  return { level: 1, minLength: 3, timeScale: 1 };
}

/** Streak multiplier: clean runs of words are worth more. */
export function multiplierForStreak(streak) {
  if (streak >= 10) return 5;
  if (streak >= 6) return 3;
  if (streak >= 3) return 2;
  return 1;
}

/** Is this an accepted dictionary word? Plurals and common endings count,
 *  including -ies/-ied, comparatives and -ness, so everyday words like
 *  "happier" or "kindness" are never refused. */
export function isDictionaryWord(word) {
  if (WORD_SET.has(word)) return true;
  const has = (w) => WORD_SET.has(w);
  if (word.endsWith('IES') && has(word.slice(0, -3) + 'Y')) return true;
  if (word.endsWith('IED') && has(word.slice(0, -3) + 'Y')) return true;
  if (word.endsWith('IER') && has(word.slice(0, -3) + 'Y')) return true;
  if (word.endsWith('IEST') && has(word.slice(0, -4) + 'Y')) return true;
  if (word.endsWith('ES') && has(word.slice(0, -2))) return true;
  if (word.endsWith('S') && has(word.slice(0, -1))) return true;
  if (word.endsWith('ED') && (has(word.slice(0, -2)) || has(word.slice(0, -1)))) return true;
  if (word.endsWith('ING') && (has(word.slice(0, -3)) || has(word.slice(0, -3) + 'E'))) return true;
  if (word.endsWith('EST') && (has(word.slice(0, -3)) || has(word.slice(0, -3) + 'E') || has(word.slice(0, -4)))) return true;
  if (word.endsWith('ER') && (has(word.slice(0, -2)) || has(word.slice(0, -2) + 'E') || has(word.slice(0, -3)))) return true;
  if (word.endsWith('LY') && has(word.slice(0, -2))) return true;
  if (word.endsWith('NESS') && has(word.slice(0, -4))) return true;
  return false;
}

/** Draw a quest different from the current one. */
function drawQuest(rng, currentId = null) {
  const pool = QUESTS.filter((q) => q.id !== currentId);
  return pool[Math.floor(rng() * pool.length)];
}

/** Start a game. `seedWord` opens the chain; the player must echo its last two letters. */
export function createGame({ mode = 'rush', seedWord = null, rng = Math.random } = {}) {
  const starter = (seedWord ?? STARTERS[Math.floor(rng() * STARTERS.length)]).toUpperCase();
  return {
    mode,
    chain: [starter],
    bridges: new Set(),
    used: new Set([starter]),
    score: 0,
    streak: 0,
    bestStreak: 0,
    attempts: 0,
    accepted: 0,
    hintsUsed: 0,
    swapsUsed: 0,
    rescuesUsed: 0,
    questsDone: 0,
    quest: drawQuest(rng),
    lastQuestBonus: 0,
    lastQuestLabel: '',
    bestWord: '',
    bestGain: 0,
    longestWord: '',
    playedSeconds: 0,
    timeLeft: MODES[mode].seconds,
    golden: false,
    over: false,
    won: false,
    lastGain: 0,
    rng,
  };
}

/** Links played so far (bridge re-seeds do not count as links). */
export function linksPlayed(state) {
  return state.accepted;
}

/** Effective chain length for levels: starter plus links played. */
function effectiveLength(state) {
  return state.accepted + 1;
}

/** The two letters the next word must start with. */
export function requiredPrefix(state) {
  const last = state.chain[state.chain.length - 1];
  return last.slice(-2);
}

/** The single letter a Rescue Echo must start with. */
export function rescueLetter(state) {
  const last = state.chain[state.chain.length - 1];
  return last.slice(-1);
}

/** How many dictionary words can follow a two-letter prefix right now. */
export function continuationCount(state, prefix = requiredPrefix(state)) {
  const { minLength } = levelFor(effectiveLength(state));
  return wordsStartingWith(prefix).filter((w) => w.length >= minLength && !state.used.has(w)).length;
}

/** How many words could follow if `word` were played (its ending's strength). */
export function continuationsAfter(state, word) {
  const { minLength } = levelFor(effectiveLength(state) + 1);
  return wordsStartingWith(word.slice(-2))
    .filter((w) => w.length >= minLength && !state.used.has(w) && w !== word).length;
}

/** True when no word can follow the current two-letter echo. */
export function isStuck(state) {
  return continuationCount(state) === 0;
}

/** Would this word be a Rescue Echo (one-letter match out of a dead end)? */
export function isRescueWord(state, word) {
  return isStuck(state) && !word.startsWith(requiredPrefix(state)) && word.startsWith(rescueLetter(state));
}

/** Why a word was refused, or ok. Reasons drive the on-screen feedback.
 *  When the chain is stuck, a word matching only the last letter is accepted
 *  as a Rescue Echo instead of refusing the player outright. */
export function validateWord(state, raw) {
  const word = (raw ?? '').toUpperCase().replace(/[^A-Z]/g, '');
  const { minLength } = levelFor(effectiveLength(state));
  if (!word) return { ok: false, word, reason: 'empty' };
  if (word.length < minLength) return { ok: false, word, reason: 'too-short', minLength };
  const rescue = isRescueWord(state, word);
  if (!word.startsWith(requiredPrefix(state)) && !rescue) {
    return { ok: false, word, reason: 'wrong-start', prefix: requiredPrefix(state), stuck: isStuck(state) };
  }
  if (state.used.has(word)) return { ok: false, word, reason: 'used' };
  if (!isDictionaryWord(word)) return { ok: false, word, reason: 'not-a-word' };
  return { ok: true, word, rescue };
}

/** Echo bonus: open endings (many follow-ups) pay a little, tight endings
 *  that still live pay more, and a dead ending pays nothing extra — the
 *  Rescue Echo will save the chain, but the bonus rewards foresight. */
export function echoBonusFor(state, word) {
  const n = continuationsAfter(state, word);
  if (n >= 25) return { bonus: 20, kind: 'open', continuations: n };
  if (n >= 1 && n <= 6) return { bonus: 40, kind: 'risky', continuations: n };
  return { bonus: 0, kind: n === 0 ? 'dead' : 'plain', continuations: n };
}

/** Points a word earns right now: letter points, length bonus, streak and
 *  golden multipliers, the echo bonus, and a half-points rescue tax. */
export function scoreWord(state, word) {
  let letters = 0;
  for (const ch of word) letters += LETTER_POINTS[ch] ?? 1;
  const lengthBonus = 1 + Math.max(0, word.length - 4) * 0.25;
  const goldenBonus = state.golden && word.length >= 6 ? 2 : 1;
  const rescueTax = isRescueWord(state, word) ? 0.5 : 1;
  const base = Math.round(letters * 10 * lengthBonus * multiplierForStreak(state.streak) * goldenBonus * rescueTax);
  return base + echoBonusFor(state, word).bonus;
}

/** Seconds a word buys back: longer words buy more, higher levels buy less,
 *  and Blitz pays hotter bonuses to match its shorter clock. */
export function timeBonusFor(state, word) {
  const { timeScale } = levelFor(effectiveLength(state));
  const modeScale = state.mode === 'blitz' ? 1.4 : 1;
  return (1 + Math.max(0, word.length - 3) * 0.6) * timeScale * modeScale;
}

/** Play a word that validateWord accepted. Returns the points gained,
 *  including any Echo Quest bonus the word completes. */
export function applyWord(state, word) {
  const rescue = isRescueWord(state, word);
  const ctx = { continuations: continuationsAfter(state, word) };
  let gain = scoreWord(state, word);
  state.chain.push(word);
  state.used.add(word);
  state.accepted += 1;
  state.attempts += 1;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  if (rescue) state.rescuesUsed += 1;
  if (gain > state.bestGain) { state.bestGain = gain; state.bestWord = word; }
  if (word.length > state.longestWord.length) state.longestWord = word;
  state.lastQuestBonus = 0;
  state.lastQuestLabel = '';
  if (state.quest && state.quest.check(word, ctx)) {
    state.questsDone += 1;
    state.lastQuestBonus = QUEST_POINTS;
    state.lastQuestLabel = state.quest.label;
    gain += QUEST_POINTS;
    if (MODES[state.mode].timed) state.timeLeft = Math.min(99, state.timeLeft + QUEST_TIME);
    state.quest = drawQuest(state.rng, state.quest.id);
  }
  state.score += gain;
  state.lastGain = gain;
  if (MODES[state.mode].timed) {
    state.timeLeft = Math.min(99, state.timeLeft + timeBonusFor(state, word));
  }
  state.golden = state.rng() < 0.25;
  const target = MODES[state.mode].target;
  if (target && state.accepted >= target) {
    state.over = true;
    state.won = true;
  }
  return gain;
}

/** A refused word breaks the streak and costs two seconds. */
export function applyReject(state) {
  state.attempts += 1;
  state.streak = 0;
  if (MODES[state.mode].timed) state.timeLeft = Math.max(0, state.timeLeft - 2);
}

/** Find one playable word for the hint button. Prefers words whose own ending
 *  keeps the chain alive, so a hint never walks the player into a dead end
 *  when a living word exists. When the chain is stuck, hints a Rescue Echo. */
export function findHint(state) {
  const { minLength } = levelFor(effectiveLength(state));
  const nextMin = levelFor(effectiveLength(state) + 1).minLength;
  let options = wordsStartingWith(requiredPrefix(state))
    .filter((w) => w.length >= minLength && !state.used.has(w));
  if (options.length === 0) {
    options = wordsStartingWithLetter(rescueLetter(state))
      .filter((w) => w.length >= minLength && !state.used.has(w));
    if (options.length === 0) return null;
  }
  const living = options.filter((w) => {
    const next = wordsStartingWith(w.slice(-2));
    return next.some((n) => n.length >= nextMin && !state.used.has(n) && n !== w);
  });
  const pool = living.length > 0 ? living : options;
  pool.sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
  return pool[Math.floor(state.rng() * Math.min(pool.length, 5))];
}

/** Bridge re-seed: a fresh starter joins the chain as a bridge link, keeping
 *  score, links and history — costs ten seconds, free when the chain is
 *  stuck, so changing direction never wipes a good run. */
export function applySwap(state) {
  const stuck = isStuck(state);
  let next = STARTERS[Math.floor(state.rng() * STARTERS.length)].toUpperCase();
  if (next === state.chain[state.chain.length - 1]) next = STARTERS[0].toUpperCase();
  state.chain.push(next);
  state.bridges.add(state.chain.length - 1);
  state.used.add(next);
  state.streak = 0;
  state.swapsUsed += 1;
  state.golden = false;
  if (MODES[state.mode].timed && !stuck) state.timeLeft = Math.max(1, state.timeLeft - 10);
  return next;
}

/** Use a hint: costs five seconds and the streak. Returns the hinted word or null. */
export function applyHint(state) {
  const hint = findHint(state);
  if (!hint) return null;
  state.hintsUsed += 1;
  state.streak = 0;
  if (MODES[state.mode].timed) state.timeLeft = Math.max(1, state.timeLeft - 5);
  return hint;
}

/** The daily game: same starter and target for everyone on a given date. */
export function dailyGame(dateText) {
  const rng = mulberry32(seedFromString(`echochain-${dateText}`));
  const starter = STARTERS[Math.floor(rng() * STARTERS.length)];
  return createGame({ mode: 'daily', seedWord: starter, rng });
}

/** End-of-round title, from first links to legend. */
export function rankTitle(state) {
  const links = state.accepted;
  if (state.won && state.mode === 'daily') return 'Daily Champion';
  if (state.won) return 'Quest Champion';
  if (links >= 20) return 'Lexicon Legend';
  if (links >= 14) return 'Chain Master';
  if (links >= 9) return 'Word Weaver';
  if (links >= 5) return 'Link Builder';
  if (links >= 2) return 'Echo Starter';
  return 'First Echo';
}

/** Copyable result summary for sharing a finished round. */
export function shareText(state) {
  const links = state.accepted;
  const mode = MODES[state.mode].label;
  const chain = state.chain.join(' → ');
  const quests = state.questsDone ? `, ${state.questsDone} quests` : '';
  return `Echochain ${mode}: ${state.score} pts, ${links} links, best streak ${state.bestStreak}${quests} (${rankTitle(state)})\n${chain}`;
}
