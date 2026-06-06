// Daftar menu Neduh Coffee.
// Format harga:
//   - Single price:    { name, price: 19000, ... }
//   - Dual price:      { name, prices: { ice: 24000, hot: 22000 }, ... }
//   - Set `null` untuk variant yang tidak tersedia.
//
// `bestSeller: true` menampilkan badge "Best".

export const menuCategories = [
  {
    id: 'signature',
    name: 'Signature',
    tagline: 'Minuman andalan Neduh Coffee',
    items: [
      {
        name: 'Nukad I',
        price: 30000,
        desc: 'Espresso + sauce caramel + milk.',
        bestSeller: true,
      },
      {
        name: 'Nukad II',
        price: 28000,
        desc: 'Double shot espresso + syrup blackcurrant.',
        bestSeller: true,
      },
    ],
  },
  {
    id: 'coffee',
    name: 'Coffee',
    tagline: 'Espresso based, ice atau hot',
    items: [
      {
        name: 'Espresso',
        prices: { hot: 19000 },
        desc: 'Single shot pekat untuk pencinta kopi sejati.',
      },
      {
        name: 'Americano',
        prices: { ice: 24000, hot: 22000 },
        desc: 'Espresso disiram air, ringan & clean.',
      },
      {
        name: 'Cappuccino',
        prices: { ice: 26000, hot: 24000 },
        desc: 'Espresso, susu steamed, dan foam lembut.',
        bestSeller: true,
      },
      {
        name: 'Caffe Latte',
        prices: { ice: 26000, hot: 24000 },
        desc: 'Espresso dengan susu creamy.',
        bestSeller: true,
      },
      {
        name: 'Spanish Latte',
        prices: { ice: 26000 },
        desc: 'Espresso + susu kental manis, manis legit.',
      },
      {
        name: "Bana'a Latte",
        prices: { ice: 27000 },
        desc: 'Latte dengan aroma pisang khas.',
      },
      {
        name: 'Aren Latte',
        prices: { ice: 27000 },
        desc: 'Latte dengan manisnya gula aren asli.',
      },
      {
        name: 'Vanilla Latte',
        prices: { ice: 27000, hot: 26000 },
        desc: 'Latte dengan sirup vanilla.',
      },
      {
        name: 'Caramel Latte',
        prices: { ice: 27000, hot: 26000 },
        desc: 'Latte dengan saus karamel.',
      },
      {
        name: 'Hazelnut Latte',
        prices: { ice: 27000, hot: 26000 },
        desc: 'Latte dengan sirup hazelnut.',
      },
    ],
  },
  {
    id: 'non-coffee',
    name: 'Non-Coffee',
    tagline: 'Selain kopi, tetap seru',
    items: [
      {
        name: 'Matcha',
        prices: { ice: 27000, hot: 26000 },
        desc: 'Matcha premium dengan susu.',
        bestSeller: true,
      },
      {
        name: 'Chocolate',
        prices: { ice: 27000, hot: 26000 },
        desc: 'Coklat steamed dengan susu creamy.',
      },
      {
        name: 'Taro',
        prices: { ice: 27000, hot: 26000 },
        desc: 'Talas ungu lembut & manis.',
      },
      {
        name: 'Tea',
        prices: { ice: 10000, hot: 7000 },
        desc: 'Teh tubruk/celup, pilihan klasik.',
      },
      {
        name: 'Lychee Tea',
        prices: { ice: 19000 },
        desc: 'Teh dengan leci segar.',
      },
      {
        name: 'Strawberry Orange Sunrise',
        prices: { ice: 25000 },
        desc: 'Stroberi + jeruk, segar membangkitkan.',
      },
      {
        name: 'Teleng Sunrise',
        prices: { ice: 23000 },
        desc: 'Sunrise mocktail khas Bali, unik & segar.',
      },
      {
        name: 'Mineral Water',
        prices: { ice: 7000 },
        desc: 'Air mineral dingin.',
      },
      {
        name: 'Beer',
        prices: { ice: 32000 },
        desc: 'Bir dingin, pas buat santai malam.',
      },
    ],
  },
  {
    id: 'milk',
    name: 'Milk Series',
    tagline: 'Susu creamy, tanpa kopi',
    items: [
      {
        name: 'Vanilla Milk',
        price: 20000,
        desc: 'Susu segar dengan sirup vanilla.',
      },
      {
        name: 'Caramel Milk',
        price: 20000,
        desc: 'Susu segar dengan saus karamel.',
      },
      {
        name: 'Hazelnut Milk',
        price: 20000,
        desc: 'Susu segar dengan sirup hazelnut.',
      },
    ],
  },
  {
    id: 'rice-bowl',
    name: 'Rice Bowl',
    tagline: 'Nasi bowl mengenyangkan',
    items: [
      {
        name: 'Sweet Sour Chick',
        price: 29000,
        desc: 'Ayam asam manis khas Asia.',
      },
      {
        name: 'Tokyo Chicken Bowl',
        price: 29000,
        desc: 'Chicken bowl dengan saus Tokyo.',
      },
      {
        name: 'Bali Fire Chicken',
        price: 29000,
        desc: 'Ayam pedas khas Bali.',
      },
    ],
  },
  {
    id: 'snack',
    name: 'Snack',
    tagline: 'Teman ngobrol paling pas',
    items: [
      {
        name: 'French Fries',
        price: 16000,
        desc: 'Kentang goreng renyah dengan saus.',
      },
      {
        name: 'Onion Ring',
        price: 16000,
        desc: 'Bawang bombay goreng tepung.',
      },
      {
        name: 'Chicken and Chip',
        price: 23000,
        desc: 'Ayam goreng krispi + kentang.',
      },
      {
        name: 'Mie Goreng Spesial',
        price: 19000,
        desc: 'Mie goreng bumbu spesial ala Neduh.',
        bestSeller: true,
      },
    ],
  },
  {
    id: 'pastry',
    name: 'Pastry',
    tagline: 'Panggang fresh setiap hari',
    items: [
      {
        name: 'Croissant Almond',
        price: 27000,
        desc: 'Croissant butter dengan topping almond.',
      },
      {
        name: 'Croissant Chocolate',
        price: 26000,
        desc: 'Croissant isi coklat melting.',
      },
    ],
  },
]

// Format harga ke Rupiah
export const formatPrice = (price) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price)
