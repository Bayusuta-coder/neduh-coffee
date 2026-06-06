# ☕ Neduh Coffee — Linktree + Menu

Website statis untuk **Neduh Coffee** dengan 2 halaman:

- **`/`** → Halaman **Linktree-style** (profil + 4 link button: Menu, Lokasi, Instagram, TikTok)
- **`/menu`** → Halaman **menu lengkap** (search + sticky kategori + 22 item)

Dibuat pakai **React + Vite + Tailwind CSS**, tanpa backend. Cocok di-embed di Linktree, atau dipakai langsung sebagai landing page.

## ✨ Fitur

- 🎨 Tema **coklat & krem klasik** dengan font Playfair Display + Inter
- 🪄 **Animasi smooth**: fade-in stagger, floating coffee beans, pulse ring di foto profil
- 🖼️ **Foto profil** dengan gradient ring + verified dot
- 🔗 **4 link button interaktif**: hover effect, scale, arrow slide
- 🔍 **Search menu** di halaman menu + sticky category nav
- 📱 **Responsif** — mobile-first
- 💸 **Tanpa backend** — semua data di file `src/data/*.js`
- ⚡ Bundle size ~87 kB gzipped

## 📂 Struktur

```
src/
├── App.jsx                 # Router: / = Linktree, /menu = MenuPage
├── main.jsx
├── index.css               # Tailwind + global
├── components/
│   ├── Linktree.jsx        # Halaman utama (profile + 4 link)
│   ├── MenuHeader.jsx      # Sticky top bar (logo + nama + tagline)
│   ├── MenuPage.jsx        # Search + sticky kategori + 22 menu items
│   ├── MenuFooter.jsx      # Kontak (WA/IG/TikTok/Lokasi) + alamat
│   └── Logo.jsx
└── data/
    ├── site.js             # Nama, tagline, kontak, social, foto
    └── menu.js             # Daftar menu + harga
```

## 🛠️ Cara Edit

### Ganti foto profil
Edit field `photo` di `src/data/site.js` — bisa URL atau taruh file di `public/profile.jpg` lalu ganti jadi `'/profile.jpg'`.

### Ganti nama, tagline, alamat, link sosmed
Edit `src/data/site.js`.

### Ganti / tambah menu
Edit `src/data/menu.js`. Format:

```js
{
  name: 'Espresso',
  price: 15000,
  desc: 'Deskripsi singkat.',
  bestSeller: true,   // opsional, untuk badge "Best Seller"
}
```

### Tambah atau ubah link di halaman utama
Edit array `links` di `src/components/Linktree.jsx`.

## 🚀 Jalankan Lokal

```bash
npm install
npm run dev       # http://localhost:5173 (linktree) & /menu
npm run build     # Build production → folder dist/
npm run preview   # Tes hasil build
```

> ⚠️ Untuk preview, install `serve` static server: `npx serve dist -s` (flag `-s` penting supaya React Router SPA routing jalan).

## 🌐 Deploy (Gratis)

### Vercel (recommended)
1. Push project ke GitHub
2. Buka [vercel.com](https://vercel.com) → **New Project** → import repo
3. Klik **Deploy** — selesai. URL: `https://neduh-coffee.vercel.app`
4. `https://neduh-coffee.vercel.app/menu` adalah link menu

### Netlify
1. Push ke GitHub, lalu connect di [netlify.com](https://netlify.com)
2. Build command: `npm run build` · Publish dir: `dist`
3. Selesai.

### Pasang di Linktree
- Link utama: `https://neduh-coffee.vercel.app/`
- Atau: tambah 2 link — **"Tentang Kami"** (linktree kita) + **"Lihat Menu"** (URL `/menu`)

## 🎨 Animasi yang Dipakai

| Animasi | Lokasi |
|---|---|
| `fade-in-up` stagger | Linktree & menu items muncul satu-satu |
| `pulse-ring` | Cincin gradient di foto profil berdenyut |
| `float` / `float-slow` | Coffee bean SVG melayang di background |
| Hover scale + translate | Tombol link & menu card |
| Arrow slide | Panah di tombol link geser ke kanan saat hover |
| Smooth scroll | Anchor ke kategori di halaman menu |
