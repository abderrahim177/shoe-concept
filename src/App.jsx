import { useCallback, useEffect, useRef, useState } from 'react'
import Stage from './components/Stage.jsx'
import Nav from './components/Nav.jsx'
import StoreView from './components/StoreView.jsx'
import ProductView from './components/ProductView.jsx'
import InsideSection from './components/InsideSection.jsx'
import { PRODUCTS } from './data/products.js'

export default function App() {
  const [index, setIndex] = useState(0)
  const [view, setView] = useState('store')
  const [p, setP] = useState(0)             // product scroll progress
  const [size, setSize] = useState(null)
  const [saved, setSaved] = useState(false)
  const [bag, setBag] = useState(0)
  const [bagOpen, setBagOpen] = useState(false)
  const scrollRef = useRef(null)
  const dragRef = useRef({ active: false, yaw: 0.3, startYaw: 0.3, startX: 0, startY: 0, pitch: 0 })
  const cur = PRODUCTS[index]
  const dark = cur.dark

  const select = useCallback((i) => setIndex(i), [])

  const open = useCallback((i) => {
    setIndex(i)
    setView('product')
    setP(0)
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [])

  const back = useCallback(() => {
    setView('store')
    setP(0)
  }, [])

  const qs = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
  const renderMode = qs?.get('r')

  const onScroll = useCallback((e) => {
    const el = e.currentTarget
    const next = Math.min(1, Math.max(0, el.scrollTop / (window.innerHeight * 0.85)))
    setP(next)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el && scrollRef.current) scrollRef.current.scrollTo({ top: el.offsetTop - 40, behavior: 'smooth' })
  }

  // pointer drag to turn the shoe
  const onPointerDown = (e) => {
    dragRef.current.active = true
    dragRef.current.startX = e.clientX
    dragRef.current.startY = e.clientY
    dragRef.current.startYaw = dragRef.current.yaw
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e) => {
    const d = dragRef.current
    if (!d.active) return
    d.yaw = d.startYaw + (e.clientX - d.startX) * 0.008
    d.pitch = (e.clientY - d.startY) * 0.003
  }
  const onPointerUp = () => { dragRef.current.active = false; dragRef.current.pitch = 0 }

  if (renderMode) {
    const fixed = { current: { active: true, yaw: Number(qs.get('yaw') ?? 1.45), pitch: Number(qs.get('pitch') ?? 0.06) } }
    return (
      <div style={{ position: 'fixed', inset: 0 }}>
        <Stage
          index={Number(qs.get('i') ?? 0)}
          override={qs.get('v') || qs.get('t') ? { variant: qs.get('v') || undefined, tint: qs.get('t') || undefined } : undefined}
          view="render"
          scrollRef={{ current: 0 }}
          dragRef={fixed}
          renderOpts={{ scale: Number(qs.get('scale') ?? 3), fixed }}
        />
      </div>
    )
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden transition-colors duration-500"
      style={{ background: `linear-gradient(180deg, ${cur.bgTop} 0%, ${cur.bgBottom} 100%)` }}
    >
      <div
        className="stage-wrap"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <Stage index={index} view={view} scrollRef={{ current: p }} dragRef={dragRef} />
      </div>

      <Nav
        view={view}
        dark={dark}
        bagCount={bag}
        onBack={back}
        onShoes={() => { setView('store'); setP(0) }}
        onInside={() => { setView('product'); setTimeout(() => scrollTo('inside'), 60) }}
        onAbout={() => { setView('product'); setTimeout(() => scrollTo('about'), 60) }}
        onBag={() => setBagOpen((v) => !v)}
      />

      {view === 'store' && (
        <StoreView index={index} onSelect={select} onOpen={open} dark={dark} />
      )}

      {view === 'product' && (
        <div ref={scrollRef} onScroll={onScroll} className="scroll-area">
          <ProductView
            index={index}
            p={p}
            size={size}
            saved={saved}
            onSize={setSize}
            onAdd={() => { if (size) { setBag((b) => b + 1); setBagOpen(true) } }}
            onSave={() => setSaved((s) => !s)}
          />
          <InsideSection index={index} dark={dark} onChooseSize={() => { setView('product'); scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' }) }} />
        </div>
      )}

      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setBagOpen(false)}>
          <div className="absolute inset-0 bg-black/30" />
          <aside
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-[86vw] max-w-[380px] bg-[#f4f3f1] p-6 text-[#111] shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold">Bag</h3>
              <button onClick={() => setBagOpen(false)} className="text-[13px] opacity-70">Close</button>
            </div>
            {bag === 0 ? (
              <p className="mt-6 text-[13px] opacity-70">Nothing here yet. Pick a size and add a pair.</p>
            ) : (
              <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4 text-[13px]">
                <span>{cur.model} &middot; {cur.colorway} &middot; EU {size}</span>
                <span className="font-semibold">${cur.price * bag}</span>
              </div>
            )}
            <p className="mt-8 text-[11px] opacity-50">Demo store: nothing is charged or shipped.</p>
          </aside>
        </div>
      )}
    </div>
  )
}
