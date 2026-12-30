import { PRODUCTS, SWATCH } from '../data/products.js'

export default function SwatchStrip({ index, onSelect, dark }) {
  const ring = dark ? 'rgba(255,255,255,.9)' : 'rgba(17,17,17,.9)'
  return (
    <div className="flex items-center gap-1.5 sm:gap-2.5">
      <Arrow dir="left" onClick={() => onSelect((index - 1 + PRODUCTS.length) % PRODUCTS.length)} dark={dark} />
      <div className="flex items-center gap-1.5 sm:gap-2">
        {PRODUCTS.map((p, i) => {
          const [a, b] = SWATCH[p.id]
          const active = i === index
          return (
            <button
              key={p.id}
              onClick={() => onSelect(i)}
              aria-label={`${p.model} ${p.colorway}`}
              className="relative grid place-items-center rounded-full transition-transform duration-300"
              style={{ width: 'var(--dot)', height: 'var(--dot)', transform: active ? 'scale(1.12)' : 'scale(0.86)' }}
            >
              <span
                className="block h-full w-full rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${a} 0 50%, ${b} 50% 100%)`,
                  boxShadow: active ? `0 0 0 1.5px ${ring}` : `inset 0 0 0 1px rgba(0,0,0,.18)`,
                }}
              />
            </button>
          )
        })}
      </div>
      <Arrow dir="right" onClick={() => onSelect((index + 1) % PRODUCTS.length)} dark={dark} />
    </div>
  )
}

function Arrow({ dir, onClick, dark }) {
  return (
    <button onClick={onClick} aria-label={dir === 'left' ? 'Previous' : 'Next'} className="px-1 py-2 opacity-80 hover:opacity-100">
      <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
        <path d={dir === 'left' ? 'M8 1 2 8l6 7' : 'M2 1l6 7-6 7'} stroke={dark ? '#fff' : '#111'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
