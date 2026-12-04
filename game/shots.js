// Echochain screenshot scenes: deterministic game states for ?shot=play|howto|end|daily,
// built by playing real words through the real rules, so each frame is a true game moment.
import { QUESTS, applyWord, createGame, dailyGame, mulberry32 } from './logic.js';

/** Play a fixed list of words into a fresh rush game. */
function playedChain(words, { seed = 7, timeLeft = 34 } = {}) {
  const state = createGame({ mode: 'rush', seedWord: words[0], rng: mulberry32(seed) });
  for (const word of words.slice(1)) applyWord(state, word);
  state.timeLeft = timeLeft;
  return state;
}

/** The state, typed input, overlay and message for one screenshot scene. */
export function buildShot(name) {
  if (name === 'play' || name === 'howto') {
    const state = playedChain(['PLANET', 'ETCH', 'CHASE', 'SEED', 'EDGE']);
    state.streak = 7;
    state.golden = true;
    state.quest = QUESTS.find((q) => q.id === 'long');
    state.questsDone = 1;
    return {
      state,
      typed: 'GEMSTONE',
      overlay: name === 'howto' ? 'howto' : null,
      message: `+${state.lastGain} — EDGE! Now echo GE. A golden link: 6+ letters scores double.`,
      messageKind: 'good',
    };
  }
  if (name === 'end') {
    const state = playedChain(
      ['PLANET', 'ETCH', 'CHASE', 'SEED', 'EDGE', 'GEM', 'EMBER', 'ERASE', 'SEVEN', 'ENGINE'],
      { timeLeft: 0 },
    );
    state.over = true;
    state.attempts = 11;
    state.bestStreak = 9;
    state.questsDone = 2;
    state.playedSeconds = 58;
    return { state, typed: '', overlay: 'end', message: '', messageKind: '' };
  }
  if (name === 'daily') {
    const state = dailyGame('2026-12-04');
    return {
      state,
      typed: '',
      overlay: null,
      message: 'Daily Chain: reach 12 links before the clock runs out. Echo the last two letters!',
      messageKind: '',
    };
  }
  return null;
}
