# 📚 Katalog Buku

Aplikasi web interaktif untuk menjelajahi katalog buku. Data diambil dari **[Open Library API](https://openlibrary.org/developers/api)** (publik, tanpa API key). Pengguna bisa mencari, memfilter, mengurutkan, melihat detail buku, menyimpan favorit, dan menulis catatan pribadi.

**Teknologi:** React 18 · React Router · Vite · JavaScript (JSX)

## Menjalankan Aplikasi

```bash
npm install
npm run dev       # mode pengembangan
npm run build     # build produksi
npm run preview   # pratinjau hasil build
```

## Screenshot 

### Halaman Utama

![Halaman Utama](./screenshots/home.png)

### Katalog dan Detail Data
| Daftar Buku (pencarian, filter, pagination) | Detail Buku (`/buku/:workId`) |
|---|---|
| ![Katalog](./screenshots/catalog.png) | ![Detail Buku](./screenshots/detail.png) |

### Fitur Interaktif
| Pencarian, Filter & Sorting | Favorit | Form Catatan & Validasi |
|---|---|---|
| ![Pencarian](./screenshots/search.png) | ![Favorit](./screenshots/favorites.png) | ![Form Catatan](./screenshots/note-form.png) |

| Loading, Error & Empty State | Menu Mobile |
|---|---|
| ![Status](./screenshots/states.png) | ![Mobile](./screenshots/mobile.png) |

## Fitur

- **Pencarian** berdasarkan judul, penulis, atau kata kunci
- **Filter** berdasarkan kategori (subject)
- **Sorting** berdasarkan judul, terbaru, terlama, rating, dan jumlah edisi
- **Pagination** (12 buku per halaman)
- **Detail buku** berdasarkan ID di URL
- **Favorit** dan **catatan pribadi** yang tersimpan di `localStorage`
- Indikator **loading**, pesan **error** dengan tombol coba lagi, dan **empty state**
- Tampilan responsif, mendukung mode terang dan gelap mengikuti pengaturan sistem

## Penjelasan Teknis

### 1. Routing (React Router)

Routing dilakukan di sisi klien (client-side), sehingga perpindahan halaman tidak memuat ulang browser. Rute didefinisikan di `src/App.jsx`:

| Path | Halaman | Keterangan |
|---|---|---|
| `/` | Home | Beranda dan topik populer |
| `/buku` | Catalog | Daftar buku dengan pencarian, filter, sorting, pagination |
| `/buku/:workId` | BookDetail | **Dynamic route**, misalnya `/buku/OL45804W` |
| `/favorit` | Favorites | Daftar buku favorit |
| `*` | NotFound | Halaman 404 |

- **Nested route:** komponen `Layout` (berisi `Navbar` dan footer) menjadi parent route, dan halaman anak tampil lewat `<Outlet />`. Rute `/buku` juga bersarang: `index` untuk katalog dan `:workId` untuk detail.
- **Navigasi:** memakai `NavLink` dan `Link`, jadi menu aktif ditandai otomatis tanpa reload.

### 2. State Management

| Jenis | Implementasi | Contoh |
|---|---|---|
| **Local state** | `useState` | Buka/tutup menu mobile di `Navbar` |
| **Global state** | Context API (`LibraryContext`) | Daftar favorit dan catatan, dipakai lintas halaman dan disimpan ke `localStorage` |
| **Server state** | Hook `useFetch`, `useBooks`, `useBookDetail` | Data, status loading, dan error dari API |
| **URL state** | `useSearchParams` | `?q=...&subject=...&sort=...&page=...`, sehingga hasil pencarian bisa di-bookmark dan dibagikan |
| **Form state** | Controlled components | `SearchBar` dan `NoteForm` |

### 3. Data Fetching dan API

Semua pemanggilan API dipisahkan di `src/services/bookService.js`. Komponen tidak memanggil `fetch` secara langsung.

| Fungsi | Endpoint | Kegunaan |
|---|---|---|
| `searchBooks()` | `GET /search.json` | Pencarian, filter, sorting, dan pagination |
| `getBookDetail()` | `GET /works/{id}.json` dan `GET /authors/{id}.json` | Detail buku dan nama penulis |

Cara penanganan:
- Memakai `fetch` dengan `AbortController`, sehingga request dibatalkan saat komponen unmount atau parameter berubah.
- **Loading:** komponen `Loader` ditampilkan saat data diambil.
- **Error:** komponen `ErrorMessage` menampilkan pesan dan tombol *Coba lagi*.
- **Empty state:** komponen `EmptyState` ditampilkan jika hasil pencarian kosong.
- Sampul buku diambil dari `covers.openlibrary.org`, dengan placeholder jika tidak tersedia.

### 4. Custom Hooks

| Hook | Fungsi |
|---|---|
| `useFetch(fetcher, key)` | Hook generik untuk server state. Mengembalikan `data`, `loading`, `error`, dan `retry`, serta membatalkan request lama otomatis. |
| `useBooks(params)` / `useBookDetail(id)` | Pembungkus `useFetch` untuk pencarian buku dan detail buku. |
| `useLocalStorage(key, initial)` | Seperti `useState`, tetapi nilainya disinkronkan ke `localStorage`. Dipakai oleh `LibraryContext`. |

### 5. Form dan Validasi

`NoteForm` memakai controlled components dengan aturan berikut:
- **Judul catatan:** wajib diisi, minimal 3 karakter.
- **Isi catatan:** wajib diisi, minimal 10 karakter.
- Pesan error tampil di bawah kolom yang bermasalah setelah kolom disentuh atau saat form dikirim.
- Data disimpan lokal per buku (tidak dikirim ke server).

### 6. Struktur Folder

```
katalog-buku/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  # Entry point: BrowserRouter + LibraryProvider
    ├── App.jsx                   # Definisi rute
    ├── index.css                 # Styling global
    ├── components/               # Komponen UI yang dapat dipakai ulang
    │   ├── Layout.jsx            # Parent route dengan <Outlet />
    │   ├── Navbar.jsx
    │   ├── BookCard.jsx
    │   ├── Cover.jsx
    │   ├── FavoriteButton.jsx
    │   ├── SearchBar.jsx
    │   ├── SelectField.jsx
    │   ├── Pagination.jsx
    │   ├── StatusViews.jsx       # Loader, ErrorMessage, EmptyState
    │   └── NoteForm.jsx
    ├── pages/                    # Satu file per halaman/rute
    │   ├── Home.jsx
    │   ├── Catalog.jsx
    │   ├── BookDetail.jsx
    │   ├── Favorites.jsx
    │   └── NotFound.jsx
    ├── hooks/                    # Logika yang dapat dipakai ulang
    │   ├── useFetch.js
    │   ├── useBooks.js
    │   └── useLocalStorage.js
    ├── services/                 # Akses API
    │   └── bookService.js
    └── context/                  # Global state
        └── LibraryContext.jsx
```

**Separation of concerns:**
- **Tampilan:** `components/` dan `pages/`
- **Logika aplikasi:** `hooks/` dan `context/`
- **Akses API:** `services/`

## Sumber Data

Data buku disediakan oleh [Open Library](https://openlibrary.org) (Internet Archive).