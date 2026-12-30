import { useEffect, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// The GLB carries KHR_materials_variants (midnight / beach / street). We swap the
// material per primitive and optionally tint it to reach the store's colourways.
//
// The stock normal map has the sample model's "IIIFOAM" word moulded into the
// midsole. We load a copy with that area of the sole filled with the surrounding
// pebble detail, so no third-party branding appears on the product.
const CLEAN_NORMAL = import.meta.env.BASE_URL + 'models/shoe-normal-clean.jpg'

let cleanNormal = null
function getCleanNormal() {
  if (!cleanNormal) {
    cleanNormal = new THREE.TextureLoader().load(CLEAN_NORMAL)
    cleanNormal.flipY = false
    cleanNormal.wrapS = cleanNormal.wrapT = THREE.RepeatWrapping
    cleanNormal.colorSpace = THREE.NoColorSpace
  }
  return cleanNormal
}

export function useVariantObject(variant, tint) {
  const { scene, parser } = useGLTF(import.meta.env.BASE_URL + 'models/shoe.glb')
  const [obj, setObj] = useState(null)
  useEffect(() => {
    let alive = true
    const clone = scene.clone(true)
    ;(async () => {
      const json = parser.json
      const ext = json.extensions?.KHR_materials_variants
      const vi = ext ? ext.variants.findIndex((x) => x.name.toLowerCase() === variant.toLowerCase()) : -1
      const meshes = []
      clone.traverse((o) => { if (o.isMesh) meshes.push(o) })
      // three splits a multi-primitive glTF mesh into sibling meshes in primitive order
      const prims = json.meshes.flatMap((m) => m.primitives || [])
      for (let i = 0; i < meshes.length; i++) {
        const mesh = meshes[i]
        const prim = prims[i] || prims[0]
        const mapping = vi >= 0
          ? prim?.extensions?.KHR_materials_variants?.mappings?.find((mp) => mp.variants.includes(vi))
          : null
        if (mapping) {
          const mat = await parser.getDependency('material', mapping.material)
          mesh.material = mat.clone()
          if (tint) mesh.material.color = new THREE.Color(tint)
        }
        if (mesh.material) {
          mesh.material.normalMap = getCleanNormal()
          mesh.material.needsUpdate = true
        }
        mesh.castShadow = true
        mesh.receiveShadow = true
      }
      if (alive) setObj(clone)
    })()
    return () => { alive = false }
  }, [scene, parser, variant, tint])
  return obj
}

export const SHOE_LENGTH = 0.2979
