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

- 3D model: "Materials Variants Shoe" from the Khronos glTF Sample Assets
  (https://github.com/KhronosGroup/glTF-Sample-Assets), CC BY 4.0.
  `public/models/shoe-normal-clean.jpg` is a copy of the model's normal map with
  the sample's "IIIFOAM" wordmark on the midsole replaced by the surrounding
  pebble detail, so no third-party branding shows on the product.
