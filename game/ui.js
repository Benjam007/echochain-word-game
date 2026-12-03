// Echochain UI: renders the chain, tiles and HUD, runs the clock, and turns
// keystrokes and button clicks into moves through the pure logic in logic.js.
import {
  MODES, applyHint, applyReject, applySwap, applyWord, createGame, dailyGame,
  findHint, levelFor, multiplierForStreak, rankTitle, requiredPrefix, shareText,
  validateWord,
} from './logic.js';
import { isMuted, playAccept, playEnd, playGolden, playReject, playTick, setMuted } from './audio.js';
import { buildShot } from './shots.js';

const $ = (id) => document.getElementById(id);
const els = {
  chain: $('chain'), chainCount: $('chainCount'), nextPrefix: $('nextPrefix'),
  goldenBadge: $('goldenBadge'), score: $('score'), streak: $('streak'),
  level: $('level'), best: $('best'), timerBar: $('timerBar'), timerText: $('timerText'),
  tiles: $('tiles'), message: $('message'),
  startOverlay: $('startOverlay'), howtoOverlay: $('howtoOverlay'), endOverlay: $('endOverlay'),
};

let state = null;
let typed = '';
let selectedMode = 'rush';
let paused = false;
let timerId = null;
let lastWholeSecond = null;

function bestKey(mode) { return `echochain-best-${mode}`; }
function loadBest(mode) { return Number(localStorage.getItem(bestKey(mode)) ?? 0); }
function saveBest(mode, score) {
  if (score > loadBest(mode)) localStorage.setItem(bestKey(mode), String(score));
}

function showMessage(text, kind = '') {
  els.message.textContent = text;
  els.message.className = `message ${kind}`;
}

/** Word card HTML with the echoed letters highlighted: the first two (the echo
 *  in) and last two (the echo out); the seed word highlights only its tail. */
function wordCardHtml(word, isSeed) {
  const letters = [...word].map((ch, i) => {
    const echoed = isSeed ? i >= word.length - 2 : i < 2 || i >= word.length - 2;
    return echoed ? `<b>${ch}</b>` : ch;
  }).join('');
  const tag = isSeed ? ' <span class="seed-tag">START</span>' : '';
  return `<span class="word-card${isSeed ? ' seed' : ''}">${letters}${tag}</span>`;
}

function renderChain(lastGain = 0) {
  els.chain.innerHTML = state.chain.map((word, i) => {
    const arrow = i === 0 ? '' : '<span class="link-arrow">→</span>';
    const gain = i === state.chain.length - 1 && lastGain > 0 ? `<span class="gain">+${lastGain}</span>` : '';
    return `<li>${arrow}${wordCardHtml(word, i === 0)}${gain}</li>`;
  }).join('');
  els.chain.scrollTop = els.chain.scrollHeight;
  els.chainCount.textContent = `${state.chain.length - 1} links`;
}

function renderHud() {
  els.score.textContent = state.score;
  const mult = multiplierForStreak(state.streak);
  els.streak.textContent = `×${mult} (${state.streak})`;
  els.streak.classList.toggle('hot', mult > 1);
  els.level.textContent = levelFor(state.chain.length).level;
  els.best.textContent = Math.max(loadBest(state.mode), state.score);
  els.nextPrefix.textContent = requiredPrefix(state);
  els.goldenBadge.hidden = !state.golden;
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
    const wrong = letter && i < 2 && letter !== prefix[i];
    const classes = ['tile', i < 2 ? 'required' : '', ghost ? 'ghost' : '', wrong ? 'wrong' : '', letter ? 'pop' : ''].join(' ');
    html += `<div class="${classes}">${letter || ghost}</div>`;
  }
  els.tiles.innerHTML = html;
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
  els.startOverlay.hidden = true;
  els.endOverlay.hidden = true;
  els.howtoOverlay.hidden = true;
  showMessage(`Echo ${requiredPrefix(state)} — type a word starting with those letters.`);
  renderAll();
  startTimer();
}

function endGame() {
  state.over = true;
  state.golden = false;
  stopTimer();
  saveBest(state.mode, state.score);
  playEnd(state.won);
  $('endTitle').textContent = state.won ? 'Daily complete!' : 'Time!';
  $('endRank').textContent = rankTitle(state);
  $('statScore').textContent = state.score;
  $('statLinks').textContent = state.chain.length - 1;
  $('statStreak').textContent = state.bestStreak;
  $('statAccuracy').textContent = state.attempts ? `${Math.round((state.accepted / state.attempts) * 100)}%` : '—';
  $('endChain').textContent = state.chain.join(' → ');
  $('shareText').value = shareText(state);
  els.endOverlay.hidden = false;
  renderHud();
}

function submitWord() {
  if (!state || state.over || paused) return;
  const wasGolden = state.golden;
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
      'too-short': `Too short — level ${levelFor(state.chain.length).level} needs ${verdict.minLength}+ letters.`,
      'wrong-start': `Must start with ${verdict.prefix} — the echo of ${last}.`,
      used: `${verdict.word} is already in this chain.`,
      'not-a-word': `${verdict.word} is not in the dictionary — try another.`,
    };
    showMessage(reasons[verdict.reason] ?? 'That word does not fit.', 'bad');
    renderAll();
    if (state.timeLeft <= 0 && MODES[state.mode].timed) endGame();
    return;
  }
  const gain = applyWord(state, verdict.word);
  playAccept(state.streak);
  if (wasGolden && verdict.word.length >= 6) playGolden();
  typed = '';
  showMessage(`+${gain} — ${verdict.word}! Next starts with ${requiredPrefix(state)}.`, 'good');
  renderAll(gain);
  if (state.over) endGame();
}

function useHint() {
  if (!state || state.over || paused) return;
  const hint = applyHint(state);
  if (!hint) {
    showMessage(`No word can follow ${requiredPrefix(state)} — a new start is free.`, 'bad');
    return;
  }
  typed = hint;
  showMessage(`Hint: ${hint} — press Enter to play it. (−5s, streak reset)`);
  renderAll();
}

function useSwap() {
  if (!state || state.over || paused) return;
  const wasStuck = findHint(state) === null;
  const next = applySwap(state);
  typed = '';
  showMessage(wasStuck
    ? `That ending was stuck, so the new start is free: ${next}. Echo ${requiredPrefix(state)}.`
    : `New start: ${next} (−10s). Echo ${requiredPrefix(state)}.`);
  renderAll();
}

function togglePause(force) {
  if (!state || state.over) return;
  paused = force ?? !paused;
  $('pauseBtn').textContent = paused ? 'Resume' : 'Pause';
  showMessage(paused ? 'Paused — press Esc or Resume to keep chaining.' : `Echo ${requiredPrefix(state)} — keep going!`);
}

document.addEventListener('keydown', (event) => {
  if (!els.startOverlay.hidden) {
    if (event.key === 'Enter') newGame(selectedMode);
    return;
  }
  if (!els.howtoOverlay.hidden) {
    if (event.key === 'Escape' || event.key === 'Enter') els.howtoOverlay.hidden = true;
    return;
  }
  if (!els.endOverlay.hidden) {
    if (event.key === 'Enter') newGame(selectedMode);
    return;
  }
  if (event.key === 'Escape') { togglePause(); return; }
  if (event.key === '?') { els.howtoOverlay.hidden = false; return; }
  if (paused) return;
  if (event.key === 'Enter') { submitWord(); return; }
  if (event.key === 'Backspace') {
    typed = typed.slice(0, -1);
    renderTiles();
    return;
  }
  if (/^[a-zA-Z]$/.test(event.key) && typed.length < 15) {
    typed += event.key.toUpperCase();
    renderTiles();
  }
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
  renderAll();
}

boot();
