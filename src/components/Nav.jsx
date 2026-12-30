import VMark from './VMark.jsx'

export default function Nav({ view, onBack, onShoes, onInside, onAbout, onBag, dark, bagCount }) {
  const tone = dark ? 'text-white' : 'text-[#111]'
  const pill = dark ? 'border-white/35' : 'border-black/30'
  return (
    <header className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex h-[64px] items-center justify-between px-4 sm:h-[72px] sm:px-7 ${tone}`}>
      <button onClick={onShoes} className="pointer-events-auto flex items-center" aria-label="V home">
        <VMark size={30} />
      </button>

      <nav className={`pointer-events-auto absolute left-1/2 flex -translate-x-1/2 items-center gap-4 rounded-full border px-4 py-2 text-[12px] sm:gap-7 sm:px-6 sm:py-2.5 sm:text-[13.5px] font-semibold ${pill}`}>
        {view === 'product' ? (
          <button onClick={onBack} className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-[15px] leading-none">&#8592;</span> Back
          </button>
        ) : (
          <>
            <button onClick={onShoes} className="whitespace-nowrap">Shoes</button>
            <button onClick={onInside} className="whitespace-nowrap opacity-70 hover:opacity-100">Inside</button>
            <button onClick={onAbout} className="whitespace-nowrap opacity-70 hover:opacity-100">About</button>
          </>
        )}
      </nav>

      <div className="pointer-events-auto flex items-center gap-3">
        <button
          onClick={onBag}
          className="relative rounded-full bg-[#c9ee55] px-4 py-2 text-[12.5px] sm:px-5 sm:py-2.5 sm:text-[13.5px] font-semibold text-[#111] shadow-[0_2px_10px_rgba(0,0,0,0.10)]"
        >
          Bag{bagCount > 0 ? ` (${bagCount})` : ''}
        </button>
        <button aria-label="Menu" className="flex flex-col gap-[5px] px-1">
          <span className={`block h-[2px] w-[18px] rounded ${dark ? 'bg-white' : 'bg-[#111]'}`} />
          <span className={`block h-[2px] w-[18px] rounded ${dark ? 'bg-white' : 'bg-[#111]'}`} />
          <span className={`block h-[2px] w-[18px] rounded ${dark ? 'bg-white' : 'bg-[#111]'}`} />
        </button>
      </div>
    </header>
  )
}
