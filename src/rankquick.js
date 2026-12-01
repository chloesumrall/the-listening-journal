// Resumable rating-based ("quick") sorter.
//
// Every battle nudges Elo-style ratings, and pairings are Swiss-style
// (each song is matched against one of similar current rating), so each
// matchup is informative. There is no fixed finish line: after a single
// round every song has a rough placement, and the list sharpens the more
// you play. The whole state is plain JSON, so — exactly like the classic
// sorter — it saves after every battle and resumes where you left off.

const clone = (s) => JSON.parse(JSON.stringify(s));

// tiny deterministic RNG so round-building is pure (no Math.random)
function lcg(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}

// provisional ratings move fast, settle down as a song plays more games
const kFor = (games) => (games < 5 ? 40 : games < 15 ? 24 : 16);

// lay out one Swiss round: sort by rating (with jitter so pairings vary),
// then pair neighbors. Everyone plays once per round.
function buildRound(s) {
  const rnd = lcg((s.seed ^ Math.imul(s.roundCounter + 1, 2654435761)) >>> 0);
  const idx = s.pool.map((_, k) => k);
  const jitter = idx.map((k) => s.ratings[k] + (rnd() - 0.5) * 140);
  idx.sort((a, b) => jitter[b] - jitter[a]);
  const pairs = [];
  for (let k = 0; k + 1 < idx.length; k += 2) pairs.push([idx[k], idx[k + 1]]);
  if (idx.length % 2 === 1) { // odd one out: give it a matchup too
    const last = idx[idx.length - 1];
    pairs.push([last, idx[Math.floor(rnd() * (idx.length - 1))]]);
  }
  s.round = pairs; s.roundPos = 0; s.roundCounter++;
}

export function initRank(pool) {
  const n = pool.length;
  const s = {
    mode: 'quick',
    pool: pool.slice(),
    ratings: pool.map(() => 0),
    games: pool.map(() => 0),
    round: [], roundPos: 0, roundCounter: 0,
    seed: (Math.imul(n, 2654435761) ^ 0x9e3779b9) >>> 0,
    cmps: 0, done: false, result: null,
  };
  buildRound(s);
  return s;
}

export function advance(state) {
  const s = clone(state);
  if (s.done) return s;
  if (!s.round || s.roundPos >= s.round.length) buildRound(s);
  return s;
}

export function currentPair(s) {
  if (!s || s.done || !s.round || s.roundPos >= s.round.length) return null;
  const [a, b] = s.round[s.roundPos];
  return [s.pool[a], s.pool[b]];
}

export function choose(state, choice) {
  const s = clone(state);
  if (s.done) return s;
  if (!s.round || s.roundPos >= s.round.length) buildRound(s);
  const [a, b] = s.round[s.roundPos];
  const Ra = s.ratings[a], Rb = s.ratings[b];
  const ea = 1 / (1 + Math.pow(10, (Rb - Ra) / 400)); // expected score for a
  const sa = choice === 'a' ? 1 : choice === 'b' ? 0 : 0.5; // tie = draw
  s.ratings[a] = Ra + kFor(s.games[a]) * (sa - ea);
  s.ratings[b] = Rb + kFor(s.games[b]) * ((1 - sa) - (1 - ea));
  s.games[a] += 1; s.games[b] += 1;
  s.cmps += 1; s.roundPos += 1;
  if (s.roundPos >= s.round.length) buildRound(s);
  return s;
}

const byRating = (s) => s.pool
  .map((id, k) => [id, s.ratings[k]])
  .sort((x, y) => y[1] - x[1])
  .map((p) => p[0]);

// finished/edited order if the user froze one, else the live rating order
export function ranking(s) {
  if (s && s.result) return s.result.slice();
  return byRating(s);
}
export const roughOrder = ranking;

// the list is worth showing once every song has had at least one matchup
export function canPeek(s) {
  return !!s && s.cmps >= Math.ceil(s.pool.length / 2);
}

// progress toward a "strong" ranking (~3 games per song); never the whole wall
export function progress(s) {
  if (!s) return 0;
  if (s.done) return 100;
  return Math.min(99, Math.floor((s.cmps / (s.pool.length * 3)) * 100));
}

// a word for how settled the list is, instead of a demoralizing percent
export function strength(s) {
  const n = s ? s.pool.length : 1;
  const c = s ? s.cmps : 0;
  if (c < n) return 'taking shape';
  if (c < n * 2) return 'solid';
  if (c < n * 3) return 'strong';
  return 'dialed in';
}
