import { Link } from 'react-router-dom'
import { site } from '../data/site'

// ============== ICONS ==============
const IconMenu = (p) => (
  <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
)
const IconMap = (p) => (
  <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)
const IconIG = (p) => (
  <svg {...p} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 00-2.13 1.38A5.86 5.86 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.73 1.46 1.38 2.13a5.86 5.86 0 002.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 002.13-1.38 5.86 5.86 0 001.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 00-1.38-2.13A5.86 5.86 0 0019.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zM12 16a4 4 0 114-4 4 4 0 01-4 4zm6.4-11.85a1.44 1.44 0 11-1.44 1.44 1.44 1.44 0 011.44-1.44z" />
  </svg>
)
const IconTikTok = (p) => (
  <svg {...p} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.98a8.18 8.18 0 004.77 1.52V7.05a4.84 4.84 0 01-1.01-.36z" />
  </svg>
)
const IconArrow = (p) => (
  <svg {...p} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
)
const IconPin = (p) => (
  <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)
const IconSparkle = (p) => (
  <svg {...p} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
  </svg>
)
const IconCoffee = (p) => (
  <svg {...p} fill="currentColor" viewBox="0 0 24 24">
    <path d="M2 21h18v-2H2v2zM20 8h-2V5h2v3zm0-5H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.9 2-2V5c0-1.11-.89-2-2-2z" />
  </svg>
)

// ============== DECORATIVE SVG ==============

// Coffee bean — melayang di background
const CoffeeBean = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <ellipse cx="16" cy="16" rx="9" ry="13" transform="rotate(-30 16 16)" />
    <path
      d="M9 6 Q16 16 23 26"
      stroke="#FAF3E7"
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
      transform="rotate(-30 16 16)"
    />
  </svg>
)

// Uap kopi — 3 garis wavy naik perlahan
function Steam({ className = '' }) {
  return (
    <div className={`pointer-events-none flex justify-center gap-1.5 ${className}`} aria-hidden="true">
      <span
        className="block w-1.5 h-7 rounded-full bg-coffee-300/50 animate-steam"
        style={{ animationDelay: '0s' }}
      />
      <span
        className="block w-1.5 h-9 rounded-full bg-coffee-300/60 animate-steam"
        style={{ animationDelay: '0.6s' }}
      />
      <span
        className="block w-1.5 h-6 rounded-full bg-coffee-300/40 animate-steam"
        style={{ animationDelay: '1.2s' }}
      />
    </div>
  )
}

// Bintang berkedip — di sekitar logo
function Sparkle({ className = '', style }) {
  return (
    <svg
      className={`absolute text-coffee-300 ${className}`}
      style={style}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
    </svg>
  )
}

// Cangkir kopi kecil di pojok — bonus dekoratif
function MiniCup({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {/* Steam */}
      <path
        d="M22 12c0 4-3 5-3 9"
        strokeLinecap="round"
        opacity="0.5"
        className="animate-steam origin-bottom"
      />
      <path
        d="M32 9c0 4-3 5-3 9"
        strokeLinecap="round"
        opacity="0.5"
        className="animate-steam origin-bottom"
        style={{ animationDelay: '0.5s' }}
      />
      <path
        d="M42 12c0 4-3 5-3 9"
        strokeLinecap="round"
        opacity="0.5"
        className="animate-steam origin-bottom"
        style={{ animationDelay: '1s' }}
      />
      {/* Handle */}
      <path
        d="M44 28h3a5 5 0 0 1 0 10h-3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cup */}
      <path
        d="M14 24h34l-3.5 22a5 5 0 0 1-5 4.4H22.5a5 5 0 0 1-5-4.4L14 24z"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// ============== LINKS DATA ==============
const links = [
  {
    key: 'menu',
    label: 'Lihat Menu',
    sub: 'Kopi, non-kopi, snacks, desserts',
    icon: IconMenu,
    href: '/menu',
    external: false,
    primary: true,
  },
  {
    key: 'maps',
    label: 'Lokasi Kami',
    sub: 'Buka di Google Maps',
    icon: IconMap,
    href: site.mapsUrl, // di-resolve langsung
    external: true,
  },
  {
    key: 'instagram',
    label: 'Instagram',
    sub: '@neduhcoffee.id',
    icon: IconIG,
    href: site.socials.instagram,
    external: true,
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    sub: '@neduh.coffee',
    icon: IconTikTok,
    href: site.socials.tiktok,
    external: true,
  },
]

// ============== COMPONENT ==============
export default function Linktree() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-cream via-coffee-50 to-cream-dark">
      {/* === Background layers === */}

      {/* Animated gradient blobs */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[28rem] h-[28rem] bg-coffee-300/25 rounded-full blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-[28rem] h-[28rem] bg-coffee-200/40 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-coffee-100/30 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />

      {/* Floating coffee beans — 8 butir */}
      <CoffeeBean className="absolute top-[6%] left-[5%] w-9 h-9 text-coffee-200 opacity-60 animate-float" />
      <CoffeeBean className="absolute top-[12%] right-[8%] w-7 h-7 text-coffee-300 opacity-50 animate-float-slow" />
      <CoffeeBean className="absolute top-[28%] left-[3%] w-11 h-11 text-coffee-200 opacity-40 animate-float-slow" style={{ animationDelay: '1s' }} />
      <CoffeeBean className="absolute top-[40%] right-[4%] w-8 h-8 text-coffee-300 opacity-50 animate-float" style={{ animationDelay: '1.5s' }} />
      <CoffeeBean className="absolute top-[58%] left-[6%] w-10 h-10 text-coffee-200 opacity-50 animate-float-slow" style={{ animationDelay: '2s' }} />
      <CoffeeBean className="absolute top-[70%] right-[7%] w-7 h-7 text-coffee-300 opacity-60 animate-float" style={{ animationDelay: '0.5s' }} />
      <CoffeeBean className="absolute bottom-[12%] left-[15%] w-9 h-9 text-coffee-200 opacity-50 animate-float-slow" style={{ animationDelay: '3s' }} />
      <CoffeeBean className="absolute bottom-[6%] right-[15%] w-12 h-12 text-coffee-300 opacity-40 animate-float" style={{ animationDelay: '2.5s' }} />

      {/* Mini cup dekorasi */}
      <MiniCup className="absolute top-[14%] right-[3%] w-16 h-16 text-coffee-300 opacity-40 animate-float-slow hidden sm:block" />
      <MiniCup className="absolute bottom-[18%] left-[2%] w-14 h-14 text-coffee-200 opacity-50 animate-float hidden sm:block" style={{ animationDelay: '1.5s' }} />

      {/* === Main content === */}
      <div className="relative container-narrow min-h-screen flex flex-col items-center justify-center py-10 sm:py-14">
        {/* === Profile === */}
        <div className="text-center animate-fade-in-up">
          {/* Logo + ring + sparkles + steam */}
          <div className="relative inline-block">
            {/* Pulse ring di belakang logo */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-coffee-400 via-coffee-300 to-coffee-500 animate-pulse-ring" />

            {/* Sparkles di sekitar logo */}
            <Sparkle className="w-3 h-3 -top-1 -left-2 animate-twinkle" />
            <Sparkle className="w-4 h-4 top-1 -right-3 animate-twinkle" style={{ animationDelay: '0.6s' }} />
            <Sparkle className="w-2.5 h-2.5 -bottom-1 left-2 animate-twinkle" style={{ animationDelay: '1.2s' }} />
            <Sparkle className="w-3.5 h-3.5 -top-3 right-6 animate-twinkle" style={{ animationDelay: '1.8s' }} />

            {/* Logo image */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden ring-4 ring-cream shadow-card bg-coffee-50">
              {site.photo ? (
                <img
                  src={site.photo}
                  alt={site.name}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              ) : (
                <div className="w-full h-full bg-coffee-200" />
              )}
            </div>

            {/* Verified dot */}
            <div className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-coffee-700 ring-4 ring-cream flex items-center justify-center text-cream shadow-soft">
              <IconSparkle className="w-4 h-4" />
            </div>

            {/* Steam di atas logo */}
            <Steam className="absolute -top-10 left-1/2 -translate-x-1/2" />
          </div>

          {/* Name */}
          <h1 className="mt-8 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-coffee-900">
            {site.name}
          </h1>

          {/* Location */}
          {site.locationLabel && (
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm text-coffee-600">
              <IconPin className="w-3.5 h-3.5" />
              {site.locationLabel}
            </div>
          )}

          {/* Tagline with decorative beans */}
          <div className="mt-4 flex items-center justify-center gap-2 sm:gap-3">
            <CoffeeBean className="w-3.5 h-3.5 text-coffee-400 opacity-70 hidden sm:block" />
            <p className="font-display italic text-lg sm:text-xl text-coffee-500">
              {site.tagline}
            </p>
            <CoffeeBean className="w-3.5 h-3.5 text-coffee-400 opacity-70 hidden sm:block" />
          </div>
        </div>

        {/* === Links === */}
        <ul className="mt-10 sm:mt-12 w-full max-w-md space-y-3 sm:space-y-4">
          {links.map((link, i) => {
            const Icon = link.icon
            const isPrimary = link.primary
            const baseClasses = `group relative w-full flex items-center gap-4 px-5 sm:px-6 py-4 sm:py-5
              rounded-2xl border transition-all duration-300 ease-out
              hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]
              overflow-hidden`
            const variants = isPrimary
              ? 'bg-coffee-700 text-cream border-coffee-700 shadow-card hover:bg-coffee-800 hover:shadow-card'
              : 'bg-white/90 backdrop-blur text-coffee-800 border-coffee-200 shadow-soft hover:bg-coffee-700 hover:text-cream hover:border-coffee-700 hover:shadow-card'

            const content = (
              <>
                {/* Shine sweep effect untuk primary button */}
                {isPrimary && (
                  <span
                    className="pointer-events-none absolute inset-0 -translate-x-full
                               bg-gradient-to-r from-transparent via-white/20 to-transparent
                               group-hover:translate-x-full transition-transform duration-700"
                  />
                )}

                {/* Icon */}
                <div
                  className={`relative shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                    isPrimary
                      ? 'bg-coffee-600 text-cream group-hover:bg-coffee-500'
                      : 'bg-coffee-100 text-coffee-700 group-hover:bg-coffee-600 group-hover:text-cream'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                {/* Label */}
                <div className="relative flex-1 text-left min-w-0">
                  <div className="font-semibold text-base sm:text-lg truncate">
                    {link.label}
                  </div>
                  <div
                    className={`text-xs sm:text-sm truncate transition-colors ${
                      isPrimary ? 'text-coffee-200' : 'text-coffee-500 group-hover:text-coffee-100'
                    }`}
                  >
                    {link.sub}
                  </div>
                </div>

                {/* Arrow */}
                <div
                  className={`relative shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all
                  group-hover:translate-x-1 ${
                    isPrimary
                      ? 'bg-coffee-600 text-cream group-hover:bg-coffee-500'
                      : 'bg-coffee-50 text-coffee-600 group-hover:bg-coffee-600 group-hover:text-cream'
                  }`}
                >
                  <IconArrow className="w-4 h-4" />
                </div>
              </>
            )

            return (
              <li
                key={link.key}
                className="animate-fade-in-up"
                style={{ animationDelay: `${0.2 + i * 0.1}s` }}
              >
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${baseClasses} ${variants}`}
                  >
                    {content}
                  </a>
                ) : (
                  <Link to={link.href} className={`${baseClasses} ${variants}`}>
                    {content}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>

        {/* === Decorative coffee line bawah === */}
        <div
          className="mt-10 sm:mt-12 flex items-center gap-3 animate-fade-in"
          style={{ animationDelay: '0.8s' }}
        >
          <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-coffee-300" />
          <IconCoffee className="w-5 h-5 text-coffee-400" />
          <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-coffee-300" />
        </div>

        {/* === Footer === */}
        <div
          className="mt-6 text-center animate-fade-in"
          style={{ animationDelay: '1s' }}
        >
          <p className="text-[11px] sm:text-xs text-coffee-400/80 tracking-widest uppercase">
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="mt-1 text-[10px] text-coffee-400/50">
            Crafted with ☕ &amp; care
          </p>
        </div>
      </div>
    </div>
  )
}
