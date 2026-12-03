// Echochain game logic: pure functions over a plain state object, no DOM.
// The twist: every word you play must begin with the last two letters of the
// word before it (PLANET -> ETCH -> CHAIR -> IRON ...), so the chain echoes.

import { WORD_SET, STARTERS, wordsStartingWith } from './words.js';

/** Points per letter: common letters 1, middling 2, awkward 3, rare 5. */
export const LETTER_POINTS = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 3, G: 2, H: 3, I: 1, J: 5, K: 4, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 5, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 5, Y: 3, Z: 5,
};

export const MODES = {
  rush: { label: 'Chain Rush', seconds: 60, timed: true },
  daily: { label: 'Daily Chain', seconds: 90, timed: true, target: 12 },
  practice: { label: 'Practice', seconds: Infinity, timed: false },
};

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

/** Difficulty ramp: longer chains demand longer words and pay less time back. */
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

/** Is this an accepted dictionary word? Plurals and common verb endings count. */
export function isDictionaryWord(word) {
  if (WORD_SET.has(word)) return true;
  if (word.endsWith('S') && WORD_SET.has(word.slice(0, -1))) return true;
  if (word.endsWith('ES') && WORD_SET.has(word.slice(0, -2))) return true;
  if (word.endsWith('ED') && (WORD_SET.has(word.slice(0, -2)) || WORD_SET.has(word.slice(0, -1)))) return true;
  if (word.endsWith('ING') && (WORD_SET.has(word.slice(0, -3)) || WORD_SET.has(word.slice(0, -3) + 'E'))) return true;
  if (word.endsWith('LY') && WORD_SET.has(word.slice(0, -2))) return true;
  return false;
}

/** Start a game. `seedWord` opens the chain; the player must echo its last two letters. */
export function createGame({ mode = 'rush', seedWord = null, rng = Math.random } = {}) {
  const starter = (seedWord ?? STARTERS[Math.floor(rng() * STARTERS.length)]).toUpperCase();
  return {
    mode,
    chain: [starter],
    used: new Set([starter]),
    score: 0,
    streak: 0,
    bestStreak: 0,
    attempts: 0,
    accepted: 0,
    hintsUsed: 0,
    swapsUsed: 0,
    timeLeft: MODES[mode].seconds,
    golden: false,
    over: false,
    won: false,
    lastGain: 0,
    rng,
  };
}

/** The two letters the next word must start with. */
export function requiredPrefix(state) {
  const last = state.chain[state.chain.length - 1];
  return last.slice(-2);
}

/** Why a word was refused, or ok. Reasons drive the on-screen feedback. */
export function validateWord(state, raw) {
  const word = (raw ?? '').toUpperCase().replace(/[^A-Z]/g, '');
  const { minLength } = levelFor(state.chain.length);
  if (!word) return { ok: false, word, reason: 'empty' };
  if (word.length < minLength) return { ok: false, word, reason: 'too-short', minLength };
  if (!word.startsWith(requiredPrefix(state))) return { ok: false, word, reason: 'wrong-start', prefix: requiredPrefix(state) };
  if (state.used.has(word)) return { ok: false, word, reason: 'used' };
  if (!isDictionaryWord(word)) return { ok: false, word, reason: 'not-a-word' };
  return { ok: true, word };
}

/** Points a word earns right now: letter points, length bonus, streak and golden multipliers. */
export function scoreWord(state, word) {
  let letters = 0;
  for (const ch of word) letters += LETTER_POINTS[ch] ?? 1;
  const lengthBonus = 1 + Math.max(0, word.length - 4) * 0.25;
  const goldenBonus = state.golden && word.length >= 6 ? 2 : 1;
  return Math.round(letters * 10 * lengthBonus * multiplierForStreak(state.streak) * goldenBonus);
}

/** Seconds a word buys back: longer words buy more, higher levels buy less. */
export function timeBonusFor(state, word) {
  const { timeScale } = levelFor(state.chain.length);
  return (1 + Math.max(0, word.length - 3) * 0.6) * timeScale;
}

/** Play a word that validateWord accepted. Returns the points gained. */
export function applyWord(state, word) {
  const gain = scoreWord(state, word);
  state.chain.push(word);
  state.used.add(word);
  state.score += gain;
  state.lastGain = gain;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.accepted += 1;
  state.attempts += 1;
  if (MODES[state.mode].timed) {
    state.timeLeft = Math.min(99, state.timeLeft + timeBonusFor(state, word));
  }
  state.golden = state.rng() < 0.25;
  if (state.mode === 'daily' && state.chain.length - 1 >= MODES.daily.target) {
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

/** Find one playable word for the hint button, or null when the chain is stuck.
 *  Prefers words whose own ending keeps the chain alive, so a hint never
 *  walks the player into a dead end when a living word exists. */
export function findHint(state) {
  const { minLength } = levelFor(state.chain.length);
  const options = wordsStartingWith(requiredPrefix(state))
    .filter((w) => w.length >= minLength && !state.used.has(w));
  if (options.length === 0) return null;
  const living = options.filter((w) => {
    const next = wordsStartingWith(w.slice(-2));
    return next.some((n) => n.length >= minLength && !state.used.has(n) && n !== w);
  });
  const pool = living.length > 0 ? living : options;
  pool.sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
  return pool[Math.floor(state.rng() * Math.min(pool.length, 5))];
}

/** Swap the seed word when a chain runs dry: fresh starter, costs ten seconds —
 *  free when no word can follow the current ending, so a chain never dead-ends. */
export function applySwap(state) {
  const stuck = findHint(state) === null;
  let next = STARTERS[Math.floor(state.rng() * STARTERS.length)].toUpperCase();
  if (next === state.chain[state.chain.length - 1]) next = STARTERS[0].toUpperCase();
  state.chain = [next];
  state.used = new Set([next]);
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
  const links = state.chain.length - 1;
  if (state.won) return 'Daily Champion';
  if (links >= 20) return 'Lexicon Legend';
  if (links >= 14) return 'Chain Master';
  if (links >= 9) return 'Word Weaver';
  if (links >= 5) return 'Link Builder';
  if (links >= 2) return 'Echo Starter';
  return 'First Echo';
}

/** Copyable result summary for sharing a finished round. */
export function shareText(state) {
  const links = state.chain.length - 1;
  const mode = MODES[state.mode].label;
  const chain = state.chain.join(' → ');
  return `Echochain ${mode}: ${state.score} pts, ${links} links, best streak ${state.bestStreak} (${rankTitle(state)})\n${chain}`;
}
