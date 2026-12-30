# V — shoe store concept

A React + Tailwind v4 concept page built to match a reference video (a shoe-store
landing page with a 3D sneaker hero). Demo only: the copy, prices and specs come
from the reference and do not describe a real business.

## Stack

- React 18 with Vite 6
- Tailwind v4 (`@tailwindcss/vite`)
- three.js with @react-three/fiber and @react-three/drei for the 3D sneaker

## Run locally

```bash
npm install
npm run dev
```

Build for a sub-path (GitHub Pages):

```bash
BASE=/shoe-concept/ npx vite build
```

## Credits

Third-party assets used on this site:

| Asset | Where | Licence | Source |
| --- | --- | --- | --- |
| "Materials Variants Shoe" 3D model | `public/models/shoe.glb` | CC BY 4.0 - © 2021, Shopify | https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe |
| Inter (variable, latin subset) | `public/fonts/inter-latin.woff2`, `src/assets/inter-latin.woff2` | SIL Open Font License 1.1 | https://github.com/rsms/inter |

Everything else - the card renders in `public/cards/`, the layout, the components -
is generated from the model above or written for this project. The card renders
are therefore CC BY 4.0 as well.

Attribution for the model is shown on the deployed site itself, in the footer at
the bottom of the About section ("3D model: Materials Variants Shoe © 2021,
Shopify. Creative Commons Attribution 4.0 International").

The model's textures were edited for this demo (see below); the edits are
released under the same licence.

### Texture edits

The sample model carries its own branding, which must not appear on this store's
product. Three maps are cleaned and loaded in place of the originals
(`src/lib/ShoeModel.jsx`); the GLB itself is untouched:

- `public/models/shoe-normal-clean.jpg` - the "IIIFOAM" wordmark moulded into the
  midsole replaced with the surrounding pebble detail; the chevron on the heel tab
  flattened.
- `public/models/shoe-diffuse-{midnight,beach,street}-clean.jpg` - the chevron on
  the black heel tab painted out of each colourway's base colour map.
- `public/models/shoe-orm-clean.jpg` - the same chevron removed from the
  occlusion/roughness/metalness map.
