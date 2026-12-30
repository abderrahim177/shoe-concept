import { useEffect, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// The GLB carries KHR_materials_variants (midnight / beach / street). We swap the
// material per primitive and optionally tint it to reach the store's colourways.
//
// The sample model carries its own branding: the "IIIFOAM" word moulded into the
// midsole (normal map) and a chevron mark on the black heel tab, which is baked
// into the normal map, the occlusion/roughness/metalness map and each variant's
// diffuse map. All three are cleaned offline and loaded in their place, so the
// GLB itself stays untouched.
const CLEAN_NORMAL = import.meta.env.BASE_URL + 'models/shoe-normal-clean.jpg'
const CLEAN_ORM = import.meta.env.BASE_URL + 'models/shoe-orm-clean.jpg'
const CLEAN_DIFFUSE = {
  midnight: import.meta.env.BASE_URL + 'models/shoe-diffuse-midnight-clean.jpg',
  beach: import.meta.env.BASE_URL + 'models/shoe-diffuse-beach-clean.jpg',
  street: import.meta.env.BASE_URL + 'models/shoe-diffuse-street-clean.jpg',
}

const cache = new Map()
function loadTexture(url, colorSpace) {
  if (!cache.has(url)) {
    const t = new THREE.TextureLoader().load(url)
    t.flipY = false
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.colorSpace = colorSpace
    t.anisotropy = 8
    cache.set(url, t)
  }
  return cache.get(url)
}
function getCleanNormal() {
  return loadTexture(CLEAN_NORMAL, THREE.NoColorSpace)
}
function getCleanOrm() {
  return loadTexture(CLEAN_ORM, THREE.NoColorSpace)
}
function getCleanDiffuse(variant) {
  const url = CLEAN_DIFFUSE[String(variant || '').toLowerCase()]
  return url ? loadTexture(url, THREE.SRGBColorSpace) : null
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
          const diffuse = getCleanDiffuse(variant)
          if (diffuse) mesh.material.map = diffuse
        }
        if (mesh.material) {
          mesh.material.normalMap = getCleanNormal()
          const orm = getCleanOrm()
          mesh.material.aoMap = orm
          mesh.material.roughnessMap = orm
          mesh.material.metalnessMap = orm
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
