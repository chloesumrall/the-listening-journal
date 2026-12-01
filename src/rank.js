// Resumable interactive merge sort.
//
// The entire state is plain JSON (arrays of ids + a few indices), so it can be
// saved after every comparison and resumed exactly where the user left off.
// Ties ("I like both" / "no opinion") keep both songs, advancing both sides.

const clone = (s) => JSON.parse(JSON.stringify(s));

// Start a sort over an ordered list of song ids.
export function initRank(pool) {
  const s = {
    pool: pool.slice(),
    lists: pool.map((id) => [id]), // each song is its own sorted run
    nextLists: [],                  // runs merged so far in this pass
    left: null, right: null, i: 0, j: 0, merged: [],
    cmps: 0, done: false, result: null,
  };
  return advance(s);
}

// Move forward until a comparison is needed or the sort is finished.
export function advance(state) {
  const s = clone(state);
  // guard against pathological inputs
  let guard = 0;
  while (guard++ < 1e7) {
    if (s.done) return s;
    if (!s.left) {
      if (s.lists.length === 0) {
        if (s.nextLists.length <= 1) {
          s.done = true;
          s.result = s.nextLists[0] ? s.nextLists[0].slice() : s.pool.slice();
          return s;
        }
        s.lists = s.nextLists; s.nextLists = []; continue;
      }
      if (s.lists.length === 1) { s.nextLists.push(s.lists.shift()); continue; }
      s.left = s.lists.shift(); s.right = s.lists.shift(); s.i = 0; s.j = 0; s.merged = [];
    }
    if (s.i < s.left.length && s.j < s.right.length) return s; // waiting on a comparison
    // one side exhausted -> flush the rest and close this merge
    while (s.i < s.left.length) s.merged.push(s.left[s.i++]);
    while (s.j < s.right.length) s.merged.push(s.right[s.j++]);
    s.nextLists.push(s.merged);
    s.left = null; s.right = null;
  }
  return s;
}

// The two song ids currently being compared, or null when done.
export function currentPair(s) {
  if (!s || s.done || !s.left) return null;
  if (s.i < s.left.length && s.j < s.right.length) return [s.left[s.i], s.right[s.j]];
  return null;
}

// Apply the user's choice: 'a' (first wins), 'b' (second wins), or 'tie'.
export function choose(state, choice) {
  const s = clone(state);
  if (s.done || !s.left) return s;
  const a = s.left[s.i], b = s.right[s.j];
  if (choice === 'a') { s.merged.push(a); s.i++; }
  else if (choice === 'b') { s.merged.push(b); s.j++; }
  else { s.merged.push(a); s.merged.push(b); s.i++; s.j++; } // tie keeps both
  s.cmps++;
  return advance(s);
}

// Percent complete (0-100). Caps at 99 until genuinely done.
export function progress(s) {
  if (!s) return 0;
  if (s.done) return 100;
  const n = s.pool.length;
  const total = Math.max(1, Math.ceil(n * Math.log2(Math.max(2, n))));
  return Math.min(99, Math.floor((s.cmps / total) * 100));
}

// Best-effort ordering from an unfinished sort (for "end early").
export function roughOrder(s) {
  if (!s) return [];
  if (s.done && s.result) return s.result.slice();
  const runs = [];
  if (s.left) runs.push(s.merged.concat(s.left.slice(s.i), s.right.slice(s.j)));
  s.nextLists.forEach((r) => runs.push(r));
  s.lists.forEach((r) => runs.push(r));
  const flat = [].concat(...runs);
  // keep pool order as a stable fallback for anything somehow missing
  const seen = new Set(flat);
  s.pool.forEach((id) => { if (!seen.has(id)) { flat.push(id); seen.add(id); } });
  return flat;
}

// The finished ranking (or a rough draft if ended early).
export function ranking(s) {
  if (s && s.done && s.result) return s.result.slice();
  return roughOrder(s);
}
