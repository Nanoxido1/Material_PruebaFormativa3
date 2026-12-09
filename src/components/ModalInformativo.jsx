import { useId, useState } from 'react'

function ModalInformativo({ storageKey, titulo, descripcion, funcionalidades }) {
  const [abierto, setAbierto] = useState(
    () => localStorage.getItem(storageKey) !== 'true',
  )
  const tituloId = useId()

  function cerrar() {
    localStorage.setItem(storageKey, 'true')
    setAbierto(false)
  }

  if (!abierto) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-cft-carbon/60 p-4 backdrop-blur-md"
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        className="my-auto max-h-[calc(100svh-2rem)] w-full max-w-lg overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-2xl shadow-cft-carbon/25"
      >
        <header className="relative overflow-hidden bg-gradient-to-br from-cft-naranja via-cft-coral to-[#f6a17f] px-6 py-7 text-white sm:px-8 sm:py-8">
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-12 h-48 w-48 rounded-full border-[24px] border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute right-24 bottom-[-4.5rem] h-32 w-32 rounded-full bg-white/10"
          />
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 shadow-inner ring-1 ring-white/30">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.7}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
                  />
                </svg>
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/85">
                ✨ Guía rápida · MiCompañero
              </span>
            </div>
            <h2
              id={tituloId}
              className="mt-5 max-w-sm text-2xl font-bold leading-tight tracking-tight sm:text-[1.7rem]"
            >
              {titulo}
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/90">
              {descripcion}
            </p>
          </div>
        </header>

        <div className="max-h-[min(55vh,26rem)] overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-neutral-400">
            ¿Qué puedes hacer aquí? 👇
          </p>
          <ul className="space-y-2.5">
            {funcionalidades.map((funcionalidad) => (
              <li
                key={funcionalidad.texto}
                className="group flex items-start gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/80 p-3.5 text-sm leading-relaxed text-neutral-700 transition-all hover:-translate-y-0.5 hover:border-cft-durazno/60 hover:bg-orange-50/50 hover:shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-cft-durazno/25 text-xl shadow-sm ring-1 ring-cft-durazno/30 transition-transform group-hover:scale-105"
                >
                  {funcionalidad.emoji}
                </span>
                <span className="pt-1">{funcionalidad.texto}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-neutral-100 pt-4">
            <button
              type="button"
              onClick={cerrar}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-cft-carbon px-5 py-3 text-sm font-semibold text-white shadow-md shadow-cft-carbon/15 transition-all hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cft-naranja"
            >
              ¡Entendido! 🎉
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m9 18 6-6-6-6"
                />
              </svg>
            </button>
            <p className="mt-3 text-center text-[11px] text-neutral-400">
              Puedes empezar a explorar cuando quieras.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ModalInformativo
