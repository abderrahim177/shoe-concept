# State (updated 2026-12-30)

DONE and deployed.

- Live: https://abderrahim177.github.io/shoe-concept/
- Repo: https://github.com/abderrahim177/shoe-concept (main = source, gh-pages = built site, Pages builds from gh-pages)
- Deploy key used for the push was deleted afterwards; repo has no deploy keys.

## Fixes in the final build
- Per-colourway variant + tint so each chip paints the shoe that colour.
- Product page opens on the three-quarter view; spin only after a drag.
- Blurred neighbour shoes dropped below 640px.
- Three visibly distinct chips on the product page.
- Accordion uses max-height, no clipped line.
- Sample model's "IIIFOAM" outsole wordmark removed: the lettering lives in the
  GLB normal map only, so `public/models/shoe-normal-clean.jpg` is a copy of that
  map with the midsole text area filled from the surrounding pebble detail, loaded
  at runtime in `src/lib/ShoeModel.jsx`. GLB itself untouched.
- All public asset paths use `import.meta.env.BASE_URL` (sub-path deploy).

## Build / deploy
    BASE=/shoe-concept/ ./node_modules/.bin/vite build
    # push source: git push <url> master:main
    # push site:   copy dist -> tmp, git init, branch gh-pages, push --force

## Known gaps (reported to the parent)
- Substitute 3D model (Khronos Materials Variants Shoe, CC BY 4.0): different
  silhouette, side panels and sole from the reference shoe.
- Inter stands in for the reference's typeface.
- Product page photo cards are re-renders of the model, not photography.
- Animation timings matched by eye.
- Small abstract chevron mark on the black heel panel of the sample model remains.
