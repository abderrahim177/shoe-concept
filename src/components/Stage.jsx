import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, AdaptiveDpr } from '@react-three/drei'
import { Suspense } from 'react'
import Shoe from './Shoe.jsx'
import { PRODUCTS } from '../data/products.js'

function Rig({ index, view, scrollRef, dragRef, layer = 'main', renderOpts, override }) {
  const { viewport } = useThree()
  const aspect = viewport.width / viewport.height
  const wide = aspect > 1
  // world units available across the viewport
  const unit = Math.min(1, viewport.width / 5.4)

  const base0 = PRODUCTS[index]
  const cur = override ? { ...base0, variant: override.variant ?? base0.variant, tint: override.tint ?? base0.tint } : base0
  const prev = PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length]
  const next = PRODUCTS[(index + 1) % PRODUCTS.length]

  const p = scrollRef?.current ?? 0
  const product = view === 'product'
  const render = view === 'render'
  const sides = layer === 'sides'

  const base = wide ? 2.15 : 1.0
  const centerTarget = render
    ? { x: 0, y: 0, z: 0, scale: renderOpts?.scale ?? 3 }
    : product
      ? { x: wide ? -1.05 * unit : 0, y: (wide ? 0.06 : 0.7) + p * 1.9, z: 0, scale: (wide ? 2.35 * unit : 1.3) + p * 1.9 * unit }
      : { x: 0, y: 0.02, z: 0, scale: wide ? base * unit : base }

  const sideScale = wide ? base * unit * 0.92 : 0.72
  const gap = wide ? 1.95 * unit : 0.95

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 7, 5]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-6, 3, -3]} intensity={0.8} />
      <Suspense fallback={null}>
        {!sides && (
          <Shoe
            key={cur.id}
            variant={cur.variant}
            tint={cur.tint}
            target={centerTarget}
            spin={render || product ? 0 : 0.22}
            home={view}
            dragRef={render ? renderOpts?.fixed : dragRef}
          />
        )}
        {sides && !product && !render && (
          <>
            <Shoe key={prev.id} variant={prev.variant} tint={prev.tint}
              target={{ x: -gap * unit, y: 0.02, z: -2.2, scale: sideScale }} spin={0.05} />
            <Shoe key={next.id} variant={next.variant} tint={next.tint}
              target={{ x: gap * unit, y: 0.02, z: -2.2, scale: sideScale }} spin={0.05} />
          </>
        )}
        {!sides && (
          <ContactShadows
            position={[0, render ? -0.005 : -0.62, 0]}
            opacity={0.32} scale={26} blur={2.8} far={6} resolution={512} color="#000000"
          />
        )}
        <Environment preset="city" environmentIntensity={0.85} />
      </Suspense>
      {!render && <AdaptiveDpr pixelated />}
    </>
  )
}

const CAMERA = { position: [0, 0.75, 5.6], fov: 30 }

function Layer(props) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      camera={CAMERA}
      onCreated={({ camera }) => camera.lookAt(0, 0.12, 0)}
    >
      <Rig {...props} />
    </Canvas>
  )
}

export default function Stage(props) {
  if (props.view === 'render') {
    return (
      <div className="stage">
        <Layer {...props} layer="main" />
      </div>
    )
  }
  return (
    <div className="stage">
      <div className="stage-layer stage-sides">
        <Layer {...props} layer="sides" />
      </div>
      <div className="stage-layer">
        <Layer {...props} layer="main" />
      </div>
    </div>
  )
}
