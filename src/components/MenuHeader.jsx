import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'

export default function MenuHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/90 backdrop-blur-md border-b border-coffee-100'
          : 'bg-cream border-b border-transparent'
      }`}
    >
      <div className="container-wide relative flex items-center py-3 sm:py-3.5">
        {/* Back button — absolute left, simetris */}
        <Link
          to="/"
          className="absolute left-4 sm:left-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-coffee-200
                     flex items-center justify-center text-coffee-700
                     hover:bg-coffee-700 hover:text-cream hover:border-coffee-700
                     active:scale-95 transition-all"
          aria-label="Kembali ke beranda"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>

        {/* Center title */}
        <div className="flex-1 text-center px-14 sm:px-16">
          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-coffee-400">
            Menu
          </p>
          <h1 className="font-display text-base sm:text-lg font-semibold text-coffee-900 truncate">
            {site.name}
          </h1>
        </div>
      </div>
    </header>
  )
}
