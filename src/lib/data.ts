import {
  Bean,
  Clock3,
  Laptop,
  MapPin,
  Sandwich,
  Sparkles,
  Star,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const MAPS_URL = "https://maps.google.com/?q=Anak+Panah+Kopi+Salatiga";
export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.351031082775!2d110.49412167511636!3d-7.314405492693569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a7911ff24856d%3A0x8e547c09624a3ed2!2sAnak%20Panah%20Kopi%20Salatiga!5e0!3m2!1sid!2sid!4v1770793999565!5m2!1sid!2sid";
export const OUTLETS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d697032.7088759363!2d110.33896495106303!3d-7.239551151029098!3m2!1i1024!2i768!4f13.1!2m1!1sAnak%20panah%20kopi!5e0!3m2!1sen!2sus!4v1770798220962!5m2!1sen!2sus";
export const WA_URL = "https://wa.me/6285191219229";
export const FULL_MENU_URL = "https://drive.google.com/file/d/1Z5t7zNniXQfg2YKshVIWeGcXQmF7PDFu/view";

export type NavItem = {
  label: string;
  href: `#${string}`;
  sectionId: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "Menu", href: "#menu", sectionId: "menu" },
  { label: "Gallery", href: "#gallery", sectionId: "gallery" },
  { label: "Location", href: "#location", sectionId: "location" },
  { label: "Reviews", href: "#reviews", sectionId: "reviews" },
];

export type HeroContent = {
  heading: string;
  headingHighlight: string;
  subtitle: string;
  badges: string[];
};

export const HERO_CONTENT: HeroContent = {
  heading: "Open 24 Hours",
  headingHighlight: "Salatiga",
  subtitle:
    "Tempat nyaman untuk WFC, nugas, diskusi, dan nongkrong santai kapan saja.",
  badges: ["Open 24 Hours", "WFC-friendly", "Central Java"],
};

export type WhyUsItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    title: "Buka 24 Jam",
    description: "Fleksibel untuk early birds maupun night owls.",
    icon: Clock3,
  },
  {
    title: "Nyaman untuk WFC",
    description: "Suasana kondusif untuk kerja, belajar, dan meeting santai.",
    icon: Laptop,
  },
  {
    title: "Kopi & Menu Variatif",
    description: "Pilihan kopi, non-kopi, dan makanan untuk berbagai selera.",
    icon: Bean,
  },
  {
    title: "Lokasi Strategis",
    description: "Mudah dijangkau di area Salatiga, Jawa Tengah.",
    icon: MapPin,
  },
];

export type MenuCategory = "coffee" | "non-coffee" | "food";

export type MenuCategoryItem = {
  value: MenuCategory;
  label: string;
  description: string;
};

export const MENU_CATEGORIES: MenuCategoryItem[] = [
  {
    value: "coffee",
    label: "Coffee",
    description: "Racikan kopi hangat dan dingin untuk teman aktivitas.",
  },
  {
    value: "non-coffee",
    label: "Non-Coffee",
    description: "Pilihan minuman non-kopi yang tetap nyaman dinikmati.",
  },
  {
    value: "food",
    label: "Food",
    description: "Menu ringan hingga mengenyangkan untuk melengkapi waktu ngopi.",
  },
];

export type MenuItem = {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  priceStartingFrom: string;
  tags: string[];
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "eskopimalingsusu",
    category: "coffee",
    name: "Es Kopi Maling Susu",
    description: "Es kopi dengan susu yang creamy rasa aren.",
    priceStartingFrom: "Rp23.000",
    tags: ["Cold", "Soft"],
  },
  {
    id: "eskopibangetmalingsusu",
    category: "coffee",
    name: "Es Kopi Banget Maling Susu",
    description: "Es kopi dengan susu yang creamy rasa aren dan extra espresso.",
    priceStartingFrom: "Rp28.000",
    tags: ["Cold", "Soft"],
  },
  {
    id: "latte",
    category: "coffee",
    name: "Cafe Latte",
    description: "Kopi susu creamy dengan rasa seimbang.",
    priceStartingFrom: "Mulai dari Rp24.000",
    tags: ["Popular", "Milky"],
  },
  {
    id: "matcha-latte",
    category: "non-coffee",
    name: "Matcha Latte",
    description: "Perpaduan matcha dan susu dengan rasa lembut.",
    priceStartingFrom: "Mulai dari Rp25.000",
    tags: ["Iced", "Creamy"],
  },
  {
    id: "choco",
    category: "non-coffee",
    name: "Chocolate",
    description: "Minuman cokelat nyaman untuk teman santai atau kerja.",
    priceStartingFrom: "Mulai dari Rp22.000",
    tags: ["Hot/Iced", "Sweet"],
  },
  {
    id: "tea-lychee",
    category: "non-coffee",
    name: "Lychee Tea",
    description: "Teh segar dengan sentuhan buah yang ringan.",
    priceStartingFrom: "Mulai dari Rp21.000",
    tags: ["Refreshing", "Iced"],
  },
  {
    id: "croffle",
    category: "food",
    name: "Croffle",
    description: "Croffle renyah dengan topping pilihan.",
    priceStartingFrom: "Mulai dari Rp24.000",
    tags: ["Snack", "Favorite"],
  },
  {
    id: "chicken-sandwich",
    category: "food",
    name: "Chicken Sandwich",
    description: "Sandwich isi ayam untuk pilihan makan praktis.",
    priceStartingFrom: "Mulai dari Rp32.000",
    tags: ["Savory", "Filling"],
  },
  {
    id: "rice-bowl",
    category: "food",
    name: "Rice Bowl",
    description: "Menu nasi dengan lauk rumahan, cocok untuk jam makan.",
    priceStartingFrom: "Mulai dari Rp35.000",
    tags: ["Main Course", "Comfort"],
  },
];

export type PromoContent = {
  badge: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
};

export const PROMO_CONTENT: PromoContent = {
  badge: "Promo Minggu Ini",
  title: "Paket Nongkrong Hemat",
  description:
    "Nikmati penawaran spesial menu minuman + snack. Detail promo dapat disesuaikan kapan saja.",
  buttonLabel: "Lihat Menu",
  buttonHref: "#menu",
};

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-1",
    src: "/images/gallery-1.svg",
    alt: "Placeholder area duduk kafe",
    caption: "Area duduk utama dengan suasana hangat.",
  },
  {
    id: "gallery-2",
    src: "/images/gallery-2.svg",
    alt: "Placeholder area kerja dengan laptop",
    caption: "Sudut WFC untuk kerja dan belajar.",
  },
  {
    id: "gallery-3",
    src: "/images/gallery-3.svg",
    alt: "Placeholder bar kopi",
    caption: "Bar kopi untuk berbagai pilihan minuman.",
  },
  {
    id: "gallery-4",
    src: "/images/gallery-4.svg",
    alt: "Placeholder menu makanan",
    caption: "Pilihan menu pendamping kopi.",
  },
  {
    id: "gallery-5",
    src: "/images/gallery-5.svg",
    alt: "Placeholder suasana malam",
    caption: "Suasana malam yang tetap nyaman.",
  },
  {
    id: "gallery-6",
    src: "/images/gallery-6.svg",
    alt: "Placeholder area komunitas",
    caption: "Cocok untuk ngobrol dan diskusi santai.",
  },
];

export type WfcPoint = {
  id: string;
  title: string;
  description: string;
};

export const WFC_POINTS: WfcPoint[] = [
  {
    id: "wfc-1",
    title: "Suasana fleksibel",
    description: "Ideal untuk kerja, belajar, atau hangout dengan ritme yang santai.",
  },
  {
    id: "wfc-2",
    title: "Pilihan menu beragam",
    description: "Ada opsi minuman dan makanan yang bisa disesuaikan dengan durasi aktivitas.",
  },
  {
    id: "wfc-3",
    title: "Jam operasional 24/7",
    description: "Lebih leluasa mengatur waktu datang tanpa terburu-buru.",
  },
];

export const LOCATION_CONTENT = {
  title: "Open 24 Hours",
  address: "Jl. Cemara II, Salatiga, Jawa Tengah",
  chips: ["24/7"],
};

export type ReviewItem = {
  id: string;
  name: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
};

// Placeholder reviews for UI demo purposes.
export const REVIEWS: ReviewItem[] = [
  {
    id: "review-1",
    name: "Rina P.",
    role: "Mahasiswa",
    rating: 5,
    comment: "Tempatnya nyaman buat nugas malam, pilihan minumannya juga banyak.",
  },
  {
    id: "review-2",
    name: "Agus W.",
    role: "Freelancer",
    rating: 5,
    comment: "Saya sering kerja dari sini. Suasananya enak buat fokus.",
  },
  {
    id: "review-3",
    name: "Nadia S.",
    role: "Karyawan",
    rating: 4,
    comment: "Pas banget buat meeting santai sambil ngopi sore.",
  },
  {
    id: "review-4",
    name: "Dimas K.",
    role: "Komunitas Lokal",
    rating: 5,
    comment: "Lokasinya gampang dijangkau dan cocok buat kumpul komunitas.",
  },
  {
    id: "review-5",
    name: "Santi M.",
    role: "Content Creator",
    rating: 4,
    comment: "Ambience-nya hangat, enak buat kerja sekaligus ngobrol.",
  },
];

export const ABOUT_CONTENT = {
  heading: "Anak Panah Kopi",
  subheading: "Coffee & Eatery — Since 2017",
  paragraphs: [
    "ANAK PANAH KOPI GROUP adalah kopi kebanggaan anak negeri dengan konsep Coffee & Eatery yang berdiri sejak 2017 di Semarang. Sebagai pionir dalam dunia kuliner, kami terus berkembang dan bertahan, berhasil membuka 14 outlet dalam 8 tahun terakhir di berbagai kota.",
    "Kami komitmen menghadirkan cita rasa berkualitas tinggi dengan standar terbaik serta membangun koneksi yang bermakna di setiap pertemuan melalui kopi, makanan, dan momen berharga. Dengan jangkauan pasar yang luas, kami menyambut semua kalangan, mulai dari pelajar, mahasiswa, keluarga, hingga profesional.",
  ],
  stats: [
    { value: "14", label: "Outlet" },
    { value: "8+", label: "Tahun" },
    { value: "2017", label: "Berdiri" },
  ],
};

export const SECTION_HEADINGS = {
  about: "Tentang Kami",
  whyUs: "Kenapa Anak Panah Kopi",
  menu: "Signature Menu",
  gallery: "Gallery",
  wfc: "WFC Mode",
  location: "Location & Hours",
  outlets: "Our Outlets",
  reviews: "Apa Kata Pengunjung",
};

export const FOOTER_CONTENT = {
  brand: "Anak Panah Kopi Salatiga",
  description:
    "Informasi singkat, menu, suasana, dan lokasi Anak Panah Kopi Salatiga untuk pengunjung.",
  address: "Jl. Cemara II, Salatiga, Jawa Tengah",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/anakpanahkopisalatiga/" },
    { label: "TikTok", href: "#" },
  ],
  quickLinks: NAV_ITEMS,
  ctaLabel: "Chat via WhatsApp",
};

export const HERO_ICON_SET = {
  wifi: Wifi,
  star: Star,
  sandwich: Sandwich,
  sparkles: Sparkles,
};

export const UI_TEXT = {
  navbar: {
    brand: "Anak Panah Kopi",
    navAriaLabel: "Navigasi utama",
    openMenuAriaLabel: "Buka menu navigasi",
    mobileMenuAriaLabel: "Menu mobile",
    mobileTitle: "Navigasi",
    mobileDescription: "Pilih bagian halaman yang ingin dilihat.",
  },
  footer: {
    quickLinksTitle: "Quick Links",
    connectTitle: "Connect",
    mapsLabel: "Maps",
    waAriaLabel: "Chat via WhatsApp",
    mapsAriaLabel: "Buka lokasi di Google Maps",
  },
  backToTop: {
    ariaLabel: "Kembali ke atas",
  },
  hero: {
    eyebrow: "Anak Panah Kopi Salatiga",
    mapsCta: "Maps",
    whatsappCta: "WhatsApp",
    viewMenuCta: "View Menu",
    mapsAria: "Buka lokasi di Google Maps",
    whatsappAria: "Hubungi via WhatsApp",
    menuAria: "Lihat menu dan scroll ke bagian menu",
    visualTag: "Anak Panah Kopi",
    visualTitle: "Tempat ngopi, kerja, dan hangout 24/7",
  },
  whyUs: {
    intro:
      "Ruang yang dirancang untuk aktivitas harian dengan nuansa hangat dan pilihan menu yang relevan.",
  },
  signatureMenu: {
    intro: "Pilihan menu Anak Panah Kopi yang sering dipesan oleh pengunjung.",
    itemAriaPrefix: "Lihat detail menu",
    fullMenuLabel: "Lihat Full Menu",
    fullMenuDescription: "Ingin lihat semua pilihan? Buka menu lengkap kami dalam format PDF.",
    fullMenuCta: "Buka Menu Lengkap",
    fullMenuCtaAria: "Buka file PDF menu lengkap Anak Panah Kopi",
  },
  promo: {
    ariaLabel: "Informasi promo",
  },
  gallery: {
    intro: "Galeri placeholder untuk memberi gambaran suasana Anak Panah Kopi.",
    dialogDescription: "Placeholder image",
    itemAriaPrefix: "Buka gambar",
  },
  wfc: {
    intro: "Area ini ideal untuk working, studying, dan hangout dengan suasana yang santai.",
    badges: ["Work", "Study", "Hangout"],
  },
  location: {
    openAllDayChip: "Open All Day",
    mapsButton: "Open in Maps",
    whatsappButton: "Chat WhatsApp",
    iframeTitle: "Peta lokasi Anak Panah Kopi Salatiga",
  },
  outlets: {
    intro: "14 outlet tersebar di berbagai kota. Temukan Anak Panah Kopi terdekat dari lokasi kamu.",
    iframeTitle: "Peta seluruh outlet Anak Panah Kopi",
    findOutletCta: "Cari Outlet Terdekat",
  },
  reviews: {
    intro: "Contoh testimoni placeholder untuk kebutuhan tampilan awal.",
    ratingSuffix: "dari 5 bintang",
  },
} as const;
