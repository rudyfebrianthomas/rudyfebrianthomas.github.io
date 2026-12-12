"use client";

import { useSyncExternalStore } from "react";
import {
  education,
  experience,
  navLinks,
  personalProjects,
  professionalProjects,
  profile,
  techFilters,
  techItems,
  type EducationItem,
  type ExperienceItem,
  type NavLink,
  type ProjectItem,
  type TechFilter,
  type TechItem,
} from "./data";

export type Locale = "en" | "id";

const LOCALE_KEY = "locale";
const LOCALE_EVENT = "portfolio-locale-change";

function subscribeLocale(callback: () => void) {
  window.addEventListener(LOCALE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LOCALE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    return localStorage.getItem(LOCALE_KEY) === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

function getServerLocaleSnapshot(): Locale {
  return "en";
}

function subscribeHydrated() {
  return () => {};
}

export function setStoredLocale(next: Locale) {
  try {
    localStorage.setItem(LOCALE_KEY, next);
  } catch {
    // Ignore storage errors in restricted environments.
  }
  document.documentElement.lang = next;
  window.dispatchEvent(new Event(LOCALE_EVENT));
}

/**
 * Syncs with localStorage after hydration while rendering `"en"` on the initial
 * pass so static-export HTML never causes a hydration mismatch.
 */
export function useLocale(): readonly [Locale, (next: Locale) => void] {
  const isClient = useSyncExternalStore(
    subscribeHydrated,
    () => true,
    () => false,
  );
  const stored = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );
  const locale: Locale = isClient ? stored : "en";
  return [locale, setStoredLocale] as const;
}

export type LocalizedPortfolioContent = {
  header: {
    skipToContent: string;
    mainNavLabel: string;
    resumeLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    menuTitle: string;
    themeToLight: string;
    themeToDark: string;
    languageToggleLabel: string;
  };
  navLinks: readonly NavLink[];
  profileSection: {
    badge: string;
    roles: readonly string[];
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    avatarAlt: string;
  };
  experienceSection: {
    heading: string;
    item: ExperienceItem;
  };
  educationSection: {
    heading: string;
    item: EducationItem;
  };
  techStackSection: {
    heading: string;
    filters: readonly TechFilter[];
    items: readonly TechItem[];
  };
  projectsSection: {
    heading: string;
    professionalTitle: string;
    professionalSubtitle: string;
    personalTitle: string;
    personalSubtitle: string;
    repoLabelSuffix: string;
    visitPrefix: string;
    visitSuffix: string;
    codeLabel: string;
    liveLabel: string;
    closeDetailsLabel: string;
    viewDetailsPrefix: string;
    professional: readonly ProjectItem[];
    personal: readonly ProjectItem[];
  };
  contactSection: {
    heading: string;
    directTitle: string;
    directDescription: string;
    emailSubtitle: string;
    phoneSubtitle: string;
    timezone: string;
    copyEmail: string;
    copiedEmail: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      helperNote: string;
      sentBanner: string;
    };
  };
  footer: {
    rights: string;
  };
};

const ID_TECH_TRANSLATIONS: Record<
  string,
  Pick<TechItem, "badge" | "detail"> & { name?: string }
> = {
  HTML: {
    badge: "Standar Web",
    detail: "Markup semantik aksesibel (WCAG/ARIA) dan struktur dokumen yang rapi.",
  },
  CSS: {
    badge: "Styling & Layout",
    detail: "Tata letak Flexbox & Grid modern, CSS custom properties, dan desain responsif.",
  },
  JS: {
    badge: "Bahasa Utama",
    detail: "ES6+ modern, pola asinkron, API browser, dan arsitektur DOM.",
  },
  TS: {
    badge: "Bahasa Utama",
    detail: "Pengetikan statis ketat, interface & generics, serta kode produksi yang terawat.",
  },
  RE: {
    badge: "Keahlian Utama · 6+ Tahun",
    detail: "Arsitektur komponen modular, custom hooks, dan alur UI ketersediaan tinggi.",
  },
  NX: {
    badge: "Framework React",
    detail: "App Router, Server & Client Components, static export (SSG), dan SSR.",
  },
  RN: {
    badge: "UI Mobile",
    detail: "Aplikasi mobile lintas platform dengan Expo Router dan navigasi native.",
  },
  VU: {
    badge: "Portal Admin",
    detail: "Portal konfigurasi internal enterprise, formulir reaktif, dan dashboard admin.",
  },
  TW: {
    badge: "Arsitektur UI",
    detail: "Styling utility-first, token tema gelap/terang, dan sistem komponen reusable.",
  },
  RX: {
    badge: "Manajemen State",
    detail: "State global Redux Toolkit, async thunks, dan alur transaksi multi-langkah.",
  },
  ND: {
    badge: "Runtime",
    detail: "Runtime JavaScript sisi server, perkakas CLI, dan integrasi API fullstack.",
  },
  EX: {
    badge: "Framework Backend",
    detail: "Routing RESTful API, middleware, dan penanganan unggahan berkas.",
  },
  DZ: {
    badge: "ORM Type-Safe",
    detail: "Skema SQL type-safe, migrasi, dan kueri terindeks untuk SQLite/PostgreSQL.",
  },
  SL: {
    badge: "SQL Tertanam",
    detail: "Penyimpanan SQL ringan dengan kueri terindeks melalui libSQL.",
  },
  PG: {
    badge: "Database Relasional",
    detail: "Perancangan skema relasional, kebijakan RLS, RPC, dan aplikasi berbasis Supabase.",
  },
  MY: {
    badge: "Database Relasional",
    detail: "Pemodelan basis data relasional, normalisasi tabel, dan perancangan kueri SQL.",
  },
  MG: {
    badge: "Database NoSQL",
    detail: "Koleksi dokumen NoSQL, skema fleksibel, dan persistensi API.",
  },
  FB: {
    badge: "Platform Backend",
    detail: "Autentikasi, Firestore, hosting, dan perkakas aplikasi cloud.",
  },
  GT: {
    badge: "Kontrol Versi",
    detail: "Alur feature-branch, riwayat commit rapi, rebasing, dan manajemen versi.",
  },
  GH: {
    badge: "Kolaborasi & CI",
    detail: "Pull request, workflow CI/CD GitHub Actions, dan deployment GitHub Pages.",
  },
  VS: {
    badge: "Editor Kode",
    detail: "Lingkungan editor utama dengan diagnostik TypeScript, linting, dan debugging.",
  },
  ZD: {
    badge: "Editor Kode",
    detail: "Editor kode berakselerasi GPU untuk pengembangan TypeScript dan bantuan AI yang cepat.",
  },
  AGV: {
    badge: "IDE Agentik",
    detail: "Lingkungan pengembangan agentik Google Antigravity untuk merancang, membangun, dan memverifikasi aplikasi.",
  },
  GM: {
    badge: "Model & API AI",
    detail: "Model Google Gemini dan SDK @google/genai untuk aplikasi AI multimodal dan alur kerja engineering.",
  },
};

const ID_PROJECT_DESCRIPTIONS: Record<string, string> = {
  "CIMB Niaga — OCTO Web Internet Banking":
    "Portal internet banking ritel enterprise bagi nasabah CIMB Niaga di seluruh Indonesia. Mengembangkan dan memelihara modul frontend ketersediaan tinggi dengan React.js, TypeScript, dan Redux Toolkit—mencakup ringkasan rekening, transfer dana, pembayaran tagihan, investasi, dan verifikasi transaksi multi-faktor.",
  "Rudy Febrian Thomas — Portfolio & Resume":
    "Portofolio pribadi dan resume interaktif yang menampilkan pengalaman frontend, pendidikan, keahlian, dan proyek. Dilengkapi tata letak Bento monokrom, tampilan teknologi terkelompok, modal detail proyek, pergantian bahasa EN/ID, tema gelap dan terang, gulir halus Lenis, unduhan CV, serta formulir kontak.",
  "Education Aid — Student Financial Aid Triage":
    "Sistem pengajuan bantuan pendidikan full-stack dengan penilaian kelayakan otomatis, deteksi anomali dokumen SKTM, serta alur survei rumah dan keputusan akhir. Menggantikan penyaringan spreadsheet manual dengan validasi Zod, skor pra-survei 0–100, dan filter sisi server untuk 1.000+ data siswa.",
  "Tech Career Buddy — AI IT Career Consultant":
    "Chatbot konsultan karir IT multimodal berbasis Google Gemini. Membantu pengguna merancang peta jalan karir IT, pemrograman, wawancara teknis, portofolio, dan CV, serta mendukung unggahan gambar, PDF, dan audio hingga 20 MB dengan format balasan Markdown.",
  "Febrian Thomas — Illustrator Portfolio":
    "Portofolio dan blog dwibahasa EN/ID untuk ilustrator dan animator 2D Febrian Thomas. Didukung Supabase untuk artikel, proyek, autentikasi, dan penyimpanan langsung tanpa build ulang, dilengkapi pencarian tag, editor Tiptap, optimasi WebP/GIF, tema, dan audio.",
  "Febrian Thomas — Commission Kanban":
    "Pelacak antrean komisi, portal permintaan, dan ruang kerja admin untuk febrianthomas. Dilengkapi papan kanban 6 tahap, slot penawaran USD/IDR dengan unggahan referensi WebP/GIF, Auth/RPC Supabase, pengelolaan papan massal, antarmuka EN/ID, dan kontrol audio.",
  "RFT Compress — Image & Audio Compressor":
    "Kompresor gambar dan audio sisi klien yang berjalan lokal di memori browser dengan WebAssembly tanpa unggahan ke server. Mengonversi gambar raster ke WebP, mengoptimalkan GIF animasi, mengompresi audio ke MP3 beserta pratinjau putar, dan mengekspor batch sebagai ZIP.",
};

export function getPortfolioContent(locale: Locale): LocalizedPortfolioContent {
  if (locale === "id") {
    return {
      header: {
        skipToContent: "Langsung ke konten",
        mainNavLabel: "Navigasi utama",
        resumeLabel: "Unduh CV",
        openMenuLabel: "Buka menu navigasi",
        closeMenuLabel: "Tutup menu navigasi",
        menuTitle: "Menu",
        themeToLight: "Ubah ke mode terang",
        themeToDark: "Ubah ke mode gelap",
        languageToggleLabel: "Ganti bahasa ke Inggris",
      },
      navLinks: [
        { href: "#profile", label: "Profil" },
        { href: "#experience", label: "Pengalaman" },
        { href: "#education", label: "Pendidikan" },
        { href: "#tech-stack", label: "Teknologi" },
        { href: "#projects", label: "Proyek" },
        { href: "#contact", label: "Kontak" },
      ],
      profileSection: {
        badge: `${profile.location} · 6+ Tahun Pengalaman`,
        roles: profile.roles,
        summary:
          "Frontend Web Developer dengan pengalaman 6+ tahun membangun aplikasi web yang skalabel dan berperforma tinggi. Terampil menggunakan React.js, TypeScript, serta arsitektur frontend modern untuk menghasilkan sistem yang bersih dan mudah dirawat. Kolaborator Agile yang andal dalam mengubah kebutuhan kompleks menjadi pengalaman pengguna yang nyaman.",
        primaryCta: "Hubungi Saya",
        secondaryCta: "Lihat Proyek",
        avatarAlt: "Rudy Febrian Thomas, Frontend Web Developer",
      },
      experienceSection: {
        heading: "Pengalaman Kerja",
        item: {
          ...experience,
          tenure: "6+ Tahun Pengalaman Profesional",
          description:
            "Bertanggung jawab merancang portal internet banking berskala besar dan dashboard konfigurasi internal yang krusial, memastikan standar keamanan perbankan terbaik, kelancaran alur transaksi pengguna, serta ketersediaan platform tanpa gangguan.",
          highlights: [
            "Mengembangkan dan memelihara fitur UI berketersediaan tinggi untuk platform internet banking **OCTO Web** menggunakan React.js dan TypeScript guna mengoptimalkan alur transaksi dan UX.",
            "Membangun dan mengoptimalkan portal konfigurasi internal enterprise menggunakan Vue.js untuk memusatkan pengaturan administratif dan menekan kesalahan konfigurasi operasional.",
            "Menyelesaikan bug frontend kritis serta hambatan performa di berbagai platform demi meningkatkan stabilitas, responsivitas, dan ketahanan pengelolaan data.",
            "Berkolaborasi erat dengan tim Backend, QA, dan Product dalam lingkungan Agile untuk merilis pembaruan yang aman dan siap produksi tepat waktu.",
          ],
        },
      },
      educationSection: {
        heading: "Pendidikan",
        item: {
          ...education,
          degree: "Sarjana Teknik Informatika / Ilmu Komputer",
          period: "Sep 2014 – Agu 2018",
          description:
            "Perkuliahan berfokus pada algoritma inti, pemrograman berorientasi objek dengan Java, perancangan basis data relasional (MySQL), dan arsitektur perangkat lunak terdistribusi.",
          tags: [
            "Struktur Data & Algoritma",
            "Java OOP",
            "Desain Database MySQL",
            "Rekayasa Perangkat Lunak",
          ],
        },
      },
      techStackSection: {
        heading: "Teknologi & Keahlian",
        filters: [
          { id: "languages", label: "Bahasa Pemrograman" },
          { id: "frameworks", label: "Framework & Library" },
          { id: "databases", label: "Database & ORM" },
          { id: "tools", label: "Alat & Lingkungan" },
        ],
        items: techItems.map((item) => {
          const translated = ID_TECH_TRANSLATIONS[item.abbr];
          return translated ? { ...item, ...translated } : item;
        }),
      },
      projectsSection: {
        heading: "Proyek",
        professionalTitle: "Proyek Profesional",
        professionalSubtitle: "Sistem Enterprise & Produksi",
        personalTitle: "Proyek Pribadi",
        personalSubtitle: "Eksplorasi Independen & Open-Source",
        repoLabelSuffix: "Repositori GitHub",
        visitPrefix: "Kunjungi situs",
        visitSuffix: "",
        codeLabel: "Kode",
        liveLabel: "Lihat Situs",
        closeDetailsLabel: "Tutup detail proyek",
        viewDetailsPrefix: "Lihat detail",
        professional: professionalProjects.map((project) => ({
          ...project,
          description:
            ID_PROJECT_DESCRIPTIONS[project.name] ?? project.description,
        })),
        personal: personalProjects.map((project) => ({
          ...project,
          description:
            ID_PROJECT_DESCRIPTIONS[project.name] ?? project.description,
        })),
      },
      contactSection: {
        heading: "Kontak",
        directTitle: "Kontak Langsung",
        directDescription:
          "Tersedia untuk posisi Frontend Web Developer, pengembangan aplikasi web berperforma tinggi, serta kolaborasi tim engineering produk.",
        emailSubtitle: "Email Utama",
        phoneSubtitle: "WhatsApp & Telepon Langsung",
        timezone: "Zona Waktu WIB (UTC+7)",
        copyEmail: "Salin alamat email",
        copiedEmail: "Email tersalin",
        form: {
          nameLabel: "Nama",
          namePlaceholder: "Nama Anda",
          emailLabel: "Email",
          emailPlaceholder: "anda@perusahaan.com",
          subjectLabel: "Subjek",
          subjectPlaceholder: "Lowongan Frontend atau diskusi proyek",
          messageLabel: "Pesan",
          messagePlaceholder:
            "Bagikan detail posisi, konteks tim, atau lini masa proyek...",
          submitButton: "Kirim Pesan",
          helperNote:
            "Membuka aplikasi email bawaan Anda dengan draf siap kirim.",
          sentBanner:
            "Membuka aplikasi email dengan draf siap kirim. Jika tidak terbuka, gunakan tombol salin di samping alamat email.",
        },
      },
      footer: {
        rights: "Hak cipta dilindungi.",
      },
    };
  }

  return {
    header: {
      skipToContent: "Skip to content",
      mainNavLabel: "Main navigation",
      resumeLabel: "Resume",
      openMenuLabel: "Open navigation menu",
      closeMenuLabel: "Close navigation menu",
      menuTitle: "Menu",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      languageToggleLabel: "Switch language to Indonesian",
    },
    navLinks,
    profileSection: {
      badge: `${profile.location} · 6+ Years Experience`,
      roles: profile.roles,
      summary: profile.summary,
      primaryCta: "Get in Touch",
      secondaryCta: "View Projects",
      avatarAlt: "Rudy Febrian Thomas, Frontend Web Developer",
    },
    experienceSection: {
      heading: "Work Experience",
      item: experience,
    },
    educationSection: {
      heading: "Education",
      item: education,
    },
    techStackSection: {
      heading: "Tech Stack",
      filters: techFilters,
      items: techItems,
    },
    projectsSection: {
      heading: "Projects",
      professionalTitle: "Professional Projects",
      professionalSubtitle: "Enterprise & Production Systems",
      personalTitle: "Personal Projects",
      personalSubtitle: "Independent & Open-Source Explorations",
      repoLabelSuffix: "GitHub repository",
      visitPrefix: "Visit",
      visitSuffix: "live site",
      codeLabel: "Code",
      liveLabel: "Live Site",
      closeDetailsLabel: "Close project details",
      viewDetailsPrefix: "View details for",
      professional: professionalProjects,
      personal: personalProjects,
    },
    contactSection: {
      heading: "Contact",
      directTitle: "Direct Contact",
      directDescription:
        "Available for Frontend Web Developer roles, high-performance web applications, and product engineering teams.",
      emailSubtitle: "Direct Primary Email",
      phoneSubtitle: "WhatsApp & Direct Phone",
      timezone: profile.timezone,
      copyEmail: "Copy email address",
      copiedEmail: "Email address copied",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "you@company.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "Frontend role or project inquiry",
        messageLabel: "Message",
        messagePlaceholder: "Share role details, team context, or timeline...",
        submitButton: "Send Message",
        helperNote: "Opens your default email client with a pre-filled draft.",
        sentBanner:
          "Opening your email app with the draft ready. If nothing opens, use the copy button next to the email address.",
      },
    },
    footer: {
      rights: "All rights reserved.",
    },
  };
}
