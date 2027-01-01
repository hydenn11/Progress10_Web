# Tugas 10 Pemrograman Web: Implementasi REST API + PostgreSQL + ORM (Prisma)

**Identitas Mahasiswa:**
- **Nama:** Luthfi Rezkiansyah Ramadhani
- **NIM:** 103022300147
- **Nama:** Arvin taoran anthaqi
- **NIM:** 1302220100
- **Mata Kuliah:** Pemrograman Web (Webpro)
- **Tema Proyek:** AYOKERJA! (Portal Rekrutmen dan Lowongan Kerja)

---

## Deskripsi Singkat
Repositori ini berisi pengerjaan Tugas 10 mata kuliah Pemrograman Web yang melanjutkan pengembangan proyek aplikasi web **AYOKERJA!**.

Pada tugas pekan ini, backend aplikasi dibangun menggunakan framework **NestJS** yang dihubungkan ke basis data fisik **PostgreSQL** melalui **Prisma ORM**. Seluruh data lowongan kerja tersimpan secara persisten (permanen), menggantikan penyimpanan sementara array in-memory yang dibuat pada pekan sebelumnya.

---

## Struktur Folder
```text
Progress10_Web/
├── frontend/                   # Frontend React + Tailwind CSS (Lanjutan Tugas 7)
├── backend/                    # Backend NestJS + Prisma ORM
│   ├── prisma/
│   │   ├── migrations/         # Riwayat migrasi Prisma
│   │   ├── schema.prisma       # Skema model basis data
│   │   └── seed.js             # Data awal tabel jobs
│   ├── src/
│   │   ├── jobs/               # Modul fitur lowongan kerja (Controller, Service, DTO, Entity)
│   │   └── prisma/             # PrismaService sebagai database provider
│   └── .env.example
├── docs/
│   └── screenshots/            # Tangkapan layar bukti pengujian
└── README.md
```

---

## Entitas Basis Data (`prisma/schema.prisma`)
Entitas utama yang diimplementasikan adalah model `Job` untuk merepresentasikan data lowongan pekerjaan:

```prisma
model Job {
  id            Int      @id @default(autoincrement())
  title         String
  company       String
  logo          String?  @default("/assets/logo.png")
  location      String
  categoryKey   String
  categoryLabel String?
  type          String   @default("Full-time")
  salary        String
  description   String?  @db.Text
  applicants    String?  @default("0 Pelamar")
  deadline      String?
  isClosed      Boolean  @default(false)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@map("jobs")
}
```

---

## Daftar Endpoint REST API

| Method | Endpoint | Keterangan |
| :--- | :--- | :--- |
| `GET` | `/jobs` | Mengambil seluruh data lowongan (bisa filter pencarian: `search`, `categoryKey`, `type`) |
| `GET` | `/jobs/:id` | Mengambil detail satu data lowongan berdasarkan ID |
| `POST` | `/jobs` | Menambahkan data lowongan baru ke PostgreSQL |
| `PUT` | `/jobs/:id` | Mengubah data lowongan berdasarkan ID |
| `DELETE` | `/jobs/:id` | Menghapus data lowongan berdasarkan ID |
| `GET` | `/jobs/statistics` | Endpoint tambahan (agregasi `count` total lowongan, status aktif, dan tutup) |

---

## Cara Menjalankan Proyek

### 1. Backend (NestJS + PostgreSQL)
1. Masuk ke folder backend:
   ```bash
   cd backend
   ```
2. Salin file environment:
   ```bash
   cp .env.example .env
   ```
   Sesuaikan `DATABASE_URL` dengan username, password, dan port PostgreSQL lokal:
   ```env
   DATABASE_URL="postgresql://postgres:PASSWORD@localhost:5432/ayokerja_db?schema=public"
   PORT=3000
   ```
3. Install dependensi dan jalankan migrasi database:
   ```bash
   npm install
   npx prisma migrate dev --name init_jobs
   ```
4. (Opsional) Masukkan data awal:
   ```bash
   node prisma/seed.js
   ```
5. Jalankan server backend:
   ```bash
   npm run start:dev
   ```
   Backend aktif di: `http://localhost:3000`

### 2. Frontend (React)
1. Buka terminal baru dan masuk ke folder frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Akses aplikasi melalui browser di `http://localhost:5173`.

---

## Bukti Pengujian (Screenshots)

Berikut screenshot pengujian yang tersimpan di folder `docs/screenshots/`:

### 1. Migrasi & Database di pgAdmin 4
![Database pgAdmin](docs/screenshots/01_pgadmin_database.png)

### 2. Pengujian CRUD di Postman
- **GET All Jobs:**  
  ![GET Jobs](docs/screenshots/02_postman_get_all.png)

- **POST Tambah Job Baru:**  
  ![POST Job](docs/screenshots/03_postman_create.png)

- **PUT Update Job:**  
  ![PUT Job](docs/screenshots/04_postman_update.png)

- **DELETE Hapus Job:**  
  ![DELETE Job](docs/screenshots/05_postman_delete.png)

- **GET Statistik (Query Lanjutan):**  
  ![GET Statistics](docs/screenshots/06_postman_statistics.png)

### 3. Tampilan Antarmuka Web
- **Tampilan Desktop:**  
  ![Desktop View](docs/screenshots/07_frontend_desktop.png)

- **Tampilan Mobile:**  
  ![Mobile View](docs/screenshots/08_frontend_mobile.png)
