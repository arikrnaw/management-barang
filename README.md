# Sistem Manajemen Stok & Penjualan

Aplikasi manajemen stok dan penjualan sederhana dengan backend Express.js + TypeScript dan frontend Next.js (React) + shadcn/ui + TypeScript.

## Fitur

1. **Master Barang** - Tambah, edit, hapus, lihat data barang
2. **Manajemen Stok** - Otomatis update saat:
   - Barang masuk (stok bertambah)
   - Penjualan (stok berkurang)
3. **Dashboard** - Ringkasan:
   - Harian (pendapatan, transaksi)
   - Bulanan (grafik stok & penjualan 30 hari)
4. **Riwayat Stok** - Melacak semua pergerakan stok

## Teknologi

### Backend

- Express.js
- TypeScript
- MySQL (mysql2)
- CORS
- dotenv
- **MVC Pattern** (Model-View-Controller)

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts (untuk grafik)

## Instalasi

### Backend

1. Masuk ke folder backend:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Setup database MySQL:

   - Buat database MySQL dengan nama `manajemen_stok` (atau nama lain sesuai keinginan)
   - Copy file `.env.example` menjadi `.env`:

   ```bash
   cp .env.example .env
   ```

   - Edit file `.env` dan sesuaikan konfigurasi database:

   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=manajemen_stok
   PORT=3001
   ```

4. Jalankan server development:

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3001` dan tabel akan dibuat otomatis saat pertama kali dijalankan.

### Frontend

1. Masuk ke folder frontend:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Jalankan development server:

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## Arsitektur MVC

Aplikasi menggunakan **MVC (Model-View-Controller)** pattern:

- **Model** (`models/`): Data Access Layer - Berinteraksi langsung dengan database, hanya berisi query SQL
- **Controller** (`controllers/`): Business Logic Layer - Mengatur logika bisnis, validasi, dan memanggil model
- **View** (`routes/`): Presentation Layer - Menangani HTTP request/response, memanggil controller

**Flow Request:**

```
HTTP Request → Route (View) → Controller → Model → Database
Database → Model → Controller → Route (View) → HTTP Response
```

## Struktur Proyek

```
.
├── backend/
│   ├── src/
│   │   ├── index.ts          # Entry point server
│   │   ├── database.ts       # Setup database
│   │   ├── types/
│   │   │   └── index.ts      # Type definitions
│   │   ├── models/           # Model layer (Data Access)
│   │   │   ├── barangModel.ts
│   │   │   ├── stokModel.ts
│   │   │   └── dashboardModel.ts
│   │   ├── controllers/      # Controller layer (Business Logic)
│   │   │   ├── barangController.ts
│   │   │   ├── stokController.ts
│   │   │   └── dashboardController.ts
│   │   └── routes/           # View layer (HTTP Routing)
│   │       ├── barang.ts
│   │       ├── stok.ts
│   │       └── dashboard.ts
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── app/
    │   ├── page.tsx          # Dashboard
    │   ├── barang/
    │   │   └── page.tsx      # Master Barang
    │   └── stok/
    │       └── page.tsx      # Manajemen Stok
    ├── components/
    │   ├── layout/
    │   │   └── navbar.tsx
    │   └── ui/               # shadcn components
    ├── lib/
    │   ├── api.ts            # API client
    │   └── utils.ts
    └── package.json
```

## API Endpoints

### Barang

- `GET /api/barang` - Ambil semua barang
- `GET /api/barang/:id` - Ambil barang by ID
- `POST /api/barang` - Tambah barang
- `PUT /api/barang/:id` - Update barang
- `DELETE /api/barang/:id` - Hapus barang

### Stok

- `GET /api/stok` - Ambil semua stok
- `GET /api/stok/barang/:id` - Ambil stok by barang ID
- `POST /api/stok/masuk` - Barang masuk
- `POST /api/stok/penjualan` - Penjualan
- `GET /api/stok/riwayat/:barang_id` - Riwayat stok

### Dashboard

- `GET /api/dashboard/harian?tanggal=YYYY-MM-DD` - Dashboard harian
- `GET /api/dashboard/bulanan` - Dashboard bulanan (30 hari)
- `GET /api/dashboard/ringkasan` - Ringkasan dashboard

## Catatan

- Database MySQL harus dibuat terlebih dahulu sebelum menjalankan server
- Tabel akan dibuat otomatis saat pertama kali menjalankan server
- Pastikan MySQL server sudah berjalan dan konfigurasi di `.env` sudah benar
- Pastikan backend berjalan sebelum menjalankan frontend
- Untuk production, ubah `API_URL` di `frontend/lib/api.ts` sesuai kebutuhan
