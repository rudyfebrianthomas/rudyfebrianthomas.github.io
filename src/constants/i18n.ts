import type { ProjectId, TechAbbr, TechItem } from "@/types/portfolio";

export const LOCALE_KEY = "locale";
export const LOCALE_EVENT = "portfolio-locale-change";

export const ID_TECH_TRANSLATIONS: Record<TechAbbr, Pick<TechItem, "detail">> = {
  HTML: {
    detail: "Markup semantik aksesibel (WCAG/ARIA) dan struktur dokumen yang rapi.",
  },
  CSS: {
    detail: "Tata letak Flexbox & Grid modern, CSS custom properties, dan desain responsif.",
  },
  JS: {
    detail: "ES6+ modern, pola asinkron, API browser, dan arsitektur DOM.",
  },
  TS: {
    detail: "Pengetikan statis ketat, interface & generics, serta kode produksi yang terawat.",
  },
  RE: {
    detail: "Arsitektur komponen modular, custom hooks, dan alur UI ketersediaan tinggi.",
  },
  NX: {
    detail: "App Router, Server & Client Components, static export (SSG), dan SSR.",
  },
  RN: {
    detail: "Aplikasi mobile lintas platform dengan Expo Router dan navigasi native.",
  },
  VU: {
    detail: "Portal konfigurasi internal enterprise, formulir reaktif, dan dashboard admin.",
  },
  TW: {
    detail: "Styling utility-first, token tema gelap/terang, dan sistem komponen reusable.",
  },
  RX: {
    detail: "State global Redux Toolkit, async thunks, dan alur transaksi multi-langkah.",
  },
  ND: {
    detail: "Runtime JavaScript sisi server, perkakas CLI, dan integrasi API fullstack.",
  },
  EX: {
    detail: "Routing RESTful API, middleware, dan penanganan unggahan berkas.",
  },
  DZ: {
    detail: "Skema SQL type-safe, migrasi, dan kueri terindeks untuk SQLite/PostgreSQL.",
  },
  SL: {
    detail: "Penyimpanan SQL ringan dengan kueri terindeks melalui libSQL.",
  },
  PG: {
    detail: "Perancangan skema relasional, kebijakan RLS, RPC, dan aplikasi berbasis Supabase.",
  },
  MY: {
    detail: "Pemodelan basis data relasional, normalisasi tabel, dan perancangan kueri SQL.",
  },
  MG: {
    detail: "Koleksi dokumen NoSQL, skema fleksibel, dan persistensi API.",
  },
  FB: {
    detail: "Autentikasi, Firestore, hosting, dan perkakas aplikasi cloud.",
  },
  GT: {
    detail: "Alur feature-branch, riwayat commit rapi, rebasing, dan manajemen versi.",
  },
  GH: {
    detail: "Pull request, workflow CI/CD GitHub Actions, dan deployment GitHub Pages.",
  },
  VS: {
    detail: "Lingkungan editor utama dengan diagnostik TypeScript, linting, dan debugging.",
  },
  ZD: {
    detail: "Editor kode berakselerasi GPU untuk pengembangan TypeScript dan bantuan AI yang cepat.",
  },
  AGV: {
    detail: "Lingkungan pengembangan agentik Google Antigravity untuk merancang, membangun, dan memverifikasi aplikasi.",
  },
};

export const ID_PROJECT_DESCRIPTIONS: Record<ProjectId, string> = {
  "octo-web":
    "Portal internet banking ritel enterprise bagi nasabah CIMB Niaga di seluruh Indonesia. Mengembangkan dan memelihara modul frontend ketersediaan tinggi dengan React.js, TypeScript, dan Redux Toolkit—mencakup ringkasan rekening, transfer dana, pembayaran tagihan, investasi, dan verifikasi transaksi multi-faktor.",
  portfolio:
    "Portofolio pribadi dan resume interaktif yang menampilkan pengalaman frontend, pendidikan, keahlian, dan proyek. Dilengkapi tata letak Bento monokrom, tampilan teknologi terkelompok, modal detail proyek, pergantian bahasa EN/ID, tema gelap dan terang, gulir halus Lenis, unduhan CV, serta formulir kontak.",
  "education-aid":
    "Sistem pengajuan bantuan pendidikan full-stack dengan penilaian kelayakan otomatis, deteksi anomali dokumen SKTM, serta alur survei rumah dan keputusan akhir. Menggantikan penyaringan spreadsheet manual dengan validasi Zod, skor pra-survei 0–100, dan filter sisi server untuk 1.050 data siswa.",
  "tech-career-buddy":
    "Chatbot konsultan karir IT multimodal berbasis Google Gemini. Membantu pengguna merancang peta jalan karir IT, pemrograman, wawancara teknis, portofolio, dan CV, serta mendukung unggahan gambar, PDF, dan audio hingga 20 MB dengan format balasan Markdown.",
  "illustrator-portfolio":
    "Portofolio dan blog dwibahasa EN/ID untuk ilustrator dan animator 2D Febrian Thomas. Didukung Supabase untuk artikel, proyek, autentikasi, dan penyimpanan langsung tanpa build ulang, dilengkapi pencarian tag, editor Tiptap, optimasi WebP/GIF, tema, dan audio.",
  "commission-kanban":
    "Pelacak antrean komisi publik 6 tahap dan ruang kerja manajemen Kanban pemilik untuk febrianthomas. Dilengkapi peralihan papan aktif dan selesai, modal kartu deep-link, pengelolaan backlog massal, optimasi gambar WebP/GIF, persistensi Supabase, antarmuka EN/ID, dan kontrol audio.",
  "rft-compress":
    "Kompresor gambar dan audio sisi klien yang berjalan lokal di memori browser dengan WebAssembly tanpa unggahan ke server. Mengonversi gambar raster ke WebP, mengoptimalkan GIF animasi, mengompresi audio ke MP3 beserta pratinjau putar, dan mengekspor batch sebagai ZIP.",
};
