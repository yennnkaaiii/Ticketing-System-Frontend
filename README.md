# Wahana Ticketing System — Frontend

Frontend React untuk sistem ticketing PT Wahana Solusi Sistem Indonesia. Aplikasi ini menggunakan REST API FastAPI yang berjalan terpisah dan menerapkan autentikasi JWT serta role-based access control (RBAC).

## Teknologi

- React 18 + Vite
- React Router DOM
- Redux Toolkit + React Redux
- Axios
- Tailwind CSS
- Recharts, Lucide React, React Hot Toast

## Menjalankan aplikasi

### Prasyarat

- Node.js 18 atau lebih baru
- Backend FastAPI berjalan pada `http://localhost:8000`

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Saat development, biarkan `VITE_API_BASE_URL` kosong. Vite akan meneruskan request API ke `http://localhost:8000` melalui proxy, sehingga backend tidak perlu mengaktifkan CORS.

```env
# .env (opsional untuk development)
VITE_API_BASE_URL=
```

Untuk build produksi:

```bash
npm run build
npm run preview
```

Build produksi memerlukan reverse proxy atau backend yang mengizinkan origin aplikasi melalui CORS. `npm run preview` tidak menyediakan proxy API Vite development.

## Akun demo

| Role | Email | Password |
|---|---|---|
| User | `aldikky@example.com` | `aldikky111` |
| PM IT / Admin | `admin@example.com` | `admin123` |
| Staff IT | `staff@example.com` | `staff123` |

Kredensial ini disediakan untuk pengujian lokal/demo. Jangan gunakan kredensial tersebut pada lingkungan produksi.

## Hak akses role

| Kemampuan | User | PM IT / Admin | Staff IT |
|---|:---:|:---:|:---:|
| Melihat dashboard | ✓ | ✓ | ✓ |
| Melihat ticket | Ticket yang dibuat sendiri | Semua ticket | Ticket yang ditugaskan kepadanya |
| Membuat dan mengedit ticket | ✓ | — | — |
| Assign/reassign PIC | — | ✓ | — |
| Mengubah prioritas | — | ✓ | — |
| Mengubah status berurutan | — | ✓ | ✓ |
| Komentar dan lampiran | ✓ | ✓ | ✓ |
| Activity log pribadi | ✓ | ✓ | ✓ |

Ticket baru dari User belum otomatis muncul pada Staff IT. PM IT harus membuka detail ticket dan memilih **Assign ke Staff IT**. Backend kemudian mengembalikan ticket tersebut kepada staff yang menjadi PIC saat memanggil `GET /tickets`.

## Routing

| Route | Halaman | Akses |
|---|---|---|
| `/login` | Login | Publik |
| `/dashboard` | Dashboard | Semua role terautentikasi |
| `/tickets` | Daftar ticket | Semua role terautentikasi |
| `/tickets/:id` | Detail ticket | Semua role terautentikasi sesuai otorisasi backend |
| `/tickets/create` | Buat ticket | User |
| `/tickets/:id/edit` | Edit ticket | User |
| `/activity-log` | Activity log | Semua role terautentikasi |
| `/profile` | Profil | Semua role terautentikasi |
| `/403` | Forbidden | Publik |
| `*` | Not Found | Publik |

`ProtectedRoute` menahan halaman privat sampai JWT yang tersimpan selesai diverifikasi melalui `/auth/me`. `RoleGuard` mengarahkan role tanpa izin ke `/403`.

## Autentikasi

1. Halaman login mengirim `{ email, password }` ke `POST /auth/login`.
2. Backend mengembalikan `access_token` JWT.
3. Frontend menyimpan token, lalu mengambil profil dan role dari `GET /auth/me`.
4. Axios interceptor menambahkan `Authorization: Bearer <token>` ke setiap request terautentikasi.
5. Saat backend membalas `401`, sesi Redux dan local storage dibersihkan, kemudian route guard mengarahkan pengguna ke `/login`.
6. Logout membersihkan sesi lokal langsung dan mengirim `POST /auth/logout` dengan token yang sedang aktif.

Backend saat ini tidak menyediakan refresh-token endpoint; ketika JWT habis atau tidak valid, pengguna perlu login kembali.

## Arsitektur

```text
src/
├── api/          Axios client, endpoint constants, dan modul API per resource
├── app/          Konfigurasi Redux store
├── components/   UI reusable: common, layout, dashboard, tickets
├── features/     Redux slice: auth, tickets, comments, attachments,
│                 dashboard, notifications, activityLog, users
├── hooks/        useAuth dan useDebounce
├── pages/        Komposisi halaman per route
├── routes/       AppRoutes, ProtectedRoute, RoleGuard
└── utils/        Konstanta, validasi, format tanggal, konversi case
```

Alur data utama adalah:

```text
Page / Component → Redux async thunk → api/*Api.js → axiosClient → Backend API
                                      ← Redux state ← response yang sudah dinormalisasi
```

## Redux store

| Slice | Tanggung jawab |
|---|---|
| `auth` | Login, logout, validasi sesi JWT, user aktif dan role |
| `tickets` | Daftar/detail ticket, filter, sort, pagination, mutasi ticket |
| `comments` | Ambil, tambah, edit, hapus komentar |
| `attachments` | Ambil, upload, download attachment dan progres upload |
| `dashboard` | Ringkasan metric serta data chart |
| `notifications` | Daftar notifikasi dan status terbaca |
| `activityLog` | Activity log pengguna aktif |
| `users` | Daftar staff dan direktori user untuk resolusi nama |

## Integrasi API

Semua endpoint didefinisikan pada `src/api/endpoints.js` dan dipanggil dari modul API per domain.

- Auth: `/auth/login`, `/auth/logout`, `/auth/me`
- Users: `/users`, `/users/:id`
- Tickets: `/tickets`, `/tickets/:id`, assign/status/priority
- Comments dan attachments: endpoint nested per ticket, dengan edit/hapus/download pada endpoint flat yang disediakan backend
- Dashboard: `/dashboard/summary`
- Notifications: `/notifications`
- Activity log: `/activity-logs`

Backend memakai `snake_case`, sedangkan frontend memakai `camelCase`. `axiosClient` secara otomatis mengonversi body dan query request ke `snake_case`, serta respons JSON kembali ke `camelCase`. Upload `FormData` dan respons blob untuk download tidak dikonversi.

## Fitur yang mengikuti batasan backend

Berikut bukan error frontend, karena endpoint backend-nya belum tersedia:

- Tidak ada refresh token otomatis.
- Tidak ada hapus ticket.
- Tidak ada hapus attachment.
- Tidak ada update profil sendiri.
- Tidak ada endpoint riwayat/audit trail ticket.
- Tidak ada endpoint unread count atau mark-all-read. Frontend menghitung unread dari daftar notifikasi dan menandai semua item satu per satu.

## Verifikasi kualitas

```bash
npm run lint
npm run build
```

Build produksi telah berhasil diverifikasi. Lint berjalan tanpa error; warning yang tersisa berasal dari variabel tak terpakai pada komponen ticket dan tidak memengaruhi fungsi aplikasi.
