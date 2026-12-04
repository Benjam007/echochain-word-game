// Echochain UI: renders the chain, tiles and HUD, runs the clock, and turns
// keystrokes, button clicks and on-screen keyboard taps into moves through
// the pure logic in logic.js. Version 2 adds a live preview (points, time
// and echo strength as you type), the Echo Quest card, Rescue Echo guidance,
// milestone and level-up messages, richer end-of-round stats, and saved
// personal bests on the start screen.
import {
  MODES, QUEST_POINTS, applyHint, applyReject, applySwap, applyWord, continuationCount,
  continuationsAfter, createGame, dailyGame, echoBonusFor, findHint, isStuck,
  levelFor, linksPlayed, multiplierForStreak, rankTitle, requiredPrefix,
  rescueLetter, scoreWord, shareText, timeBonusFor, validateWord,
} from './logic.js';
import {
  isMuted, playAccept, playEnd, playGolden, playMilestone, playQuest,
  playReject, playRescue, playTick, setMuted,
} from './audio.js';
import { buildShot } from './shots.js';

const $ = (id) => document.getElementById(id);
const els = {
  chain: $('chain'), chainCount: $('chainCount'), nextPrefix: $('nextPrefix'),
  echoCount: $('echoCount'), goldenBadge: $('goldenBadge'), rescueBadge: $('rescueBadge'),
  score: $('score'), streak: $('streak'), level: $('level'), best: $('best'),
  timerBar: $('timerBar'), timerText: $('timerText'),
  questText: $('questText'), questDone: $('questDone'), questCard: $('questCard'),
  tiles: $('tiles'), preview: $('preview'), message: $('message'),
  keyboard: $('keyboard'), bestsLine: $('bestsLine'),
  startOverlay: $('startOverlay'), howtoOverlay: $('howtoOverlay'), endOverlay: $('endOverlay'),
};

let state = null;
let typed = '';
let selectedMode = 'rush';
let paused = false;
let timerId = null;
let lastWholeSecond = null;
let shotMode = false;

function bestKey(mode) { return `echochain-best-${mode}`; }
function bestChainKey(mode) { return `echochain-bestchain-${mode}`; }
function loadBest(mode) { return Number(localStorage.getItem(bestKey(mode)) ?? 0); }
function loadBestChain(mode) { return Number(localStorage.getItem(bestChainKey(mode)) ?? 0); }
function saveBests(mode, score, links) {
  if (score > loadBest(mode)) localStorage.setItem(bestKey(mode), String(score));
  if (links > loadBestChain(mode)) localStorage.setItem(bestChainKey(mode), String(links));
  const games = Number(localStorage.getItem('echochain-games') ?? 0) + 1;
  localStorage.setItem('echochain-games', String(games));
}

/** Start-screen line of personal bests, so returning players see progress. */
function renderBests() {
  const games = Number(localStorage.getItem('echochain-games') ?? 0);
  if (!games) {
    els.bestsLine.textContent = 'First chain? The preview under the tiles teaches the echoes as you type.';
    return;
  }
  const parts = Object.keys(MODES)
    .filter((m) => loadBest(m) > 0)
    .map((m) => `${MODES[m].label} ${loadBest(m)} pts · ${loadBestChain(m)} links`);
  els.bestsLine.textContent = `Your bests — ${parts.join('  ·  ')}  ·  ${games} rounds played`;
}

function showMessage(text, kind = '') {
  els.message.textContent = text;
  els.message.className = `message ${kind}`;
}

/** Word card HTML with the echoed letters highlighted: the first two (the echo
 *  in) and last two (the echo out); seed and bridge words highlight the tail. */
function wordCardHtml(word, index) {
  const isSeed = index === 0;
  const isBridge = state.bridges.has(index);
  const letters = [...word].map((ch, i) => {
    const echoed = isSeed || isBridge ? i >= word.length - 2 : i < 2 || i >= word.length - 2;
    return echoed ? `<b>${ch}</b>` : ch;
  }).join('');
  const tag = isSeed ? ' <span class="seed-tag">START</span>' : isBridge ? ' <span class="seed-tag">BRIDGE</span>' : '';
  return `<span class="word-card${isSeed || isBridge ? ' seed' : ''}">${letters}${tag}</span>`;
}

function renderChain(lastGain = 0) {
  els.chain.innerHTML = state.chain.map((word, i) => {
    const arrow = i === 0 ? '' : '<span class="link-arrow">→</span>';
    const gain = i === state.chain.length - 1 && lastGain > 0 ? `<span class="gain">+${lastGain}</span>` : '';
    return `<li>${arrow}${wordCardHtml(word, i)}${gain}</li>`;
  }).join('');
  els.chain.scrollTop = els.chain.scrollHeight;
  const links = linksPlayed(state);
  const target = MODES[state.mode].target;
  els.chainCount.textContent = target ? `${links} / ${target} links` : `${links} links`;
}

function renderHud() {
  els.score.textContent = state.score;
  const mult = multiplierForStreak(state.streak);
  els.streak.textContent = `×${mult} (${state.streak})`;
  els.streak.classList.toggle('hot', mult > 1);
  els.level.textContent = levelFor(state.accepted + 1).level;
  els.best.textContent = Math.max(loadBest(state.mode), state.score);
  const stuck = isStuck(state);
  els.nextPrefix.textContent = stuck ? rescueLetter(state) : requiredPrefix(state);
  els.echoCount.textContent = stuck
    ? `· ${requiredPrefix(state)} is a dead echo`
    : `· ${continuationCount(state)} echoes possible`;
  els.goldenBadge.hidden = !state.golden;
  els.rescueBadge.hidden = !stuck;
  if (stuck) {
    els.rescueBadge.textContent = `RESCUE ECHO — start with ${rescueLetter(state)} at half points, or Bridge for free`;
  }
  els.questText.textContent = state.quest ? state.quest.label : '—';
  els.questDone.textContent = state.questsDone ? `(${state.questsDone} done)` : '';
  renderTimer();
}

function renderTimer() {
  if (!MODES[state.mode].timed) {
    els.timerBar.style.width = '100%';
    els.timerBar.classList.remove('low');
    els.timerText.textContent = 'No clock';
    return;
  }
  const total = MODES[state.mode].seconds;
  const pct = Math.max(0, Math.min(100, (state.timeLeft / total) * 100));
  els.timerBar.style.width = `${pct}%`;
  els.timerBar.classList.toggle('low', state.timeLeft <= 10);
  els.timerText.textContent = `${Math.ceil(state.timeLeft)}s`;
}

function renderTiles() {
  const prefix = requiredPrefix(state);
  const slots = Math.max(typed.length, 6);
  let html = '';
  for (let i = 0; i < slots; i++) {
    const letter = typed[i] ?? '';
    const ghost = !letter && i < 2 ? prefix[i] : '';
    const wrong = letter && i < 2 && letter !== prefix[i] && !isStuck(state);
    const classes = ['tile', i < 2 ? 'required' : '', ghost ? 'ghost' : '', wrong ? 'wrong' : '', letter ? 'pop' : ''].join(' ');
    html += `<div class="${classes}">${letter || ghost}</div>`;
  }
  els.tiles.innerHTML = html;
  renderPreview();
  renderKeyboard();
}

/** Live preview: what the typed word would earn, and whether its ending
 *  keeps the chain alive — the foresight that turns guessing into strategy. */
function renderPreview() {
  if (!state || state.over) { els.preview.textContent = ''; els.preview.className = 'preview'; return; }
  const prefix = requiredPrefix(state);
  const { minLength, level } = levelFor(state.accepted + 1);
  if (!typed) {
    els.preview.textContent = isStuck(state)
      ? `Dead echo — Rescue: type a word starting with ${rescueLetter(state)} (half points), or press Bridge.`
      : `Type a word starting with ${prefix} · ${continuationCount(state)} echoes in the dictionary`;
    els.preview.className = `preview ${isStuck(state) ? 'warn' : ''}`;
    return;
  }
  const verdict = validateWord(state, typed);
  if (!verdict.ok) {
    const notes = {
      'too-short': `${typed} — level ${level} needs ${minLength}+ letters.`,
      'wrong-start': verdict.stuck
        ? `${typed} — Rescue Echoes start with ${rescueLetter(state)}.`
        : `${typed} — must start with ${prefix}.`,
      used: `${typed} — already in this chain.`,
      'not-a-word': `${typed} — not in the dictionary yet.`,
      empty: '',
    };
    els.preview.textContent = notes[verdict.reason] ?? '';
    els.preview.className = 'preview bad';
    return;
  }
  const echo = echoBonusFor(state, verdict.word);
  const questDone = state.quest && state.quest.check(verdict.word, { continuations: echo.continuations });
  const pts = scoreWord(state, verdict.word) + (questDone ? QUEST_POINTS : 0);
  const secs = MODES[state.mode].timed ? ` · +${timeBonusFor(state, verdict.word).toFixed(1)}s` : '';
  const ending = verdict.word.slice(-2);
  const echoNote = echo.kind === 'dead'
    ? ` · ends ${ending} — dead echo, Rescue will match ${verdict.word.slice(-1)}`
    : echo.kind === 'risky'
      ? ` · ends ${ending} — tight echo, ${echo.continuations} follow-ups (+40)`
      : echo.kind === 'open'
        ? ` · ends ${ending} — open echo, ${echo.continuations} follow-ups (+20)`
        : ` · ends ${ending} — ${echo.continuations} follow-ups`;
  const questNote = questDone ? ` · completes the quest (+${QUEST_POINTS})` : '';
  const rescueNote = verdict.rescue ? ' · Rescue Echo, half points' : '';
  els.preview.textContent = `✓ ${verdict.word} · +${pts} pts${secs}${echoNote}${questNote}${rescueNote}`;
  els.preview.className = `preview ${echo.kind === 'dead' ? 'warn' : 'good'}`;
}

/** On-screen keyboard for mouse and touch players; the two echo letters glow. */
const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
function renderKeyboard() {
  const prefix = state ? requiredPrefix(state) : '';
  const stuck = state ? isStuck(state) : false;
  const hot = stuck ? rescueLetter(state) : prefix;
  let html = '';
  for (const row of KEY_ROWS) {
    html += '<div class="key-row">';
    for (const ch of row) {
      html += `<button type="button" class="key${hot.includes(ch) ? ' hot' : ''}" data-key="${ch}">${ch}</button>`;
    }
    html += '</div>';
  }
  html += '<div class="key-row">'
    + '<button type="button" class="key wide" data-key="Backspace">⌫ Delete</button>'
    + '<button type="button" class="key wide primary" data-key="Enter">Play ⏎</button></div>';
  els.keyboard.innerHTML = html;
}

function renderAll(lastGain = 0) {
  renderChain(lastGain);
  renderHud();
  renderTiles();
}

function startTimer() {
  stopTimer();
  if (!MODES[state.mode].timed) return;
  timerId = setInterval(() => {
    if (paused || state.over) return;
    state.timeLeft = Math.max(0, state.timeLeft - 0.1);
    state.playedSeconds += 0.1;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 5 && whole > 0) playTick();
    }
    renderTimer();
    if (state.timeLeft <= 0) endGame();
  }, 100);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

function newGame(mode) {
  selectedMode = mode;
  if (mode === 'daily') {
    state = dailyGame(new Date().toISOString().slice(0, 10));
  } else {
    state = createGame({ mode });
  }
  typed = '';
  paused = false;
  lastWholeSecond = null;
  $('pauseBtn').textContent = 'Pause';
  els.startOverlay.hidden = true;
  els.endOverlay.hidden = true;
  els.howtoOverlay.hidden = true;
  const target = MODES[mode].target;
  showMessage(target
    ? `${MODES[mode].label}: reach ${target} links. Echo ${requiredPrefix(state)} to begin.`
    : `Echo ${requiredPrefix(state)} — type a word starting with those letters.`);
  renderAll();
  startTimer();
}

function endGame() {
  state.over = true;
  state.golden = false;
  stopTimer();
  if (!shotMode) saveBests(state.mode, state.score, linksPlayed(state));
  playEnd(state.won);
  $('endTitle').textContent = state.won
    ? (state.mode === 'daily' ? 'Daily complete!' : 'Quest complete!')
    : 'Time!';
  $('endRank').textContent = rankTitle(state);
  $('statScore').textContent = state.score;
  $('statLinks').textContent = linksPlayed(state);
  $('statStreak').textContent = state.bestStreak;
  $('statAccuracy').textContent = state.attempts ? `${Math.round((state.accepted / state.attempts) * 100)}%` : '—';
  $('statLongest').textContent = state.longestWord || '—';
  $('statQuests').textContent = state.questsDone;
  const wpm = state.playedSeconds > 5 ? Math.round(state.accepted / (state.playedSeconds / 60)) : null;
  const bits = [];
  if (state.bestWord) bits.push(`Best word: ${state.bestWord} (+${state.bestGain})`);
  if (wpm) bits.push(`${wpm} words/min`);
  if (state.rescuesUsed) bits.push(`${state.rescuesUsed} rescue${state.rescuesUsed === 1 ? '' : 's'}`);
  if (state.hintsUsed) bits.push(`${state.hintsUsed} hint${state.hintsUsed === 1 ? '' : 's'}`);
  $('endExtra').textContent = bits.join(' · ');
  $('endChain').textContent = state.chain.join(' → ');
  $('shareText').value = shareText(state);
  els.endOverlay.hidden = false;
  renderHud();
  renderPreview();
}

function submitWord() {
  if (!state || state.over || paused) return;
  const wasGolden = state.golden;
  const levelBefore = levelFor(state.accepted + 1).level;
  const verdict = validateWord(state, typed);
  if (!verdict.ok) {
    applyReject(state);
    playReject();
    els.tiles.classList.remove('shake');
    void els.tiles.offsetWidth;
    els.tiles.classList.add('shake');
    const last = state.chain[state.chain.length - 1];
    const reasons = {
      empty: 'Type a word first.',
      'too-short': `Too short — level ${levelFor(state.accepted + 1).level} needs ${verdict.minLength}+ letters.`,
      'wrong-start': verdict.stuck
        ? `Dead echo — a Rescue Echo starts with ${rescueLetter(state)}, or press Bridge.`
        : `Must start with ${verdict.prefix} — the echo of ${last}.`,
      used: `${verdict.word} is already in this chain.`,
      'not-a-word': `${verdict.word} is not in the dictionary — try another.`,
    };
    showMessage(reasons[verdict.reason] ?? 'That word does not fit.', 'bad');
    renderAll();
    if (state.timeLeft <= 0 && MODES[state.mode].timed) endGame();
    return;
  }
  const gain = applyWord(state, verdict.word);
  if (verdict.rescue) playRescue();
  else playAccept(state.streak);
  if (wasGolden && verdict.word.length >= 6) playGolden();
  if (state.lastQuestBonus) {
    playQuest();
    els.questCard.classList.remove('quest-flash');
    void els.questCard.offsetWidth;
    els.questCard.classList.add('quest-flash');
  }
  typed = '';
  const links = linksPlayed(state);
  const levelAfter = levelFor(state.accepted + 1).level;
  let note = '';
  if (state.lastQuestBonus) note = ` Quest complete: ${state.lastQuestLabel} (+${state.lastQuestBonus})!`;
  else if (levelAfter > levelBefore) note = ` Level ${levelAfter} — words now need ${levelFor(state.accepted + 1).minLength}+ letters.`;
  else if (links > 0 && links % 5 === 0) { note = ` ${links} links — ${rankTitle(state)} pace!`; playMilestone(); }
  const stuckNote = isStuck(state) ? ` ${requiredPrefix(state)} is a dead echo — Rescue with ${rescueLetter(state)}.` : '';
  showMessage(`+${gain} — ${verdict.word}!${note} Next starts with ${isStuck(state) ? rescueLetter(state) : requiredPrefix(state)}.${stuckNote}`, 'good');
  renderAll(gain);
  if (state.over) endGame();
}

function useHint() {
  if (!state || state.over || paused) return;
  const stuck = isStuck(state);
  const hint = applyHint(state);
  if (!hint) {
    showMessage(`No word can follow ${requiredPrefix(state)} — a Bridge is free.`, 'bad');
    return;
  }
  typed = hint;
  showMessage(stuck
    ? `Rescue hint: ${hint} — press Enter to play it at half points. (−5s, streak reset)`
    : `Hint: ${hint} — press Enter to play it. (−5s, streak reset)`);
  renderAll();
}

function useSwap() {
  if (!state || state.over || paused) return;
  const wasStuck = isStuck(state);
  const next = applySwap(state);
  typed = '';
  showMessage(wasStuck
    ? `That ending was stuck, so the Bridge is free: ${next} joins your chain. Echo ${requiredPrefix(state)}.`
    : `Bridge: ${next} joins your chain (−10s). Echo ${requiredPrefix(state)}.`);
  renderAll();
}

function togglePause(force) {
  if (!state || state.over) return;
  paused = force ?? !paused;
  $('pauseBtn').textContent = paused ? 'Resume' : 'Pause';
  showMessage(paused ? 'Paused — press Esc or Resume to keep chaining.' : `Echo ${requiredPrefix(state)} — keep going!`);
}

function handleKey(key) {
  if (!els.startOverlay.hidden) {
    if (key === 'Enter') newGame(selectedMode);
    return;
  }
  if (!els.howtoOverlay.hidden) {
    if (key === 'Escape' || key === 'Enter') els.howtoOverlay.hidden = true;
    return;
  }
  if (!els.endOverlay.hidden) {
    if (key === 'Enter') newGame(selectedMode);
    return;
  }
  if (key === 'Escape') { togglePause(); return; }
  if (key === '?') { els.howtoOverlay.hidden = false; return; }
  if (paused) return;
  if (key === 'Enter') { submitWord(); return; }
  if (key === 'Backspace') {
    typed = typed.slice(0, -1);
    renderTiles();
    return;
  }
  if (/^[a-zA-Z]$/.test(key) && typed.length < 15) {
    typed += key.toUpperCase();
    renderTiles();
  }
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Backspace') event.preventDefault();
  handleKey(event.key);
});
els.keyboard.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-key]');
  if (btn) handleKey(btn.dataset.key);
});

$('playBtn').addEventListener('click', submitWord);
$('hintBtn').addEventListener('click', useHint);
$('swapBtn').addEventListener('click', useSwap);
$('pauseBtn').addEventListener('click', () => togglePause());
$('howtoBtn').addEventListener('click', () => { els.howtoOverlay.hidden = false; });
$('howtoClose').addEventListener('click', () => { els.howtoOverlay.hidden = true; });
$('startBtn').addEventListener('click', () => newGame(selectedMode));
$('againBtn').addEventListener('click', () => newGame(selectedMode));
$('menuBtn').addEventListener('click', () => {
  els.endOverlay.hidden = true;
  renderBests();
  els.startOverlay.hidden = false;
});
$('copyBtn').addEventListener('click', async () => {
  const text = $('shareText').value;
  try {
    await navigator.clipboard.writeText(text);
    $('copyBtn').textContent = 'Copied!';
  } catch {
    $('shareText').select();
    $('copyBtn').textContent = 'Select + copy';
  }
  setTimeout(() => { $('copyBtn').textContent = 'Copy result'; }, 1600);
});
$('soundBtn').addEventListener('click', () => {
  setMuted(!isMuted());
  $('soundBtn').textContent = isMuted() ? 'Sound: off' : 'Sound: on';
});
document.querySelectorAll('.mode-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.mode-card').forEach((c) => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedMode = card.dataset.mode;
  });
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state && !state.over) togglePause(true);
});

/** Boot: a ?shot= scene for screenshots, otherwise the start screen. */
function boot() {
  const shotName = new URLSearchParams(location.search).get('shot');
  const shot = shotName ? buildShot(shotName) : null;
  if (shot) {
    shotMode = true;
    document.body.classList.add('shot-mode');
    state = shot.state;
    typed = shot.typed;
    els.startOverlay.hidden = true;
    renderAll(state.lastGain);
    showMessage(shot.message, shot.messageKind);
    if (shot.overlay === 'howto') els.howtoOverlay.hidden = false;
    if (shot.overlay === 'end') endGame();
    return;
  }
  state = createGame({ mode: 'rush', seedWord: 'PLANET' });
  renderBests();
  renderAll();
}

boot();
