import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useVariantObject } from '../lib/ShoeModel.jsx'

const damp = (current, target, lambda, dt) => THREE.MathUtils.damp(current, target, lambda, dt)

export default function Shoe({
  variant, tint,
  target = { x: 0, y: 0, z: 0, scale: 1 },
  spin = 0,
  dragRef,
  home,
  baseRotation = [0.16, 0.3, 0.02],
  opacity = 1,
}) {
  const obj = useVariantObject(variant, tint)
  const group = useRef()
  const inner = useRef()
  const yaw = useRef(baseRotation[1])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!obj) return
    const box = new THREE.Box3().setFromObject(obj)
    const size = new THREE.Vector3(); box.getSize(size)
    const center = new THREE.Vector3(); box.getCenter(center)
    obj.position.sub(center)           // centre on origin
    obj.position.y += size.y / 2       // rest on the ground plane
    obj.scale.setScalar(1 / SHOE_LEN(size))
    setReady(true)
  }, [obj])

  useEffect(() => {
    yaw.current = baseRotation[1]
  }, [home])

  useFrame((state, dt) => {
    if (!group.current || !inner.current) return
    const g = group.current
    g.position.x = damp(g.position.x, target.x, 6, dt)
    g.position.y = damp(g.position.y, target.y, 6, dt)
    g.position.z = damp(g.position.z, target.z, 6, dt)
    const s = damp(g.scale.x, target.scale, 6, dt)
    g.scale.setScalar(s)

    // auto spin + drag
    const drag = dragRef?.current
    if (drag && drag.active) yaw.current = drag.yaw
    else yaw.current += spin * dt
    const k = 4
    inner.current.rotation.y = damp(inner.current.rotation.y, yaw.current, k, dt)
    inner.current.rotation.x = damp(inner.current.rotation.x, baseRotation[0] + (drag?.pitch || 0), k, dt)
    inner.current.rotation.z = baseRotation[2]
  })

  if (!obj || !ready) return null
  return (
    <group ref={group} position={[target.x, target.y, target.z]} scale={target.scale}>
      <group ref={inner} rotation={baseRotation}>
        <primitive object={obj} />
      </group>
    </group>
  )
}

function SHOE_LEN(size) {
  return Math.max(size.x, size.y, size.z)
}
