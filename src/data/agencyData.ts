// ==========================================================================
// ADAM DEV STUDIO — CENTRAL DATA ARCHITECTURE
// ==========================================================================

export const WHATSAPP_NUMBER = '6281282591369';
export const WHATSAPP_DISPLAY = '+62 812-8259-1369';
export const STUDIO_EMAIL = 'hello@adamdev.id';
export const STUDIO_DOMAIN = 'adamdev.id';

export interface ConsultationPrefill {
  source?: string;
  packageName?: string;
  estimatedTotal?: string;
  notes?: string;
}

export interface HeroScenario {
  id: 'fnb' | 'clinic' | 'b2b';
  label: string;
  code: string;
  domain: string;
  headline: string;
  subtext: string;
  lighthouse: number;
  lcp: string;
  conversionDelta: string;
  uptime: string;
  primaryActionLabel: string;
  telemetryFeed: { label: string; value: string }[];
  wireframeType: 'fnb' | 'clinic' | 'b2b';
}

export const HERO_SCENARIOS: HeroScenario[] = [
  {
    id: 'fnb',
    label: 'F&B & Retail',
    code: 'NODE-01 // COMMERCE',
    domain: 'order.kopinusa.id',
    headline: 'Katalog Menu & Checkout QRIS 1-Klik',
    subtext: 'Pesanan masuk otomatis ke WhatsApp kasir & kitchen display tanpa komisi marketplace 20%.',
    lighthouse: 99,
    lcp: '0.68s',
    conversionDelta: '+214%',
    uptime: '99.98%',
    primaryActionLabel: 'Simulasi Checkout QRIS',
    telemetryFeed: [
      { label: 'Order / Jam', value: '48 trx' },
      { label: 'Avg Checkout', value: '14 dtk' },
      { label: 'Hemat Komisi', value: 'Rp 6.4jt/bln' },
    ],
    wireframeType: 'fnb',
  },
  {
    id: 'clinic',
    label: 'Klinik & Jasa',
    code: 'NODE-02 // BOOKING',
    domain: 'reservasi.kliniksenyum.id',
    headline: 'Booking Jadwal Real-Time & DP Otomatis',
    subtext: 'Pasien pilih dokter, jam kosong, dan konfirmasi via WhatsApp Reminder otomatis H-1.',
    lighthouse: 100,
    lcp: '0.54s',
    conversionDelta: '+168%',
    uptime: '99.99%',
    primaryActionLabel: 'Simulasi Kunci Slot Jadwal',
    telemetryFeed: [
      { label: 'No-Show Turun', value: '-64%' },
      { label: 'Booking Malam', value: '41%' },
      { label: 'Waktu Konfirmasi', value: 'Instan' },
    ],
    wireframeType: 'clinic',
  },
  {
    id: 'b2b',
    label: 'B2B & Korporat',
    code: 'NODE-03 // ENTERPRISE',
    domain: 'portal.rantailog.co.id',
    headline: 'Company Profile + Kalkulator RFQ B2B',
    subtext: 'Prospek korporat hitung estimasi volume & unduh company profile PDF secara terukur.',
    lighthouse: 98,
    lcp: '0.72s',
    conversionDelta: '+145%',
    uptime: '99.99%',
    primaryActionLabel: 'Simulasi Request Quotation',
    telemetryFeed: [
      { label: 'Leads Qualified', value: '3.2x' },
      { label: 'Bounce Rate', value: '18.4%' },
      { label: 'SEO Rank #1', value: '12 Kata Kunci' },
    ],
    wireframeType: 'b2b',
  },
];

export const TECH_STACK_MARQUEE = [
  'NEXT.JS 15 APP ROUTER',
  'REACT 19 CONCURRENT',
  'TYPESCRIPT STRICT',
  'TAILWIND ARCHITECTURE',
  'EDGE CDN < 50MS',
  'WHATSAPP CLOUD API',
  'MIDTRANS / XENDIT QRIS',
  'SCHEMA.ORG SEO',
  'LIGHTHOUSE 98+ SLA',
];

export type PortfolioCategory = 'All' | 'E-Commerce' | 'Booking System' | 'Company Profile' | 'Web App';

export interface PortfolioItem {
  id: string;
  code: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, 'All'>;
  year: string;
  summary: string;
  impactMetric: string;
  impactLabel: string;
  lighthouse: number;
  loadTime: string;
  stack: string[];
  beforeState: string;
  afterState: string;
  architectureNotes: string[];
  deliverables: string[];
  wireframeVariant: 'commerce' | 'booking' | 'estimator' | 'b2b';
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'kopi-nusa',
    code: 'PRJ-01',
    title: 'Kopi Nusa Direct Order & Loyalty',
    client: 'Kopi Nusa Roastery (12 Outlet)',
    category: 'E-Commerce',
    year: '2025',
    summary:
      'Migrasi sistem pemesanan dari chat manual & aplikasi pihak ketiga ke web storefront berkecepatan tinggi dengan checkout QRIS instan.',
    impactMetric: '+214%',
    impactLabel: 'Direct Order dalam 60 Hari',
    lighthouse: 99,
    loadTime: '0.7s',
    stack: ['Next.js', 'TypeScript', 'Midtrans QRIS', 'WA Webhook'],
    beforeState: 'Admin kewalahan balas 200+ chat/hari; margin terpotong komisi aplikasi 20%.',
    afterState: 'Pelanggan checkout mandiri 14 detik, nota & resi terkirim otomatis via WhatsApp.',
    architectureNotes: [
      'Edge-cached katalog menu dengan pembaruan stok real-time per cabang.',
      'Integrasi webhook pembayaran QRIS langsung ke sistem cetak struk kasir.',
      'Tracking konversi Meta Pixel & Google Analytics 4 server-side.',
    ],
    deliverables: ['UI/UX Design System', 'Web Storefront', 'QRIS Payment', 'WA Bot Notifikasi'],
    wireframeVariant: 'commerce',
  },
  {
    id: 'klinik-senyum',
    code: 'PRJ-02',
    title: 'Klinik Senyum Dental Booking Engine',
    client: 'Klinik Senyum Nusantara',
    category: 'Booking System',
    year: '2025',
    summary:
      'Portal reservasi jadwal dokter interaktif dengan pengunci slot DP dan pengingat otomatis WhatsApp untuk menekan angka batal hadir.',
    impactMetric: '-64%',
    impactLabel: 'Penurunan Pasien No-Show',
    lighthouse: 100,
    loadTime: '0.5s',
    stack: ['React', 'Tailwind CSS', 'Calendar Sync', 'WA Reminder'],
    beforeState: 'Jadwal bentrok di spreadsheet; 30% pasien lupa datang setelah booking via DM.',
    afterState: 'Kalender slot tersinkron otomatis dengan pengingat WA H-24 dan H-2 jam.',
    architectureNotes: [
      'Optimistic slot locking mencegah double-booking di jam sibuk.',
      'Form pra-kunjungan mobile-first selesai diisi pasien dalam 45 detik.',
      'SEO lokal terstruktur menaikkan kunjungan organik Google Maps 3.1x.',
    ],
    deliverables: ['Patient Portal', 'Doctor Schedule Matrix', 'Auto WA Reminder', 'Local SEO'],
    wireframeVariant: 'booking',
  },
  {
    id: 'kala-interior',
    code: 'PRJ-03',
    title: 'Kala Studio Interactive RAB Estimator',
    client: 'Kala Arsitektur & Interior',
    category: 'Web App',
    year: '2024',
    summary:
      'Website portofolio arsitektur dilengkapi kalkulator estimasi biaya renovasi per meter persegi untuk menyaring prospek serius.',
    impactMetric: '3.4x',
    impactLabel: 'Leads Berkualitas Masuk',
    lighthouse: 98,
    loadTime: '0.8s',
    stack: ['Next.js', 'TypeScript', 'PDF Generator', 'CRM Hook'],
    beforeState: 'Banyak prospek bertanya harga tanpa tahu kisaran budget, menyita waktu tim survei.',
    afterState: 'Klien dapat melihat simulasi biaya transparan sebelum menjadwalkan survei lokasi.',
    architectureNotes: [
      'Engine kalkulator modular berdasarkan luas ruangan & grade material.',
      'Ekspor ringkasan estimasi rapi langsung ke brief WhatsApp tim arsitek.',
      'Galeri proyek teroptimasi WebP/AVIF tanpa lag di jaringan 4G.',
    ],
    deliverables: ['Editorial Showcase', 'Interactive RAB Tool', 'Lead Qualifier', 'Analytics'],
    wireframeVariant: 'estimator',
  },
  {
    id: 'rantailog-b2b',
    code: 'PRJ-04',
    title: 'RantaiLog Cold-Chain B2B Portal',
    client: 'PT RantaiLog Distribusi',
    category: 'Company Profile',
    year: '2024',
    summary:
      'Platform korporat & Request for Quotation (RFQ) untuk perusahaan logistik pendingin dengan pelacakan rute dan profil armada.',
    impactMetric: '+148%',
    impactLabel: 'Permintaan Kontrak B2B',
    lighthouse: 99,
    loadTime: '0.6s',
    stack: ['React', 'TypeScript', 'SEO Schema', 'RFQ Pipeline'],
    beforeState: 'Website lama lambat (5.2s), tidak mobile-friendly, dan sulit meyakinkan klien korporat.',
    afterState: 'Tampilan enterprise presisi dengan skor Lighthouse 99 dan alur RFQ 3 langkah.',
    architectureNotes: [
      'Struktur informasi B2B dengan tabel spesifikasi armada & sertifikasi ISO.',
      'Formulir RFQ multi-parameter yang terhubung ke email & WhatsApp sales.',
      'Audit aksesibilitas kontras tinggi WCAG AA untuk seluruh halaman.',
    ],
    deliverables: ['Corporate Identity Web', 'Fleet Spec Matrix', 'RFQ System', 'Technical SEO'],
    wireframeVariant: 'b2b',
  },
];

export interface BasePlanOption {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  days: number;
  description: string;
}

export const ESTIMATOR_BASE_PLANS: BasePlanOption[] = [
  {
    id: 'launchpad',
    name: 'Landing Page Konversi',
    subtitle: '1 Halaman High-Impact',
    price: 3500000,
    days: 7,
    description: 'Ideal untuk validasi produk, kampanye iklan Meta/Google, dan profil jasa profesional.',
  },
  {
    id: 'growth',
    name: 'Company Profile & Katalog',
    subtitle: '5–8 Halaman Terstruktur',
    price: 6800000,
    days: 14,
    description: 'Website bisnis lengkap dengan CMS mandiri, halaman layanan, portofolio, & SEO teknis.',
  },
  {
    id: 'commerce',
    name: 'Web App / E-Commerce Pro',
    subtitle: 'Custom System & Dashboard',
    price: 12500000,
    days: 24,
    description: 'Sistem order/booking end-to-end dengan database, autentikasi, dan panel manajemen.',
  },
];

export interface EstimatorAddon {
  id: string;
  name: string;
  category: string;
  price: number;
  days: number;
  description: string;
}

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  {
    id: 'qris',
    name: 'Payment Gateway (QRIS & VA)',
    category: 'PAYMENT',
    price: 1800000,
    days: 3,
    description: 'Integrasi Midtrans/Xendit otomatis terverifikasi tanpa cek mutasi manual.',
  },
  {
    id: 'wa-auto',
    name: 'Notifikasi WhatsApp Otomatis',
    category: 'AUTOMATION',
    price: 1400000,
    days: 2,
    description: 'Kirim status order, booking reminder, atau ringkasan brief langsung ke WA.',
  },
  {
    id: 'seo-copy',
    name: 'Copywriting Konversi & SEO',
    category: 'GROWTH',
    price: 1500000,
    days: 3,
    description: 'Penulisan naskah persuasif berbasis riset kata kunci bisnis Anda.',
  },
  {
    id: 'analytics',
    name: 'GA4 + Meta Pixel Server-Side',
    category: 'TELEMETRY',
    price: 950000,
    days: 1,
    description: 'Pelacakan klik tombol WA, checkout, dan funnel iklan secara akurat.',
  },
  {
    id: 'multi-lang',
    name: 'Dukungan Dual Bahasa (ID / EN)',
    category: 'GLOBAL',
    price: 1600000,
    days: 3,
    description: 'Struktur i18n rapi untuk menjangkau klien korporat dan pasar internasional.',
  },
  {
    id: 'booking-engine',
    name: 'Sistem Kalender & Slot Booking',
    category: 'SYSTEM',
    price: 2200000,
    days: 4,
    description: 'Manajemen jadwal real-time anti bentrok untuk klinik, konsultan, atau studio.',
  },
];

export interface EstimatorPreset {
  id: string;
  name: string;
  tag: string;
  baseId: string;
  addonIds: string[];
  express: boolean;
}

export const ESTIMATOR_PRESETS: EstimatorPreset[] = [
  {
    id: 'preset-starter',
    name: 'UMKM Starter Cepat',
    tag: 'PALING HEMAT',
    baseId: 'launchpad',
    addonIds: ['seo-copy', 'analytics'],
    express: false,
  },
  {
    id: 'preset-growth',
    name: 'Growth Commerce QRIS',
    tag: 'REKOMENDASI',
    baseId: 'growth',
    addonIds: ['qris', 'wa-auto', 'analytics'],
    express: false,
  },
  {
    id: 'preset-enterprise',
    name: 'Express Booking & System',
    tag: 'FULL-STACK',
    baseId: 'commerce',
    addonIds: ['qris', 'wa-auto', 'booking-engine', 'analytics'],
    express: true,
  },
];

export interface PricingTier {
  id: string;
  code: string;
  name: string;
  tagline: string;
  setupPrice: number;
  careAddonPrice: number;
  timeline: string;
  recommended?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'launchpad',
    code: 'TIER-01',
    name: 'UMKM Launchpad',
    tagline: 'Untuk brand baru yang butuh tampil kredibel & siap terima order cepat.',
    setupPrice: 3500000,
    careAddonPrice: 1200000,
    timeline: '7 Hari Kerja',
    ctaLabel: 'Pilih UMKM Launchpad',
    features: [
      'Desain UI/UX Custom 2-Warna + Dark Mode',
      'Landing Page High-Conversion (Mobile First)',
      'Integrasi Tombol Order WhatsApp Terstruktur',
      'Optimasi Kecepatan Lighthouse 95+',
      'Gratis Domain .com/.id & SSL Tahun Pertama',
      'Garansi Bug & Perbaikan 30 Hari',
    ],
  },
  {
    id: 'growth-pro',
    code: 'TIER-02',
    name: 'Business Growth Pro',
    tagline: 'Standar terbaik untuk UMKM berkembang yang mengejar SEO & konversi maksimal.',
    setupPrice: 6800000,
    careAddonPrice: 1800000,
    timeline: '14 Hari Kerja',
    recommended: true,
    ctaLabel: 'Ambil Growth Pro',
    features: [
      'Semua fitur UMKM Launchpad + 5–8 Halaman',
      'Panel CMS Edit Konten & Katalog Mandiri',
      'Technical SEO Schema + Google Search Console',
      'Setup Google Analytics 4 & Meta Pixel Event',
      'Copywriting Struktur Penawaran Konversi Tinggi',
      'Video Panduan Tim & Garansi 90 Hari',
    ],
  },
  {
    id: 'custom-system',
    code: 'TIER-03',
    name: 'Custom Commerce & Web App',
    tagline: 'Arsitektur sistem penuh untuk transaksi QRIS, booking slot, dan automasi.',
    setupPrice: 12500000,
    careAddonPrice: 2800000,
    timeline: '21–28 Hari Kerja',
    ctaLabel: 'Diskusi Sistem Custom',
    features: [
      'Arsitektur Full-Stack React/Next.js + Database',
      'Integrasi Payment Gateway (QRIS, VA, E-Wallet)',
      'Sistem Booking Slot / Order Dashboard Admin',
      'Notifikasi WhatsApp API Otomatis Real-Time',
      'Audit Keamanan & Load Testing Kecepatan',
      'Dedicated Tech Lead & Prioritas SLA 6 Bulan',
    ],
  },
];

export interface SpecMatrixRow {
  feature: string;
  launchpad: string | boolean;
  growth: string | boolean;
  custom: string | boolean;
}

export const PRICING_SPEC_MATRIX: SpecMatrixRow[] = [
  { feature: 'Jumlah Halaman & Modul', launchpad: '1 Landing Page', growth: '5–8 Halaman', custom: 'Unlimited + Dashboard' },
  { feature: 'Sistem Desain 2-Warna + Dark Mode', launchpad: true, growth: true, custom: true },
  { feature: 'Target Skor Google Lighthouse', launchpad: '95+', growth: '98+', custom: '98+ SLA' },
  { feature: 'Panel CMS Update Konten Mandiri', launchpad: false, growth: true, custom: true },
  { feature: 'Technical SEO & Schema Markup', launchpad: 'Dasar', growth: 'Lengkap', custom: 'Enterprise' },
  { feature: 'Integrasi Payment QRIS / Booking', launchpad: false, growth: 'Add-on', custom: true },
  { feature: 'Revisi Desain Terpandu', launchpad: '2 Putaran', growth: '4 Putaran', custom: 'Sprint Mingguan' },
  { feature: 'Hak Kepemilikan Source Code 100%', launchpad: true, growth: true, custom: true },
];

export interface ProcessStep {
  step: string;
  phase: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    phase: 'DISCOVERY',
    title: 'Audit Bisnis & Blueprint Strategi',
    duration: 'Hari 1–2',
    description:
      'Kami membedah target pasar, margin produk, serta alur closing bisnis Anda agar struktur halaman dirancang khusus untuk menghasilkan transaksi—bukan sekadar brosur online.',
    deliverables: ['Sitemap & Funnel Flow', 'Riset Keyword Lokal', 'Brief Copywriting'],
  },
  {
    step: '02',
    phase: 'ARCHITECTURE',
    title: 'UI/UX Prototyping & Design System',
    duration: 'Hari 3–5',
    description:
      'Merancang antarmuka presisi dengan kontras tajam, hierarki tipografi modern, serta preview interaktif di mobile dan desktop sebelum masuk ke tahap kode.',
    deliverables: ['Interactive Prototype', '2-Color Token System', 'Dark/Light Calibration'],
  },
  {
    step: '03',
    phase: 'ENGINEERING',
    title: '60FPS Frontend & Integrasi Sistem',
    duration: 'Hari 6–12',
    description:
      'Implementasi bersih menggunakan React/Next.js + TypeScript, optimasi aset WebP, integrasi WhatsApp/QRIS, serta pengujian Lighthouse & responsivitas lintas perangkat.',
    deliverables: ['Staging Preview Link', 'Payment / WA Integration', 'Audit Speed 95+'],
  },
  {
    step: '04',
    phase: 'DEPLOYMENT',
    title: 'Peluncuran Edge & Serah Terima Penuh',
    duration: 'Hari 13–14',
    description:
      'Deploy ke infrastruktur CDN berkecepatan tinggi, menghubungkan domain resmi, verifikasi Google Search Console, dan sesi onboarding tim Anda hingga siap jalan.',
    deliverables: ['100% Source Code', 'Akses Domain & Hosting', 'Garansi SLA Aktif'],
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  impact: string;
  avatarInitials: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-1',
    quote:
      'Sebelumnya pelanggan sering batal beli karena admin lambat balas chat. Setelah web order QRIS dari Adam Dev jalan, omzet direct order naik 2x lipat tanpa potongan komisi aplikasi.',
    author: 'Raka Pratama',
    role: 'Founder',
    company: 'Kopi Nusa Roastery',
    impact: '+214% Direct Order',
    avatarInitials: 'RP',
  },
  {
    id: 'testi-2',
    quote:
      'Sistem booking jadwal dan pengingat WhatsApp otomatisnya menyelamatkan tim front-desk kami. Pasien yang tidak datang turun drastis dan tampilan web bikin klinik jauh lebih dipercaya.',
    author: 'drg. Nadia Kusuma',
    role: 'Medical Director',
    company: 'Klinik Senyum Nusantara',
    impact: '-64% No-Show Rate',
    avatarInitials: 'NK',
  },
  {
    id: 'testi-3',
    quote:
      'Fitur kalkulator estimasi biaya di website kami memfilter calon klien dengan sangat rapi. Sekarang hampir semua yang masuk ke WhatsApp sudah cocok dengan kisaran budget kami.',
    author: 'Dimas Wijaya',
    role: 'Principal Architect',
    company: 'Kala Studio Interior',
    impact: '3.4x Qualified Leads',
    avatarInitials: 'DW',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah saya mendapatkan hak milik penuh atas source code dan domain?',
    answer:
      'Ya, 100%. Domain, akun hosting/cloud, dan seluruh source code terdaftar atas nama bisnis Anda. Tidak ada sistem sewa mengikat yang menyandera website Anda.',
  },
  {
    id: 'faq-2',
    question: 'Bagaimana skema pembayaran proyeknya?',
    answer:
      'Pembayaran dilakukan dalam 2 tahap aman: DP 50% di awal setelah kesepakatan blueprint, dan pelunasan 50% setelah website selesai diuji di link staging dan siap tayang ke domain utama.',
  },
  {
    id: 'faq-3',
    question: 'Apakah website mudah di-update sendiri oleh tim non-teknis?',
    answer:
      'Untuk paket Growth Pro dan Custom System, kami sediakan panel CMS intuitif untuk ubah harga, foto produk, artikel, atau promo dalam hitungan detik—lengkap dengan video panduan.',
  },
  {
    id: 'faq-4',
    question: 'Berapa biaya perpanjangan tahunan setelah tahun pertama?',
    answer:
      'Tahun pertama sudah gratis domain & setup infrastruktur. Tahun berikutnya hanya biaya perpanjangan domain standar (~Rp 200rb–350rb/tahun) serta cloud hosting sesuai trafik Anda (banyak klien UMKM menggunakan paket Edge gratis/hemat).',
  },
  {
    id: 'faq-5',
    question: 'Bagaimana jika bisnis saya belum punya foto produk atau teks penawaran?',
    answer:
      'Tim kami membantu menyusun struktur copywriting penawaran dan kurasi visual profesional. Anda cukup mengisi brief singkat atau mengobrol via WhatsApp dengan tim kami.',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
