import { useState } from 'react'

const CONTACT_EMAIL = 'info@ranygroup.co.il'
const ARTWORK = {
  src: '/coming-soon.jpg',
  avif: '/coming-soon.avif',
  webp: '/coming-soon.webp',
  width: 1600,
  height: 900,
} as const

const artworkClassName =
  'block h-auto w-auto max-h-[calc(100svh-6.75rem-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px))] max-w-full object-contain'

function App() {
  const [artworkFailed, setArtworkFailed] = useState(false)

  return (
    <main className="flex min-h-dvh w-full max-w-full flex-col items-center justify-center overflow-x-clip bg-canvas px-0 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      <h1 className="sr-only">RANY GROUP — בקרוב</h1>

      {artworkFailed ? (
        <div aria-hidden="true" className="px-6 text-center">
          <p className="text-[2rem] font-light tracking-[0.22em] text-white sm:text-5xl">
            RANY GROUP
          </p>
          <p lang="he" className="mt-4 text-sm tracking-[0.55em] text-white/70">
            בקרוב
          </p>
        </div>
      ) : (
        <picture>
          <source srcSet={ARTWORK.avif} type="image/avif" />
          <source srcSet={ARTWORK.webp} type="image/webp" />
          <img
            src={ARTWORK.src}
            alt=""
            width={ARTWORK.width}
            height={ARTWORK.height}
            fetchPriority="high"
            decoding="async"
            draggable={false}
            onError={() => setArtworkFailed(true)}
            className={artworkClassName}
          />
        </picture>
      )}

      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="mt-5 inline-flex min-h-11 shrink-0 items-center justify-center px-3 text-[0.8125rem] tracking-[0.08em] text-[#d4d4d4] underline decoration-[#d4d4d4]/30 underline-offset-[0.4em] hover:text-white hover:decoration-white/70 focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas sm:text-sm"
      >
        <span className="sr-only" lang="he">
          יצירת קשר בדוא״ל:{' '}
        </span>
        <span dir="ltr">{CONTACT_EMAIL}</span>
      </a>
    </main>
  )
}

export default App
