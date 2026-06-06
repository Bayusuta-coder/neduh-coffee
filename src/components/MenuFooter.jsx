import { site } from '../data/site'

// Ikon singkat untuk footer
const IconWA = (p) => (
  <svg {...p} fill="currentColor" viewBox="0 0 24 24">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
  </svg>
)
const IconIG = (p) => (
  <svg {...p} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 00-2.13 1.38A5.86 5.86 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.73 1.46 1.38 2.13a5.86 5.86 0 002.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 002.13-1.38 5.86 5.86 0 001.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 00-1.38-2.13A5.86 5.86 0 0019.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zM12 16a4 4 0 114-4 4 4 0 01-4 4zm6.4-11.85a1.44 1.44 0 11-1.44 1.44 1.44 1.44 0 011.44-1.44z" />
  </svg>
)
const IconMap = (p) => (
  <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)
const IconTikTok = (p) => (
  <svg {...p} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.98a8.18 8.18 0 004.77 1.52V7.05a4.84 4.84 0 01-1.01-.36z" />
  </svg>
)

export default function MenuFooter() {
  const year = new Date().getFullYear()

  const links = [
    {
      label: 'WhatsApp',
      href: `https://wa.me/${site.whatsapp}`,
      icon: IconWA,
    },
    {
      label: 'Instagram',
      href: site.socials.instagram,
      icon: IconIG,
    },
    {
      label: 'TikTok',
      href: site.socials.tiktok,
      icon: IconTikTok,
    },
    {
      label: 'Lokasi',
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
      icon: IconMap,
    },
  ]

  return (
    <footer className="bg-coffee-900 text-coffee-100">
      <div className="container-narrow py-8 sm:py-10">
        <p className="text-center text-xs uppercase tracking-widest text-coffee-300/80">
          Hubungi Kami
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-2 py-4 rounded-2xl bg-coffee-800/60 hover:bg-coffee-700 transition-colors"
            >
              <Icon className="w-6 h-6 text-coffee-200 group-hover:text-cream transition-colors" />
              <span className="text-xs sm:text-sm font-medium">{label}</span>
            </a>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-coffee-800 text-center">
          <p className="text-xs sm:text-sm text-coffee-300/80">
            {site.address}
          </p>
          <p className="text-xs text-coffee-400/70 mt-1">
            {site.hours.weekday} · {site.hours.weekend}
          </p>
          <p className="text-[11px] text-coffee-500/60 mt-3">
            © {year} {site.name}. {site.tagline}.
          </p>
        </div>
      </div>
    </footer>
  )
}
