// Catalog reconstructed from the reference video (Developerflex "Shoe Website Concept", Part 1).
// Four slides are visible in the clip (Drift/Signal, Halo/Volt, Strata/Ember, Drift/Night Shift);
// the two remaining slides are the blurred neighbours, reconstructed to complete the 6-swatch strip.
export const PRODUCTS = [
  {
    id: 'drift-signal',
    model: 'Drift',
    colorway: 'Signal',
    price: 180,
    bgTop: '#aeb4bd',
    bgBottom: '#bfc5cd',
    dark: false,
    variant: 'beach',
    tint: '#e4432a',
    tagline: 'Road runner',
    blurb: 'Fluted foam for daily miles.',
    spec: {
      paragraph:
        'Flutes cut into the sidewall let the heel compress on landing, then firm up as you roll forward. A thin contrast plate keeps the ride steady.',
      rows: [
        ['Heel / forefoot', '33 / 25 mm'],
        ['Upper', 'Open knit'],
        ['Best for', 'Road, daily'],
      ],
      parts: ['Open knit upper', 'Fluted foam midsole', 'Contrast mid-plate', 'Chevron rubber outsole'],
      sizing: 'True to size. Half sizes down for a snug fit.',
    },
  },
  {
    id: 'halo-volt',
    model: 'Halo',
    colorway: 'Volt',
    price: 290,
    bgTop: '#b7cb63',
    bgBottom: '#c8de78',
    dark: false,
    variant: 'street',
    tint: '#a6e024',
    tagline: 'Trail hauler',
    blurb: 'Grip that holds on loose ground.',
    spec: {
      paragraph:
        'A wider platform and deeper lugs keep the foot planted when the ground moves. The upper is double-layered at the toe for rocky descents.',
      rows: [
        ['Heel / forefoot', '36 / 30 mm'],
        ['Upper', 'Ripstop mesh'],
        ['Best for', 'Trail, wet ground'],
      ],
      parts: ['Ripstop mesh upper', 'Lugged rubber outsole', 'Rock plate', 'Padded collar'],
      sizing: 'Size up a half for thick socks.',
    },
  },
  {
    id: 'strata-ember',
    model: 'Strata',
    colorway: 'Ember',
    price: 220,
    bgTop: '#cf6d56',
    bgBottom: '#e0806a',
    dark: false,
    variant: 'beach',
    tint: '#f0714a',
    tagline: 'Daily trainer',
    blurb: 'Balanced foam for long days.',
    spec: {
      paragraph:
        'A single-density midsole keeps the ride even from the first mile to the last. The heel counter is cut low so the ankle moves freely.',
      rows: [
        ['Heel / forefoot', '30 / 22 mm'],
        ['Upper', 'Engineered knit'],
        ['Best for', 'Road, long days'],
      ],
      parts: ['Engineered knit upper', 'Single-density foam', 'Low heel counter', 'Flat rubber outsole'],
      sizing: 'True to size.',
    },
  },
  {
    id: 'drift-night',
    model: 'Drift',
    colorway: 'Night Shift',
    price: 180,
    bgTop: '#2b2e42',
    bgBottom: '#3d4258',
    dark: true,
    variant: 'midnight',
    tint: null,
    tagline: 'Road runner',
    blurb: 'Fluted foam for daily miles.',
    spec: {
      paragraph:
        'Flutes cut into the sidewall let the heel compress on landing, then firm up as you roll forward. A thin contrast plate keeps the ride steady.',
      rows: [
        ['Heel / forefoot', '33 / 25 mm'],
        ['Upper', 'Open knit'],
        ['Best for', 'Road, daily'],
      ],
      parts: ['Open knit upper', 'Fluted foam midsole', 'Contrast mid-plate', 'Chevron rubber outsole'],
      sizing: 'True to size. Half sizes down for a snug fit.',
    },
  },
  {
    id: 'drift-frost',
    model: 'Drift',
    colorway: 'Frost',
    price: 180,
    bgTop: '#b6cdd8',
    bgBottom: '#c8dce4',
    dark: false,
    variant: 'beach',
    tint: '#8fd0ea',
    tagline: 'Road runner',
    blurb: 'Fluted foam for daily miles.',
    spec: {
      paragraph:
        'Flutes cut into the sidewall let the heel compress on landing, then firm up as you roll forward. A thin contrast plate keeps the ride steady.',
      rows: [
        ['Heel / forefoot', '33 / 25 mm'],
        ['Upper', 'Open knit'],
        ['Best for', 'Road, daily'],
      ],
      parts: ['Open knit upper', 'Fluted foam midsole', 'Contrast mid-plate', 'Chevron rubber outsole'],
      sizing: 'True to size. Half sizes down for a snug fit.',
    },
  },
  {
    id: 'halo-dune',
    model: 'Halo',
    colorway: 'Dune',
    price: 290,
    bgTop: '#c2ab84',
    bgBottom: '#d2bd98',
    dark: false,
    variant: 'beach',
    tint: '#c9a86a',
    tagline: 'Trail hauler',
    blurb: 'Grip that holds on loose ground.',
    spec: {
      paragraph:
        'A wider platform and deeper lugs keep the foot planted when the ground moves. The upper is double-layered at the toe for rocky descents.',
      rows: [
        ['Heel / forefoot', '36 / 30 mm'],
        ['Upper', 'Ripstop mesh'],
        ['Best for', 'Trail, wet ground'],
      ],
      parts: ['Ripstop mesh upper', 'Lugged rubber outsole', 'Rock plate', 'Padded collar'],
      sizing: 'Size up a half for thick socks.',
    },
  },
]

// Swatch chips: two colours per colourway, split diagonally (as in the reference strip).
export const SWATCH = {
  'drift-signal': ['#f2f2f0', '#e4432a'],
  'halo-volt': ['#0f1a10', '#a6e024'],
  'strata-ember': ['#e2483a', '#f4f2ef'],
  'drift-night': ['#1b1d2c', '#4f5ce8'],
  'drift-frost': ['#f4f6f7', '#8fd0ea'],
  'halo-dune': ['#c9a86a', '#3c3a2c'],
}

// Colourways shown as the three chips on the product page: [other, own, other].
// The middle one is the product itself and is the one the shoe renders.
export const PALETTE = {
  'drift-signal': ['drift-frost', 'drift-signal', 'drift-night'],
  'halo-volt': ['halo-dune', 'halo-volt', 'drift-night'],
  'strata-ember': ['drift-signal', 'strata-ember', 'drift-frost'],
  'drift-night': ['drift-frost', 'drift-night', 'halo-volt'],
  'drift-frost': ['drift-night', 'drift-frost', 'drift-signal'],
  'halo-dune': ['halo-volt', 'halo-dune', 'strata-ember'],
}
