/* =========================================================
   data.js — Modular Portfolio Data (No Fabricated Personal Info)
   Ubah data placeholder di file ini sesuai kebutuhan Anda.
   ========================================================= */

window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.data = {
  contactEmail: "email-anda@contoh.com",

  skills: [
    {
      name: "HTML5",
      code: "HT",
      category: "frontend",
      categoryLabel: "Frontend",
      description: "Menyusun struktur halaman web yang semantik, rapi, dan ramah aksesibilitas.",
      levelLabel: "Sedang Diasah",
      progress: 80
    },
    {
      name: "CSS3",
      code: "CS",
      category: "frontend",
      categoryLabel: "Frontend",
      description: "Membuat tata letak responsif dengan Flexbox, Grid, gradasi, dan animasi halus.",
      levelLabel: "Sedang Diasah",
      progress: 75
    },
    {
      name: "JavaScript",
      code: "JS",
      category: "frontend",
      categoryLabel: "Frontend",
      description: "Membangun interaktivitas, manipulasi DOM, validasi form, dan logika antarmuka.",
      levelLabel: "Aktif Belajar",
      progress: 68
    },
    {
      name: "PHP",
      code: "PH",
      category: "backend",
      categoryLabel: "Backend",
      description: "Dasar pemrograman sisi server, pemrosesan form, dan integrasi dengan basis data.",
      levelLabel: "Aktif Belajar",
      progress: 64
    },
    {
      name: "Laravel",
      code: "LV",
      category: "backend",
      categoryLabel: "Backend",
      description: "Mempelajari pola MVC, routing, Blade template, dan CRUD pada framework PHP modern.",
      levelLabel: "Eksplorasi",
      progress: 58
    },
    {
      name: "MySQL",
      code: "SQ",
      category: "database",
      categoryLabel: "Database",
      description: "Perancangan tabel relasional, query dasar hingga relasi antar entitas untuk web app.",
      levelLabel: "Aktif Belajar",
      progress: 65
    },
    {
      name: "Git & GitHub",
      code: "GT",
      category: "tools",
      categoryLabel: "Tools",
      description: "Mengelola versi kode, commit terstruktur, branching, dan publikasi repository.",
      levelLabel: "Aktif Belajar",
      progress: 70
    }
  ],

  projects: [
    {
      id: "project-placeholder-1",
      title: "[Nama Project 01 — Placeholder]",
      category: "Frontend",
      codeLabel: "slot-01 / web-ui",
      shortDescription:
        "Slot placeholder untuk project antarmuka web responsif menggunakan HTML5, CSS3, dan JavaScript.",
      fullDescription:
        "Ini adalah kartu placeholder yang siap diganti dengan project nyata Anda. Contohnya bisa berupa landing page, halaman profil organisasi, atau aplikasi utilitas sederhana berbasis browser.",
      note: "Placeholder: ganti judul, deskripsi, teknologi, dan tautan repository GitHub di file js/data.js.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      githubUrl: "https://github.com/username-anda/project-placeholder-1"
    },
    {
      id: "project-placeholder-2",
      title: "[Nama Project 02 — Placeholder]",
      category: "Full-Stack",
      codeLabel: "slot-02 / laravel-app",
      shortDescription:
        "Slot placeholder untuk aplikasi web full-stack berbasis PHP, Laravel, dan basis data MySQL.",
      fullDescription:
        "Kartu ini disiapkan untuk menampilkan sistem CRUD, dashboard manajemen data, atau proyek tugas kuliah yang dibangun dengan Laravel dan MySQL.",
      note: "Placeholder: ganti tautan GitHub dengan repository project Anda setelah selesai dipublikasikan.",
      technologies: ["PHP", "Laravel", "MySQL"],
      githubUrl: "https://github.com/username-anda/project-placeholder-2"
    },
    {
      id: "project-placeholder-3",
      title: "[Nama Project 03 — Placeholder]",
      category: "Database",
      codeLabel: "slot-03 / sql-schema",
      shortDescription:
        "Slot placeholder untuk proyek perancangan basis data relasional dan query terstruktur dengan MySQL.",
      fullDescription:
        "Gunakan slot ini untuk mendokumentasikan studi kasus ERD, normalisasi tabel, serta implementasi skema SQL yang Anda kerjakan selama perkuliahan.",
      note: "Placeholder: sesuaikan deskripsi dan tautan dokumentasi sesuai project Anda.",
      technologies: ["MySQL", "Git", "GitHub"],
      githubUrl: "https://github.com/username-anda/project-placeholder-3"
    }
  ],

  education: [
    {
      period: "[Tahun Masuk] — Sekarang",
      status: "Sedang Ditempuh",
      school: "[Nama Universitas — Placeholder]",
      major: "S1 Informatika",
      description:
        "Menempuh pendidikan sarjana di bidang Informatika dengan fokus membangun pemahaman algoritma, pengembangan web, basis data, dan rekayasa perangkat lunak."
    },
    {
      period: "[Tahun Masuk] — [Tahun Lulus]",
      status: "Lulus",
      school: "SMA Negeri 6 Pekanbaru",
      major: "[Jurusan — Placeholder]",
      description:
        "Menyelesaikan pendidikan menengah atas di SMA Negeri 6 Pekanbaru sebagai langkah awal menuju studi di bidang teknologi informasi dan pemrograman."
    }
  ]
};
