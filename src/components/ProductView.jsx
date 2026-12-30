import { PRODUCTS } from '../data/products.js'
import { SWATCH, PALETTE } from '../data/products.js'

export default function ProductView({ index, p, onSize, onAdd, onSave, saved, size }) {
  const cur = PRODUCTS[index]
  const tone = cur.dark ? 'text-white' : 'text-[#111]'
  const fade = Math.max(0, 1 - p * 3.2)
  return (
    <section className="pointer-events-none relative h-screen">
      <div
        className={`pointer-events-auto absolute inset-y-0 right-5 z-20 flex w-[86vw] max-w-[440px] flex-col justify-end gap-4 pb-12 pt-[64px] sm:justify-center sm:pb-0 sm:pt-[72px] sm:right-9 sm:w-[34vw] sm:max-w-none ${tone}`}
        style={{ opacity: fade, transform: `translateY(${-p * 60}px)`, transition: 'opacity .1s linear' }}
      >
        <h1 className="product-title">{cur.model}</h1>

        <div className="mt-2 flex items-end justify-between">
          <span className="text-[15px] font-semibold">{cur.tagline}</span>
          <span className="text-[15px] font-semibold">${cur.price}</span>
        </div>
        <p className="text-[15px] opacity-80">{cur.blurb}</p>

        <div className="mt-3 flex items-center gap-3 text-[13px]">
          <span className="font-semibold">Colour</span>
          <span className="opacity-80">{cur.colorway}</span>
        </div>
        <div className="flex items-center gap-2">
          {(PALETTE[cur.id] || [cur.id, cur.id, cur.id]).map((pid) => {
            const [a, b] = SWATCH[pid]
            const active = pid === cur.id
            return (
              <span key={pid} className="grid place-items-center rounded-full" style={{ width: 34, height: 34 }}>
                <span
                  className="block rounded-full"
                  style={{
                    width: 24, height: 24,
                    background: `linear-gradient(135deg, ${a} 0 50%, ${b} 50% 100%)`,
                    boxShadow: active ? '0 0 0 2px currentColor' : 'inset 0 0 0 1px rgba(0,0,0,.18)',
                  }}
                />
              </span>
            )
          })}
        </div>

        <div className="mt-4 flex items-center gap-2 text-[13px]">
          <span className="font-semibold">Size</span>
          <span className="opacity-70">EU</span>
        </div>
        <div className="grid grid-cols-5 gap-2 text-[13px] font-medium">
          {[39, 40, 41, 42, 43, 44, 45, 46, 47, 48].map((s) => (
            <button
              key={s}
              onClick={() => onSize(s)}
              className={`rounded-[7px] border py-2 transition-colors ${size === s ? 'border-current' : 'border-current/25 hover:border-current/60'}`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="mt-2 flex items-stretch gap-2">
          <button
            onClick={onAdd}
            className={`flex-1 rounded-[9px] px-5 py-3.5 text-[13.5px] font-semibold ${cur.dark ? 'bg-white text-[#111]' : 'bg-[#141414] text-white'}`}
          >
            Add to bag
          </button>
          <button
            onClick={onSave}
            className="rounded-[9px] border border-current/25 px-6 py-3.5 text-[13.5px] font-semibold"
          >
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      <div
        className={`pointer-events-none absolute bottom-4 left-5 z-20 text-[11px] tracking-wide sm:left-7 ${cur.dark ? 'text-white/60' : 'text-black/55'}`}
        style={{ opacity: fade }}
      >
        Drag to turn
      </div>
    </section>
  )
}
