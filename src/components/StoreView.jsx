import { PRODUCTS } from '../data/products.js'
import SwatchStrip from './SwatchStrip.jsx'

export default function StoreView({ index, onSelect, onOpen, dark }) {
  const cur = PRODUCTS[index]
  const tone = dark ? 'text-white' : 'text-[#111]'
  return (
    <>
      {/* huge product name, masked vertical stack */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[18px] z-20 px-0">
        <div className="name-mask">
          <div className="name-track" style={{ "--i": index }}>
            {PRODUCTS.map((p) => (
              <span key={p.id} className={`name-line ${tone}`}>{p.model}</span>
            ))}
          </div>
        </div>
      </div>

      {/* right meta column */}
      <div className={`absolute bottom-[112px] right-5 z-30 flex flex-col items-end gap-2 sm:bottom-[18px] sm:right-7 ${tone}`}>
        <div key={cur.id} className="meta-in flex flex-col items-end gap-1">
          <span className="text-[12.5px] font-semibold opacity-80">{cur.colorway}</span>
          <span className="text-[19px] font-bold leading-none">${cur.price}</span>
          <button
            onClick={() => onOpen(index)}
            className="mt-2 rounded-[10px] px-6 py-3 text-[13.5px] font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"
            style={{ background: dark ? '#0e1020' : '#141414' }}
          >
            Open {cur.model}
          </button>
        </div>
        <div className="mt-1">
          <SwatchStrip index={index} onSelect={onSelect} dark={dark} />
        </div>
      </div>
    </>
  )
}
