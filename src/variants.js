// Taylor Swift physical variant catalog for the collection tracker.
//
// Scope (per Chloe): album + color + format, with signed/unsigned tracked
// per owned copy (not as separate catalog rows). Regional pressings, plants
// and yearly represses are intentionally collapsed into one collector-facing
// variant; a distinct pressing only gets its own row when collectors treat it
// as a separate piece (folklore Long Pond original vs. China, Lover China,
// Lover Live From Paris reprint).
//
// Each variant: { id, album, format: 'vinyl' | 'cd', name, colors: [hex(es)], note? }
// `colors` drives the little record swatch — two colors render as a marble.
// `album` matches the album ids in data.js.

export const TS_VARIANTS = [
  // ---------- Taylor Swift (debut) ----------
  { id: 'debut-v-black', album: 'debut', format: 'vinyl', name: 'Standard Black', colors: ['#1c1c1c'] },
  { id: 'debut-v-rsd', album: 'debut', format: 'vinyl', name: 'Crystal Clear & Turquoise', colors: ['#e2efed', '#36b0a4'], note: 'RSD exclusive' },
  { id: 'debut-v-blue', album: 'debut', format: 'vinyl', name: 'Blue Marbled', colors: ['#5b9bd0'] },
  { id: 'debut-v-s-timmcgraw', album: 'debut', format: 'vinyl', name: '“Tim McGraw” 7″ — Black', colors: ['#1c1c1c'], note: '2019 7″ single' },
  { id: 'debut-v-s-teardrops', album: 'debut', format: 'vinyl', name: '“Teardrops on My Guitar” 7″ — Sea Glass', colors: ['#7fc8c0'], note: '2019 7″ single' },
  { id: 'debut-v-s-oursong', album: 'debut', format: 'vinyl', name: '“Our Song” 7″ — Lavender', colors: ['#c9b6e4'], note: '2019 7″ single' },
  { id: 'debut-v-s-picture', album: 'debut', format: 'vinyl', name: '“Picture to Burn” 7″ — Grey Smoke', colors: ['#9aa0a6'], note: '2019 7″ single' },
  { id: 'debut-v-s-shouldve', album: 'debut', format: 'vinyl', name: '“Should’ve Said No” 7″ — White', colors: ['#f1f1ef'], note: '2019 7″ single' },
  { id: 'debut-c-std', album: 'debut', format: 'cd', name: 'Standard CD', colors: ['#2f6d6a'] },

  // ---------- Fearless (original + Taylor’s Version) ----------
  { id: 'fearless-v-black', album: 'fearless', format: 'vinyl', name: 'Standard Black', colors: ['#1c1c1c'], note: 'Original / Platinum' },
  { id: 'fearless-v-rsd', album: 'fearless', format: 'vinyl', name: 'Gold & Clear Swirl', colors: ['#e2efed', '#d4af37'], note: 'RSD exclusive' },
  { id: 'fearless-v-tv-gold', album: 'fearless', format: 'vinyl', name: '(Taylor’s Version) Gold', colors: ['#d4af37'] },
  { id: 'fearless-v-tv-red', album: 'fearless', format: 'vinyl', name: '(Taylor’s Version) Red', colors: ['#b43228'], note: 'Target exclusive' },
  { id: 'fearless-c-platinum', album: 'fearless', format: 'cd', name: 'Platinum Edition CD', colors: ['#caa13a'] },
  { id: 'fearless-c-tv', album: 'fearless', format: 'cd', name: '(Taylor’s Version) CD', colors: ['#caa13a'] },

  // ---------- Speak Now (original + Taylor’s Version) ----------
  { id: 'speaknow-v-black', album: 'speaknow', format: 'vinyl', name: 'Standard Black', colors: ['#1c1c1c'], note: 'Original' },
  { id: 'speaknow-v-rsd', album: 'speaknow', format: 'vinyl', name: 'Smoke (Grey/Brown)', colors: ['#8f8a98'], note: 'RSD exclusive' },
  { id: 'speaknow-v-tv-orchid', album: 'speaknow', format: 'vinyl', name: '(Taylor’s Version) Orchid Marbled', colors: ['#b57edc', '#e6d6f2'] },
  { id: 'speaknow-v-tv-violet', album: 'speaknow', format: 'vinyl', name: '(Taylor’s Version) Violet Marbled', colors: ['#7a4fb0', '#b98fd6'] },
  { id: 'speaknow-v-tv-lilac', album: 'speaknow', format: 'vinyl', name: '(Taylor’s Version) Lilac Marbled', colors: ['#c8a2d6', '#efe3f5'], note: 'Target exclusive' },
  { id: 'speaknow-c-deluxe', album: 'speaknow', format: 'cd', name: 'Deluxe CD', colors: ['#8e5bb0'] },
  { id: 'speaknow-c-tv', album: 'speaknow', format: 'cd', name: '(Taylor’s Version) CD', colors: ['#8e5bb0'] },

  // ---------- Red (original + Taylor’s Version) ----------
  { id: 'red-v-black', album: 'red', format: 'vinyl', name: 'Standard Black', colors: ['#1c1c1c'], note: 'Original' },
  { id: 'red-v-rsd', album: 'red', format: 'vinyl', name: 'Crystal Clear', colors: ['#e8e2de'], note: 'RSD exclusive' },
  { id: 'red-v-tv', album: 'red', format: 'vinyl', name: '(Taylor’s Version) Red — 4×LP', colors: ['#b43228'] },
  { id: 'red-c-deluxe', album: 'red', format: 'cd', name: 'Deluxe CD', colors: ['#b43228'] },
  { id: 'red-c-tv', album: 'red', format: 'cd', name: '(Taylor’s Version) CD', colors: ['#b43228'] },

  // ---------- 1989 (original + Taylor’s Version) ----------
  { id: '1989-v-black', album: '1989', format: 'vinyl', name: 'Standard Black', colors: ['#1c1c1c'], note: 'Original' },
  { id: '1989-v-rsd', album: '1989', format: 'vinyl', name: 'Pink & Clear Swirl', colors: ['#f4c6d6', '#efe9e6'], note: 'RSD exclusive' },
  { id: '1989-v-tv-blue', album: '1989', format: 'vinyl', name: '(Taylor’s Version) Crystal Skies Blue', colors: ['#8fc4e0'] },
  { id: '1989-v-tv-tangerine', album: '1989', format: 'vinyl', name: '(Taylor’s Version) Tangerine', colors: ['#f08a3c'], note: 'Target exclusive' },
  { id: '1989-v-tv-pink', album: '1989', format: 'vinyl', name: '(Taylor’s Version) Rose Garden Pink', colors: ['#e8a6c0'] },
  { id: '1989-v-tv-green', album: '1989', format: 'vinyl', name: '(Taylor’s Version) Aquamarine Green', colors: ['#7fd0c0'] },
  { id: '1989-v-tv-yellow', album: '1989', format: 'vinyl', name: '(Taylor’s Version) Sunrise Boulevard Yellow', colors: ['#f2d96b'] },
  { id: '1989-c-deluxe', album: '1989', format: 'cd', name: 'Deluxe CD (Polaroids)', colors: ['#4a90b8'] },
  { id: '1989-c-tv', album: '1989', format: 'cd', name: '(Taylor’s Version) CD', colors: ['#4a90b8'] },

  // ---------- reputation ----------
  { id: 'rep-v-picture', album: 'rep', format: 'vinyl', name: 'Picture Disc', colors: ['#bdb7b0'], note: 'Standard' },
  { id: 'rep-v-orange', album: 'rep', format: 'vinyl', name: 'Orange Translucent', colors: ['#e07b2a'], note: 'FYE exclusive' },
  { id: 'rep-c-std', album: 'rep', format: 'cd', name: 'CD (Magazine Vol. 1 / Vol. 2)', colors: ['#2b2b2b'] },

  // ---------- Lover ----------
  { id: 'lover-v-pinkblue', album: 'lover', format: 'vinyl', name: 'Pink & Blue Translucent', colors: ['#f4a6c0', '#8fb8e0'], note: 'Standard / Target' },
  { id: 'lover-v-china', album: 'lover', format: 'vinyl', name: 'Pink Opaque & Blue (China)', colors: ['#f29ab8', '#8fb8e0'], note: 'China — numbered, region-locked' },
  { id: 'lover-v-paris-py', album: 'lover', format: 'vinyl', name: 'Live From Paris — Pink/Yellow Heart', colors: ['#f4a6c0', '#f2d96b'], note: 'Shaped reissue' },
  { id: 'lover-v-paris-pb', album: 'lover', format: 'vinyl', name: 'Live From Paris — Pink/Blue Heart', colors: ['#f4a6c0', '#8fb8e0'], note: 'Shaped reissue' },
  { id: 'lover-c-std', album: 'lover', format: 'cd', name: 'Standard CD', colors: ['#d94f8a'] },
  { id: 'lover-c-deluxe', album: 'lover', format: 'cd', name: 'Deluxe CD — Versions 1–4', colors: ['#d94f8a'], note: 'Target; four journal versions' },

  // ---------- folklore ----------
  { id: 'folklore-v-beige', album: 'folklore', format: 'vinyl', name: '“in the trees” Beige Marbled', colors: ['#b9a089', '#d8c5ad'], note: 'Standard' },
  { id: 'folklore-v-teal', album: 'folklore', format: 'vinyl', name: 'Teal “in the weeds”', colors: ['#4a8a8a'] },
  { id: 'folklore-v-grey', album: 'folklore', format: 'vinyl', name: 'Grey “Meet Me Behind the Mall”', colors: ['#9aa0a6'] },
  { id: 'folklore-v-purple', album: 'folklore', format: 'vinyl', name: 'Purple “Betty’s Garden”', colors: ['#8a6fb0'] },
  { id: 'folklore-v-green', album: 'folklore', format: 'vinyl', name: 'Green “Stolen Lullabies”', colors: ['#6b9a6b'] },
  { id: 'folklore-v-blue', album: 'folklore', format: 'vinyl', name: 'Blue “Hide and Seek”', colors: ['#6f93c0'] },
  { id: 'folklore-v-silver', album: 'folklore', format: 'vinyl', name: 'Silver “Running Like Water”', colors: ['#c8ccd0'] },
  { id: 'folklore-v-pink', album: 'folklore', format: 'vinyl', name: 'Pink “Clandestine Meetings”', colors: ['#e8a6c0'] },
  { id: 'folklore-v-red', album: 'folklore', format: 'vinyl', name: 'Red “Meet Me Behind the Mall”', colors: ['#b43228'], note: 'Target exclusive (opaque)' },
  { id: 'folklore-v-lp-grey', album: 'folklore', format: 'vinyl', name: 'Long Pond Sessions — Grey', colors: ['#9aa0a6'], note: 'RSD original' },
  { id: 'folklore-v-lp-china', album: 'folklore', format: 'vinyl', name: 'Long Pond Sessions — Grey Opaque (China)', colors: ['#8f949a'], note: 'China — numbered, region-locked' },
  { id: 'folklore-c-std', album: 'folklore', format: 'cd', name: 'CD (deluxe covers)', colors: ['#9a8c7a'], note: 'Multiple covers' },

  // ---------- evermore ----------
  { id: 'evermore-v-green', album: 'evermore', format: 'vinyl', name: 'Green', colors: ['#4a7a4a'], note: 'Standard' },
  { id: 'evermore-v-red', album: 'evermore', format: 'vinyl', name: 'Red Translucent', colors: ['#b43228'], note: 'Target exclusive' },
  { id: 'evermore-c-std', album: 'evermore', format: 'cd', name: 'CD (deluxe covers)', colors: ['#5a7a4a'] },

  // ---------- Midnights ----------
  { id: 'midnights-v-moonstone', album: 'midnights', format: 'vinyl', name: 'Moonstone Blue Marbled', colors: ['#6f93c0', '#aec6e0'] },
  { id: 'midnights-v-jade', album: 'midnights', format: 'vinyl', name: 'Jade Green Marbled', colors: ['#3a8a6a', '#7fc0a0'] },
  { id: 'midnights-v-bloodmoon', album: 'midnights', format: 'vinyl', name: 'Blood Moon Marbled', colors: ['#d4582a', '#e89060'] },
  { id: 'midnights-v-mahogany', album: 'midnights', format: 'vinyl', name: 'Mahogany Marbled', colors: ['#6b4a3a', '#9a7054'] },
  { id: 'midnights-v-lavender', album: 'midnights', format: 'vinyl', name: 'Lavender Marbled', colors: ['#b9a0d8', '#d8c5ea'], note: 'Target exclusive' },
  { id: 'midnights-c-moonstone', album: 'midnights', format: 'cd', name: 'Moonstone Blue CD', colors: ['#6f93c0'] },
  { id: 'midnights-c-jade', album: 'midnights', format: 'cd', name: 'Jade Green CD', colors: ['#3a8a6a'] },
  { id: 'midnights-c-bloodmoon', album: 'midnights', format: 'cd', name: 'Blood Moon CD', colors: ['#d4582a'] },
  { id: 'midnights-c-mahogany', album: 'midnights', format: 'cd', name: 'Mahogany CD', colors: ['#6b4a3a'] },
  { id: 'midnights-c-lavender', album: 'midnights', format: 'cd', name: 'Lavender CD', colors: ['#b9a0d8'], note: 'Target exclusive' },
  { id: 'midnights-c-tildawn', album: 'midnights', format: 'cd', name: '“Til Dawn Edition” CD', colors: ['#2a2a4a'], note: 'Deluxe + bonus tracks' },

  // ---------- The Tortured Poets Department ----------
  { id: 'ttpd-v-white', album: 'ttpd', format: 'vinyl', name: 'Ghosted White', colors: ['#efe9e3'], note: 'Standard' },
  { id: 'ttpd-v-clear', album: 'ttpd', format: 'vinyl', name: 'Phantom Clear', colors: ['#e4e8ec'], note: 'Target exclusive' },
  { id: 'ttpd-v-beige', album: 'ttpd', format: 'vinyl', name: 'Parchment Beige', colors: ['#d8c7a8'] },
  { id: 'ttpd-v-gray', album: 'ttpd', format: 'vinyl', name: 'Smoke Gray', colors: ['#9aa0a6'] },
  { id: 'ttpd-v-black', album: 'ttpd', format: 'vinyl', name: 'Ink Black', colors: ['#1c1c1c'] },
  { id: 'ttpd-v-anthology', album: 'ttpd', format: 'vinyl', name: 'The Anthology — 4×LP Marbled', colors: ['#efe9e3', '#9aa0a6'], note: 'Target; White/Grey/Black/Beige' },
  { id: 'ttpd-c-std', album: 'ttpd', format: 'cd', name: 'Standard CD', colors: ['#c9b79c'] },
  { id: 'ttpd-c-bolter', album: 'ttpd', format: 'cd', name: '“The Bolter” Collector CD', colors: ['#c9b79c'], note: 'Bonus track + cover' },
  { id: 'ttpd-c-albatross', album: 'ttpd', format: 'cd', name: '“The Albatross” Collector CD', colors: ['#c9b79c'], note: 'Bonus track + cover' },
  { id: 'ttpd-c-blackdog', album: 'ttpd', format: 'cd', name: '“The Black Dog” Collector CD', colors: ['#c9b79c'], note: 'Bonus track + cover' },

  // ---------- The Life of a Showgirl ----------
  { id: 'showgirl-v-orange', album: 'showgirl', format: 'vinyl', name: 'Portofino Orange', colors: ['#e8743a'], note: 'Standard' },
  { id: 'showgirl-v-violet', album: 'showgirl', format: 'vinyl', name: 'Shiny Bug — Violet Shimmer Marbled', colors: ['#8a6fb0', '#b98fd6'] },
  { id: 'showgirl-v-wintergreen', album: 'showgirl', format: 'vinyl', name: 'Shiny Bug — Wintergreen & Onyx Marbled', colors: ['#2f6d5a', '#1c1c1c'] },
  { id: 'showgirl-v-golden', album: 'showgirl', format: 'vinyl', name: 'Show Business — Lovely Bouquet Golden', colors: ['#d4af37'] },
  { id: 'showgirl-v-blue', album: 'showgirl', format: 'vinyl', name: 'Show Business — Lakeside Beach Blue Sparkle', colors: ['#6fb0d0'] },
  { id: 'showgirl-v-pearl', album: 'showgirl', format: 'vinyl', name: 'Tiny Bubble — Under Bright Lights Pearlescent', colors: ['#e8e0d0'] },
  { id: 'showgirl-v-redlace', album: 'showgirl', format: 'vinyl', name: 'Tiny Bubble — Red Lipstick & Lace Transparent', colors: ['#c0304a'] },
  { id: 'showgirl-c-std', album: 'showgirl', format: 'cd', name: 'Standard CD', colors: ['#e8743a'] },
  { id: 'showgirl-c-beautiful', album: 'showgirl', format: 'cd', name: '“It’s Beautiful” Deluxe CD', colors: ['#e8743a'], note: 'Alt cover' },
  { id: 'showgirl-c-rapturous', album: 'showgirl', format: 'cd', name: '“It’s Rapturous” Deluxe CD', colors: ['#e8743a'], note: 'Alt cover' },
  { id: 'showgirl-c-frightening', album: 'showgirl', format: 'cd', name: '“It’s Frightening” Deluxe CD', colors: ['#e8743a'], note: 'Alt cover' },
];

// Variants grouped by album id, in the album order the app already uses.
export function variantsByAlbum(albumIds) {
  const order = {}; albumIds.forEach((id, i) => { order[id] = i; });
  const groups = {};
  for (const v of TS_VARIANTS) {
    (groups[v.album] = groups[v.album] || []).push(v);
  }
  return Object.keys(groups)
    .sort((a, b) => (order[a] ?? 99) - (order[b] ?? 99))
    .map((album) => ({ album, variants: groups[album] }));
}
