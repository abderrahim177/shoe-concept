import { useState } from 'react'
import { PRODUCTS } from '../data/products.js'

export default function InsideSection({ index, onChooseSize, dark }) {
  const cur = PRODUCTS[index]
  const tone = dark ? 'text-white' : 'text-[#111]'
  const [openParts, setOpenParts] = useState(true)
  const [openSizing, setOpenSizing] = useState(false)

  return (
    <section id="inside" className={`relative z-20 px-5 pb-24 pt-[14vh] sm:px-7 ${tone}`}>
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-10 sm:grid-cols-[1.15fr_1fr] sm:gap-14">
        <div className="flex flex-col gap-5">
          {['a', 'b'].map((slot) => (
            <div key={slot} className="thumb-card" data-slot={slot}>
              <img
                src={`${import.meta.env.BASE_URL}cards/${index}-${slot}.png`}
                alt={`${cur.model} ${cur.colorway}`}
                loading="lazy"
                draggable="false"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col">
          <div className="flex items-end justify-between">
            <h2 className="text-[34px] font-extrabold leading-none tracking-[-0.03em]">{cur.model}</h2>
            <span className="text-[15px] font-semibold">${cur.price}</span>
          </div>
          <p className="mt-5 max-w-[46ch] text-[19px] font-semibold leading-[1.35] tracking-[-0.01em]">
            {cur.spec.paragraph}
          </p>

          <dl className="mt-7 border-t border-current/20 text-[14px]">
            {cur.spec.rows.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between border-b border-current/15 py-3.5">
                <dt className="opacity-80">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}

            <div className="border-b border-current/15">
              <button onClick={() => setOpenParts((v) => !v)} className="flex w-full items-center justify-between py-3.5">
                <span className="opacity-80">Parts</span>
                <span className="text-[16px] font-semibold leading-none">{openParts ? '\u2212' : '+'}</span>
              </button>
              <div className="acc" style={{ maxHeight: openParts ? 260 : 0 }}>
                <ul className="overflow-hidden pb-3 text-[14px] font-semibold leading-[1.65]">
                  {cur.spec.parts.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            </div>

            <div className="border-b border-current/15">
              <button onClick={() => setOpenSizing((v) => !v)} className="flex w-full items-center justify-between py-3.5">
                <span className="opacity-80">Sizing</span>
                <span className="text-[16px] font-semibold leading-none">{openSizing ? '\u2212' : '+'}</span>
              </button>
              <div className="acc" style={{ maxHeight: openSizing ? 160 : 0 }}>
                <p className="overflow-hidden pb-3 text-[14px] opacity-80">{cur.spec.sizing}</p>
              </div>
            </div>
          </dl>

          <button
            onClick={onChooseSize}
            className={`mt-6 w-full rounded-[10px] px-6 py-4 text-[14px] font-semibold ${dark ? 'bg-white text-[#111]' : 'bg-[#111] text-white'}`}
          >
            Choose a size
          </button>
        </div>
      </div>

      <div id="about" className="mx-auto mt-24 max-w-[1500px] border-t border-current/15 pt-8 text-[13px] opacity-70">
        <p className="max-w-[60ch]">
          V is a concept storefront: every shoe on this page is a real-time 3D model, not a photo.
          Drag any shoe to turn it. A demo page, built to show the idea.
        </p>
        <p className="mt-4 max-w-[70ch] text-[12px] leading-[1.5] opacity-80">
          3D model:{' '}
          <a
            href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Materials Variants Shoe
          </a>{' '}
          &copy; 2021, Shopify.{' '}
          <a
            href="https://creativecommons.org/licenses/by/4.0/legalcode"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Creative Commons Attribution 4.0 International
          </a>
          . Typeface: Inter, SIL Open Font License 1.1.
        </p>
      </div>
    </section>
  )
}
