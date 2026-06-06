import { useEffect, useMemo, useRef, useState } from 'react'
import { menuCategories, formatPrice } from '../data/menu'

// ============== ICONS ==============
const CategoryIcon = ({ id, className = 'w-4 h-4' }) => {
  const paths = {
    signature: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.563 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    ),
    coffee: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3M5.25 4.5h9.75a2.25 2.25 0 012.25 2.25v10.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 17.25V6.75A2.25 2.25 0 015.25 4.5z" />
    ),
    'non-coffee': (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    ),
    milk: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2.25m6-2.25v2.25m-6.75 0h7.5A2.25 2.25 0 0118 9.75v9A2.25 2.25 0 0115.75 21h-7.5A2.25 2.25 0 016 18.75v-9A2.25 2.25 0 018.25 7.5z" />
    ),
    'rice-bowl': (
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 11.25a8.25 8.25 0 1016.5 0H3zM8.25 8.25l1.5-1.5m4.5 1.5l1.5 1.5m-7.5 0h7.5" />
    ),
    snack: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.379a48.474 48.474 0 00-6-.371c-2.032 0-4.034.126-6 .37" />
    ),
    pastry: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 19.5C4 12 9 6 19.5 6c0 7.5-6 13.5-15.5 13.5z M4 19.5c1.5-3.5 4-6.5 7-8.5 m8.5-5c-2 1.5-4 3-5 4.5" />
    ),
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
      {paths[id] || paths.coffee}
    </svg>
  )
}

// Search icon
const IconSearch = (p) => (
  <svg {...p} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
  </svg>
)

// Heart icon
const IconHeart = (p) => (
  <svg {...p} fill={p.filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
  </svg>
)

// Star icon
const IconStar = (p) => (
  <svg {...p} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
  </svg>
)

// Arrow up icon
const IconArrowUp = (p) => (
  <svg {...p} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
  </svg>
)

// Sparkle icon
const IconSparkle = (p) => (
  <svg {...p} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
  </svg>
)

// ============== CATEGORY STYLING ==============
const categoryStyle = {
  signature:   { gradient: 'from-amber-100 to-amber-50',   text: 'text-amber-800',   ring: 'ring-amber-200' },
  coffee:      { gradient: 'from-coffee-100 to-coffee-50', text: 'text-coffee-800',   ring: 'ring-coffee-200' },
  'non-coffee':{ gradient: 'from-emerald-100 to-emerald-50', text: 'text-emerald-800', ring: 'ring-emerald-200' },
  milk:        { gradient: 'from-sky-100 to-sky-50',     text: 'text-sky-800',     ring: 'ring-sky-200' },
  'rice-bowl': { gradient: 'from-orange-100 to-orange-50', text: 'text-orange-800', ring: 'ring-orange-200' },
  snack:       { gradient: 'from-rose-100 to-rose-50',     text: 'text-rose-800',    ring: 'ring-rose-200' },
  pastry:      { gradient: 'from-yellow-100 to-yellow-50', text: 'text-yellow-800', ring: 'ring-yellow-200' },
}

// ============== LEAF ORNAMENT ==============
function LeafOrnament({ className = '' }) {
  return (
    <svg className={`text-coffee-700 ${className}`} viewBox="0 0 80 24" fill="currentColor" aria-hidden="true">
      <path d="M40 2 C36 0, 36 4, 40 6 C44 4, 44 0, 40 2Z" />
      <path d="M40 10 C32 6, 22 4, 14 6 C16 12, 26 14, 40 12Z" opacity="0.9" />
      <path d="M40 14 C32 18, 22 20, 14 18 C16 12, 26 10, 40 14Z" opacity="0.7" />
      <path d="M40 10 C48 6, 58 4, 66 6 C64 12, 54 14, 40 12Z" opacity="0.9" />
      <path d="M40 14 C48 18, 58 20, 66 18 C64 12, 54 10, 40 14Z" opacity="0.7" />
    </svg>
  )
}

// ============== PRICE DISPLAY ==============
function PriceDisplay({ item }) {
  if (item.price != null) {
    return (
      <div className="font-display text-[15px] sm:text-base font-bold text-coffee-900 whitespace-nowrap tabular-nums leading-tight">
        {formatPrice(item.price)}
      </div>
    )
  }
  if (item.prices) {
    const { ice, hot } = item.prices
    return (
      <div className="flex flex-col gap-0.5">
        {ice != null && (
          <div className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-coffee-400 font-bold">Ice</span>
            <span className="font-display text-[13px] sm:text-sm font-bold text-coffee-900 tabular-nums">
              {formatPrice(ice)}
            </span>
          </div>
        )}
        {hot != null && (
          <div className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-coffee-400 font-bold">Hot</span>
            <span className="font-display text-[13px] sm:text-sm font-bold text-coffee-900 tabular-nums">
              {formatPrice(hot)}
            </span>
          </div>
        )}
      </div>
    )
  }
  return null
}

// ============== ANIMATED MENU ITEM CARD ==============
function MenuItemCard({ item, idx, isFavorite, onToggleFavorite, catId }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [popping, setPopping] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const fav = isFavorite(item.name)
  const style = categoryStyle[catId] || categoryStyle.coffee

  const handleFav = (e) => {
    e.stopPropagation()
    setPopping(true)
    onToggleFavorite(item.name)
    setTimeout(() => setPopping(false), 500)
  }

  return (
    <li
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: `${(idx % 8) * 40}ms` }}
    >
      <div
        className={`group relative bg-white rounded-2xl p-3.5 sm:p-4
                    border border-coffee-100/60
                    shadow-soft hover:shadow-card
                    transition-all duration-300 ease-out
                    hover:-translate-y-0.5
                    active:scale-[0.98] active:shadow-soft
                    ${item.bestSeller ? 'ring-1 ring-amber-200/60' : ''}`}
      >
        <div className="flex items-start gap-3">
          {/* Icon circle — kategori */}
          <div className={`shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${style.gradient} flex items-center justify-center shadow-sm ring-1 ${style.ring}`}>
            <CategoryIcon id={catId} className="w-5 h-5 sm:w-5 sm:h-5" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h4 className="font-display text-[15px] sm:text-base font-semibold text-coffee-900 leading-tight break-words">
                  {item.name}
                </h4>
                {item.bestSeller && (
                  <span className="inline-flex items-center gap-0.5 mt-1 text-[9px] sm:text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-200 to-yellow-300 text-amber-900 font-bold animate-best-pulse">
                    <IconStar className="w-2.5 h-2.5" />
                    Best
                  </span>
                )}
              </div>

              {/* Heart button */}
              <button
                type="button"
                onClick={handleFav}
                className={`shrink-0 -mt-0.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center
                            transition-all duration-200 active:scale-75
                            ${
                              fav
                                ? 'bg-red-100 text-red-500 ring-1 ring-red-200'
                                : 'bg-coffee-50 text-coffee-300 hover:bg-red-50 hover:text-red-400'
                            }`}
                aria-label={fav ? 'Hapus dari favorit' : 'Tambah ke favorit'}
              >
                <IconHeart
                  filled={fav}
                  className={`w-4 h-4 sm:w-5 sm:h-5 ${popping ? 'animate-heart-pop' : ''}`}
                />
              </button>
            </div>

            {item.desc && (
              <p className="mt-1 text-[11px] sm:text-xs text-coffee-500 leading-snug line-clamp-2">
                {item.desc}
              </p>
            )}

            <div className="mt-2 flex items-end justify-between gap-2">
              <PriceDisplay item={item} />
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

// ============== BACK TO TOP ==============
function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-5 right-4 z-40 w-12 h-12 rounded-full
                  bg-coffee-900 text-cream shadow-card
                  flex items-center justify-center
                  active:scale-90 transition-all duration-300
                  hover:bg-coffee-800
                  ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
      aria-label="Kembali ke atas"
    >
      <IconArrowUp className="w-5 h-5" />
    </button>
  )
}

// ============== MENU PAGE ==============
export default function MenuPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('')
  const [favorites, setFavorites] = useState(() => {
    if (typeof window === 'undefined') return new Set()
    try {
      return new Set(JSON.parse(localStorage.getItem('neduh-favorites') || '[]'))
    } catch {
      return new Set()
    }
  })
  const chipsScrollRef = useRef(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return menuCategories
    return menuCategories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (it) =>
            it.name.toLowerCase().includes(q) ||
            (it.desc && it.desc.toLowerCase().includes(q))
        ),
      }))
      .filter((cat) => cat.items.length > 0)
  }, [query])

  const totalItems = filtered.reduce((sum, cat) => sum + cat.items.length, 0)
  const favCount = favorites.size

  // Best sellers — kumpulin dari semua kategori
  const bestSellers = useMemo(() => {
    return menuCategories.flatMap((cat) =>
      cat.items
        .filter((it) => it.bestSeller)
        .map((it) => ({ ...it, catId: cat.id, catName: cat.name }))
    )
  }, [])

  // Highlight kategori yang lagi kelihatan di layar
  useEffect(() => {
    if (typeof window === 'undefined') return
    const sections = menuCategories
      .map((c) => document.getElementById(`cat-${c.id}`))
      .filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveCategory(visible.target.dataset.cat)
      },
      { rootMargin: '-200px 0px -50% 0px', threshold: [0, 0.2, 0.5, 0.8, 1] }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Auto-center chip yang aktif
  useEffect(() => {
    if (!activeCategory || typeof window === 'undefined') return
    const container = chipsScrollRef.current
    if (!container) return
    const chip = document.getElementById(`chip-${activeCategory}`)
    if (!chip) return
    if (window.innerWidth >= 640) return

    const containerWidth = container.clientWidth
    const chipLeft = chip.offsetLeft
    const chipWidth = chip.offsetWidth
    const currentScroll = container.scrollLeft
    const maxScroll = container.scrollWidth - containerWidth
    const targetScroll = chipLeft - (containerWidth - chipWidth) / 2
    const clamped = Math.max(0, Math.min(maxScroll, targetScroll))

    if (Math.abs(clamped - currentScroll) > 8) {
      container.scrollTo({ left: clamped, behavior: 'smooth' })
    }
  }, [activeCategory])

  const toggleFavorite = (name) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      try {
        localStorage.setItem('neduh-favorites', JSON.stringify([...next]))
      } catch {
        /* ignore */
      }
      return next
    })
  }

  const isFavorite = (name) => favorites.has(name)

  const scrollToCategory = (id) => {
    const el = document.getElementById(`cat-${id}`)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 140
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section className="bg-cream min-h-screen">
      {/* === HERO — minimal & clean === */}
      <div className="container-narrow pt-6 pb-3 sm:pt-10 sm:pb-4 text-center">
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-coffee-500 font-semibold">
          Our Menu
        </p>
        <h2 className="mt-1.5 sm:mt-2 font-display text-[26px] sm:text-3xl font-bold text-coffee-900 leading-tight">
          Pilih <span className="italic text-coffee-700">Favoritmu</span>
        </h2>
        <div className="mt-2.5 sm:mt-3 flex justify-center">
          <LeafOrnament className="w-12 sm:w-16 h-3.5 sm:h-5" />
        </div>
      </div>

      {/* === SEARCH === */}
      <div className="container-narrow px-4">
        <div className="relative max-w-lg mx-auto">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-coffee-400 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari menu..."
            className="w-full pl-11 sm:pl-12 pr-11 sm:pr-12 py-3 sm:py-3.5 rounded-2xl bg-white border border-coffee-200
                       text-coffee-900 placeholder:text-coffee-400 text-sm sm:text-base
                       focus:outline-none focus:ring-2 focus:ring-coffee-700 focus:border-transparent
                       shadow-soft transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full
                         bg-coffee-100 active:bg-coffee-200 text-coffee-700
                         flex items-center justify-center transition-colors"
              aria-label="Hapus pencarian"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        {query && (
          <p className="mt-2 text-[11px] sm:text-xs text-coffee-500 text-center font-medium">
            {totalItems > 0 ? `${totalItems} menu ditemukan` : 'Menu tidak ditemukan'}
          </p>
        )}
      </div>

      {/* === STICKY CATEGORY TABS === */}
      <div className="sticky top-[56px] sm:top-[68px] z-30 mt-4 sm:mt-5">
        <div className="bg-cream/95 backdrop-blur-md border-y border-coffee-100">
          <div className="container-narrow relative">
            <div
              ref={chipsScrollRef}
              className="flex gap-1.5 sm:gap-2 overflow-x-auto py-2.5 sm:py-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center scrollbar-hide"
            >
              {menuCategories.map((cat) => {
                const isActive = activeCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    id={`chip-${cat.id}`}
                    type="button"
                    onClick={() => scrollToCategory(cat.id)}
                    className={`shrink-0 inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-sm font-semibold transition-all duration-300 active:scale-95 ${
                      isActive
                        ? 'bg-coffee-900 text-cream shadow-soft'
                        : 'bg-white text-coffee-700 border border-coffee-200 hover:bg-coffee-50 hover:border-coffee-300'
                    }`}
                  >
                    <CategoryIcon id={cat.id} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    {cat.name}
                  </button>
                )
              })}
            </div>
            {/* Right fade */}
            <div
              className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-cream via-cream/80 to-transparent pointer-events-none sm:hidden"
              aria-hidden="true"
            />
            {/* Left fade */}
            <div
              className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-cream via-cream/80 to-transparent pointer-events-none sm:hidden"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* === MAIN CONTENT === */}
      <div className="container-narrow pt-5 sm:pt-8 pb-28">
        {/* === BEST SELLERS CAROUSEL (kalau ga lagi search) === */}
        {!query && bestSellers.length > 0 && (
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center gap-2 mb-3 px-1">
              <IconSparkle className="w-4 h-4 text-amber-500" />
              <h3 className="font-display text-base sm:text-lg font-bold text-coffee-900">
                Best Seller
              </h3>
              <span className="ml-auto text-[10px] sm:text-xs text-coffee-500">
                {bestSellers.length} favorit
              </span>
            </div>
            <div className="flex gap-3 overflow-x-auto -mx-4 px-4 pb-2 scrollbar-hide snap-x snap-mandatory">
              {bestSellers.map((item, idx) => {
                const style = categoryStyle[item.catId] || categoryStyle.coffee
                const fav = isFavorite(item.name)
                return (
                  <div
                    key={item.name}
                    className="shrink-0 w-56 sm:w-60 snap-start bg-gradient-to-br from-amber-50 via-cream to-yellow-50
                               rounded-2xl p-3.5 border border-amber-200/60 shadow-soft
                               hover:shadow-card transition-all duration-300 hover:-translate-y-0.5
                               animate-fade-in-up"
                    style={{ animationDelay: `${idx * 80}ms` }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${style.gradient} flex items-center justify-center ring-1 ${style.ring}`}>
                        <CategoryIcon id={item.catId} className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <h4 className="font-display text-sm font-bold text-coffee-900 truncate">
                            {item.name}
                          </h4>
                          <IconStar className="w-3 h-3 text-amber-500 shrink-0" />
                        </div>
                        <p className="text-[10px] text-coffee-500 italic truncate">
                          {item.catName}
                        </p>
                      </div>
                    </div>
                    <p className="mt-2 text-[11px] text-coffee-600 leading-snug line-clamp-2">
                      {item.desc}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-coffee-900">
                        {item.price ? formatPrice(item.price) : (
                          <span className="text-[10px] text-coffee-500">dari {formatPrice(item.prices.ice || item.prices.hot)}</span>
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(item.name)}
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-all active:scale-75 ${
                          fav ? 'bg-red-100 text-red-500' : 'bg-white text-coffee-400 hover:text-red-400'
                        }`}
                        aria-label={fav ? 'Hapus dari favorit' : 'Tambah ke favorit'}
                      >
                        <IconHeart filled={fav} className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* === MENU BY CATEGORY === */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto rounded-full bg-coffee-100 flex items-center justify-center mb-4">
              <IconSearch className="w-10 h-10 text-coffee-400" />
            </div>
            <h3 className="font-display text-lg font-semibold text-coffee-700">
              Menu tidak ditemukan
            </h3>
            <p className="mt-1 text-xs text-coffee-500">
              Coba kata kunci lain, ya.
            </p>
          </div>
        ) : (
          <div className="space-y-8 sm:space-y-10">
            {filtered.map((cat) => {
              const style = categoryStyle[cat.id] || categoryStyle.coffee
              return (
                <div
                  key={cat.id}
                  id={`cat-${cat.id}`}
                  data-cat={cat.id}
                  className="scroll-mt-32"
                >
                  {/* Category header — compact inline */}
                  <div className="flex items-center gap-3 mb-3 px-1">
                    <div className={`shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br ${style.gradient} flex items-center justify-center ring-1 ${style.ring}`}>
                      <CategoryIcon id={cat.id} className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-coffee-900 leading-tight">
                        {cat.name}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-coffee-500 italic truncate">
                        {cat.tagline}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] sm:text-xs text-coffee-400 font-semibold tabular-nums">
                      {cat.items.length}
                    </span>
                  </div>

                  {/* Items */}
                  <ul className="space-y-2.5 sm:space-y-3">
                    {cat.items.map((item, idx) => (
                      <MenuItemCard
                        key={item.name}
                        item={item}
                        idx={idx}
                        isFavorite={isFavorite}
                        onToggleFavorite={toggleFavorite}
                        catId={cat.id}
                      />
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        )}

        {/* === FAVORITES SUMMARY === */}
        {favCount > 0 && !query && (
          <div
            className="mt-8 p-4 rounded-2xl bg-white border border-coffee-100 shadow-soft flex items-center gap-3 animate-fade-in-up"
          >
            <div className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
              <IconHeart filled className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-coffee-900">
                {favCount} menu favorit
              </p>
              <p className="text-[11px] text-coffee-500">
                Tap ♡ di menu mana saja untuk menambahkan
              </p>
            </div>
          </div>
        )}
      </div>

      <BackToTop />
    </section>
  )
}
