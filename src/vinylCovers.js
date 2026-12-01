// Auto-wires product photos to variants. Drop an image into ./vinyl/ named
// exactly for its variant id (e.g. vinyl/midnights-v-jade.webp) and it shows
// up on that card automatically — no edits needed here. Vite bundles and
// fingerprints each one at build time.
const mods = import.meta.glob('./vinyl/*.{webp,jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const map = {};
for (const p in mods) {
  const base = p.split('/').pop().replace(/\.[^.]+$/, '');
  map[base] = mods[p];
}
export const coverUrl = (id) => map[id] || null;
