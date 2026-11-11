import darajaLogo from './assets/daraja-logo.png'

const brandColors = [
  { name: 'Deep Teal', hex: '#0A4969', className: 'bg-deep-teal' },
  { name: 'Forest Green', hex: '#234B3B', className: 'bg-forest-green' },
  { name: 'Terracotta', hex: '#C87558', className: 'bg-terracotta' },
  { name: 'Ivory', hex: '#F7F3E9', className: 'bg-ivory' },
]

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl shadow-deep-teal/10 sm:p-10">
        <img
          src={darajaLogo}
          alt="The DARAJA logo"
          className="mx-auto mb-8 w-44 rounded-2xl"
        />

        <h1 className="text-3xl font-extrabold tracking-tight text-deep-teal">
          DARAJA
        </h1>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Bridging the gap to better oral health
        </p>

        <p className="mt-8 text-sm leading-relaxed text-slate-600">
          Stage 1 complete. Your development environment is running and the
          DARAJA brand palette is loaded into the project.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3">
          {brandColors.map((color) => (
            <div
              key={color.name}
              className="flex items-center gap-3 rounded-2xl bg-ivory/60 p-3 text-left"
            >
              <span
                className={`h-9 w-9 shrink-0 rounded-full ring-1 ring-black/10 ${color.className}`}
              />
              <span className="text-xs">
                <span className="block font-semibold text-slate-800">
                  {color.name}
                </span>
                <span className="text-slate-500">{color.hex}</span>
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-400">
          Vite + React + TypeScript + Tailwind CSS v4
        </p>
      </section>
    </main>
  )
}

export default App