# Personal Portfolio — Pasti

Website personal portfolio untuk mahasiswa S1 Informatika dengan tema **dark + gradasi merah**, desain minimalis, modern, responsif, dan struktur kode modular menggunakan **HTML5, CSS3, dan JavaScript**.

## Struktur Folder

```text
personal-portfolio/
├── index.html                      # Halaman utama (semantic HTML5)
├── assets/
│   └── images/
│       └── profile-placeholder.svg # Placeholder foto profil minimalis
├── css/
│   ├── variables.css               # Design tokens (warna, gradasi, tipografi, spacing)
│   ├── base.css                    # Reset, tipografi, aksesibilitas, latar ambient
│   ├── layout.css                  # Container, navbar sticky, scroll progress, footer
│   ├── components.css              # Button, card, badge, filter, form, modal, toast
│   ├── sections.css                # Styling tiap section (Hero s.d. Contact)
│   └── responsive.css              # Breakpoint tablet, mobile, & prefers-reduced-motion
└── js/
    ├── data.js                     # Data skills, placeholder projects, dan pendidikan
    ├── navigation.js               # Smooth scroll, active nav spy, mobile menu
    ├── render.js                   # Render dinamis skills, projects (+ modal), timeline
    ├── interactions.js             # Scroll reveal, progress bar, copy email, preview foto
    ├── contact.js                  # Validasi form kontak + draft mailto
    └── main.js                     # Entry point inisialisasi aplikasi
```

## Cara Menjalankan

1. **Langsung di browser**: buka file `index.html`.
2. **Dengan local server**:
   ```bash
   python -m http.server 5500
   ```
   Lalu buka `http://localhost:5500`.

## Placeholder yang Perlu Diganti

- **Foto profil**: ganti `assets/images/profile-placeholder.svg` (atau ubah `src` pada `#profileImage` di `index.html`). Anda juga dapat mengujinya langsung lewat tombol **Preview Foto** di halaman Hero.
- **Universitas & tahun pendidikan**: edit array `education` di `js/data.js` dan ringkasan di `index.html`.
- **Projects**: ganti judul, deskripsi, teknologi, dan `githubUrl` di array `projects` pada `js/data.js`.
- **Email, GitHub & LinkedIn**: ganti placeholder `email-anda@contoh.com` dan `username-anda` di `index.html` serta `contactEmail` di `js/data.js`.
