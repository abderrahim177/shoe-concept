import { useEffect, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// The GLB carries KHR_materials_variants (midnight / beach / street). We swap the
// material per primitive and optionally tint it to reach the store's colourways.
export function useVariantObject(variant, tint) {
  const { scene, parser } = useGLTF('/models/shoe.glb')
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
