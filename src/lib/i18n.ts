import {
  ID_PROJECT_DESCRIPTIONS,
  ID_TECH_TRANSLATIONS,
} from "@/constants/i18n";
import type { Locale, LocalizedPortfolioContent } from "@/types/i18n";
import {
  education,
  experience,
  navLinks,
  personalProjects,
  professionalProjects,
  profile,
  techFilters,
  techItems,
} from "./data";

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
          tenure: "Tahun Pengalaman Profesional",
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
        items: techItems.map((item) => ({
          ...item,
          ...ID_TECH_TRANSLATIONS[item.abbr],
        })),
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
        prevProjectLabel: "Proyek sebelumnya",
        nextProjectLabel: "Proyek berikutnya",
        viewDetailsPrefix: "Lihat detail",
        professional: professionalProjects.map((project) => ({
          ...project,
          description: ID_PROJECT_DESCRIPTIONS[project.id],
        })),
        personal: personalProjects.map((project) => ({
          ...project,
          description: ID_PROJECT_DESCRIPTIONS[project.id],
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
      prevProjectLabel: "Previous project",
      nextProjectLabel: "Next project",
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
