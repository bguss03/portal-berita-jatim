# Kanal Berita: Portal Layanan Provinsi Jawa Timur

Proyek ini dibuat untuk memenuhi **Technical Test Front End Development Magang (SEAL)**. Aplikasi berupa website statis agregator berita nasional Indonesia yang mengambil data langsung dari API berita publik, dengan tampilan editorial yang mengacu pada komponen desain Figma yang disediakan.

## Tech Stack

- **React 19** dan **TypeScript**
- **Vite 8** sebagai build tool dan dev server
- **Tailwind CSS v4** (`@tailwindcss/vite`) untuk seluruh styling dan utilitas responsif
- **Axios** untuk HTTP client (`baseURL`, `timeout`, dan pembatalan request dengan `AbortController`)
- **Oxlint** untuk linting

## Fitur Utama

- **Pilihan Sumber Media Dinamis**: Mengambil daftar media dari endpoint root (`GET /`), meliputi `antara`, `cnbc`, `cnn`, `jpnn`, `kumparan`, `merdeka`, `okezone`, `republika`, `sindonews`, `suara`, `tempo`, dan `tribun`.
- **Tab Kategori Otomatis**: Menampilkan kategori yang tersedia pada tiap media (`terbaru`, `nasional`, `internasional`, `ekonomi`, `olahraga`, `teknologi`, `hiburan`, `gayaHidup`, dan lainnya).
  - Menangani kasus khusus media `tempo` yang tidak memiliki path `terbaru` dengan fallback otomatis ke path pertama (`nasional`).
  - Menyembunyikan baris tab kategori untuk media yang hanya menyediakan satu path (`jpnn` dan `kumparan`).
- **Tata Letak Editorial Responsif**:
  - Desktop (`>= 1024px`): Split asimetris 8+4 untuk berita utama dan daftar **Terkini Lainnya**, dilanjutkan strip 3 kolom **Berita Lainnya**.
  - Tablet (`768px` sampai `1023px`): Grid 2 kolom yang rapi.
  - Seluler (`< 768px`): Header ringkas dengan tombol pencarian `44x44px`, tab sumber dan kategori geser horizontal tanpa scrollbar tebal, daftar artikel bergaris tipis, serta navigasi bawah (`Beranda` dan `Media`).
- **Pencarian Client-Side**: Memfilter judul dan ringkasan artikel secara lokal dengan debounce `150ms` (karena API belum menyediakan parameter pencarian server-side).
- **Pagination**: Menampilkan 7 berita di halaman pertama (1 berita utama, 3 berita kanan, 3 berita bawah) dan 9 berita per halaman pada halaman berikutnya.
- **Panel Ringkasan Berita (Drawer)**: Menampilkan foto rasio `16:9` utuh, waktu terbit zona **WIB**, label media (`VIDEO`/`FOTO` jika terdeteksi dari awalan judul), judul, deskripsi, dan tautan eksternal ke situs penerbit asli. Dapat ditutup dengan klik backdrop, tombol `×`, atau tombol keyboard `Escape`.
- **Penanganan Kondisi Data (UI States)**: Menyediakan tampilan *loading skeleton* (ukuran sama dengan konten asli untuk mencegah pergeseran tata letak), *empty state* saat pencarian tidak menemukan hasil, dan *error state* lengkap dengan tombol `Coba Lagi` serta pintasan berpindah ke media lain.
- **Aksesibilitas Dasar**: Mendukung navigasi keyboard, indikator `:focus-visible`, peran semantik `tablist`/`tab`/`dialog`, `aria-label` pada tombol ikon, serta `prefers-reduced-motion`.

## Integrasi API (Axios)

Konfigurasi HTTP client berada di `src/services/api.ts`:

```ts
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'https://api-berita-indonesia-iota.vercel.app';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    Accept: 'application/json',
  },
});
```

Endpoint yang digunakan:

| Method | Endpoint | Kegunaan |
|---|---|---|
| `GET` | `/` | Mengambil daftar media dan path kategori (`endpoints[]`) |
| `GET` | `/{source}/{category}/` | Mengambil daftar berita (`data.posts[]`) untuk media dan kategori aktif |

Setiap pergantian sumber media atau kategori meneruskan `AbortSignal` dari `AbortController` agar request lama otomatis dibatalkan dan tidak menimpa hasil terbaru.

Format objek berita yang diproses (`NewsPost` di `src/types/news.ts`):

- `title`: judul artikel (awalan `VIDEO:` atau `FOTO:` dipisahkan menjadi label kecil)
- `description`: cuplikan ringkasan berita
- `pubDate`: tanggal terbit ISO UTC (dikonversi ke waktu relatif dan zona `Asia/Jakarta` / WIB)
- `thumbnail`: URL gambar berita (resolusi thumbnail Detik/CNN ditingkatkan melalui parameter `w=` bila tersedia, disertai fallback bila gagal dimuat)
- `link`: URL artikel asli di situs media penerbit

## Desain & Aksesibilitas Warna

Token warna dikonfigurasi di `src/index.css` menggunakan `@theme` Tailwind CSS v4 berdasarkan palet Figma referensi:

- **Primary**: `#0090ff` (`primary-500`), `#0081fe` (`primary-600`), `#106eea` (`primary-700`), `#e2f2ff` (`primary-50`), `#b9ddff` (`primary-100`)
- **Netral**: `#111b26` (`ink-strong`), `#333333` (`gray-1`), `#4f4f4f` (`gray-2`), `#e0e0e0` (`gray-5`), `#f2f2f2` (`gray-6`), `#f7f9fc` (`bg-subtle`)
- **Penyesuaian kontras WCAG AA**: Teks sekunder/meta menggunakan `#595959` (`ink-muted`, rasio kontras 7.0:1 pada putih) dan tombol error menggunakan `#d31121` (`error-700`, rasio kontras 5.6:1 dengan teks putih).
- **Tipografi**: `Inter` melalui Google Fonts dengan fallback sistem sans-serif.

## Struktur Folder

```text
portal-berita-jatim/
├── .env.example
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   └── logo-jatim.png
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── components/
    │   ├── ArticleDrawer.tsx
    │   ├── ArticleImage.tsx
    │   ├── CategoryTabs.tsx
    │   ├── LeadEditorialSection.tsx
    │   ├── MobileBottomNav.tsx
    │   ├── Navbar.tsx
    │   ├── NewsStripSection.tsx
    │   ├── PaginationBar.tsx
    │   ├── SourceSwitcher.tsx
    │   └── States.tsx
    ├── services/
    │   └── api.ts
    ├── types/
    │   └── news.ts
    └── utils/
        └── format.ts
```

## Cara Menjalankan secara Lokal

Prasyarat: **Node.js** versi 18 ke atas dan **npm**.

1. Masuk ke direktori proyek:
   ```bash
   cd portal-berita-jatim
   ```
2. Pasang dependensi:
   ```bash
   npm install
   ```
3. Salin `.env.example` menjadi `.env` (jika belum ada):
   ```bash
   cp .env.example .env
   ```
   Pastikan variabel menggunakan awalan `VITE_` agar dapat dibaca oleh Vite:
   ```env
   VITE_API_BASE_URL=https://api-berita-indonesia-iota.vercel.app
   ```
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
5. Buka alamat lokal yang ditampilkan Vite di browser (biasanya `http://localhost:5173`).

## Perintah Lainnya

| Perintah | Keterangan |
|---|---|
| `npm run dev` | Menjalankan server pengembangan lokal |
| `npm run build` | Memeriksa tipe TypeScript (`tsc -b`) dan membangun bundle produksi ke folder `dist/` |
| `npm run preview` | Meninjau hasil build produksi secara lokal |
| `npm run lint` | Menjalankan pemeriksaan kode dengan Oxlint |
