// Konfigurasi utama website — edit bagian ini untuk menyesuaikan dengan coffee shop-mu.

export const site = {
  name: 'Neduh Coffee',
  // Pilih salah satu tagline (atau bikin sendiri), contoh lain:
  // - "Your Daily Coffee Escape"
  // - "Where Every Sip Tells a Story"
  // - "Ngopi, Ngobrol, Nikmati Hidup"
  tagline: 'Neduh, Ngobrol, Nikmati',
  subtagline:
    'Tempat paling pas buat ngelarin hari — kopi nikmat, suasana hangat, dan cerita yang nggak ada habisnya.',

  // Kontak & lokasi — data asli Neduh Coffee, Denpasar
  address: 'Gg. Sardula, Kesiman, East Denpasar, Denpasar City, Bali 80235',
  // Logo profil (lingkaran). File ada di public/Neduh logo.jpeg
  photo: '/Neduh logo.jpeg',
  locationLabel: 'Denpasar, Bali',
  hours: {
    weekday: 'Senin – Jumat · 08.00 – 22.00',
    weekend: 'Sabtu – Minggu · 09.00 – 23.00',
  },
  phone: '+62 812-3456-7890',
  whatsapp: '6281234567890', // untuk wa.me link, format 62 + nomor tanpa +
  email: 'hello@neduhcoffee.id',

  socials: {
    instagram: 'https://www.instagram.com/neduhcoffee.id?igsh=MTZmc2Jqa3FveHNyeA%3D%3D&utm_source=qr',
    tiktok: 'https://www.tiktok.com/@neduh.coffee?_r=1&_t=zs-96mrgf6veg5',
    facebook: 'https://facebook.com/neduhcoffee',
  },

  // Google Maps — link untuk tombol "Lokasi" (langsung buka aplikasi/website Maps)
  mapsUrl:
    'https://www.google.com/maps?q=Neduh+Coffee,+Gg.+Sardula,+Kesiman,+East+Denpasar,+Denpasar+City,+Bali+80235',

  about: {
    title: 'Cerita di Balik Cangkir',
    paragraphs: [
      'Neduh Coffee lahir dari obrolan ringan sore-sore — tempat di mana setiap orang boleh datang, duduk santai, dan jadi diri sendiri.',
      'Dari biji yang kami pilih sendiri hingga tangan barista yang meracik dengan telaten, setiap cangkir kami buat biar momen ngopimu terasa lebih berarti.',
    ],
    signature: '— Tim Neduh Coffee',
  },
}
