# Kantor AI — Tim 3 Agen + Kantor 3D

Tim AI agent gratis yang kerja bareng dan lapor ke kantor 3D, modalnya cuma akun Gmail.
Dibangun di atas **Google Antigravity CLI (`agy`)** — pengganti resmi Gemini CLI untuk
akun personal. Paket gratis Rp0, model Gemini 3.8 Flash, kuota di-reset tiap minggu.

Timnya ada 3 agen (sesuai peran di video):

| Agen | Peran | Tugas |
| --- | --- | --- |
| **Raka** | Riset | Cari + verifikasi fakta, tren, dan sumber untuk satu topik |
| **Sekar** | Naskah | Ubah hasil riset jadi naskah/caption siap posting |
| **Lita** | Jadwal | Susun + jaga kalender posting, cek bentrok |

Alur kerja: **Raka → Sekar → Lita**. Laporan tiap agen ditulis ke folder `laporan/`
dan tampil langsung di kantor 3D.

## Cara penggunaan

### 1. Pasang Antigravity CLI

**Linux / macOS** (perintah resmi dari Google):

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

**Windows** (PowerShell):

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

Lalu cek:

```bash
agy --version
```

> Script instalnya sudah diaudit (21 Nov 2026): hanya mengunduh binary resmi Google,
> memverifikasi SHA512, lalu memasangnya di folder user. Tanpa sudo/admin, tanpa
> membaca file lain. Aman.

### 2. Login

```bash
agy
```

Pilih **Google OAuth**, masuk pakai akun Gmail (umur 18+, Indonesia didukung).
Cek sisa kuota kapan saja dengan mengetik `/usage` di dalam `agy`.

### 3. Clone repo ini

```bash
git clone https://github.com/danryu655-ship-it/kantor-ai.git
cd kantor-ai
```

### 4. Jalankan timnya

Buka `agy` di folder repo ini, lalu perintahkan manajer (agen utama) untuk
menjalankan tim. Contoh:

```text
Jalankan tim untuk topik "Hiragana untuk pemula":
Raka riset dulu, teruskan hasilnya ke Sekar untuk naskah,
lalu Lita susun jadwal postingnya. Semua laporan tulis ke folder laporan/.
```

Atau panggil satu agen langsung (mode non-interaktif):

```bash
agy --agent raka -p "Riset topik 'Hiragana untuk pemula': fakta, sumber, dan sudut menarik. Tulis laporannya ke laporan/"
agy --agent sekar -p "Tulis naskah dari laporan riset terbaru di folder laporan/"
agy --agent lita -p "Susun jadwal posting minggu ini dari naskah yang sudah ada di folder laporan/"
```

Izin dari anggota tim muncul di kotak kuning → tekan `ctrl+k` untuk menyetujui.
**Jangan** menjalankan `agy` dengan `--dangerously-skip-permissions`.

### 5. Buka kantornya (kantor 3D)

```bash
cd kantor-3d
npm install
npm run dev
```

Lalu buka http://localhost:5173 di browser. Kantor menampilkan status tiap agen
dan daftar laporan terbaru — diperbarui otomatis setiap 5 detik. Tidak butuh
Node.js versi khusus; Node 18+ cukup.

### 6. Lihat hasilnya

- Laporan tiap tugas: folder `laporan/` (format `YYYY-MM-DD-topik.md`)
- Status tim: `kantor-3d/public/status.json` (diperbarui otomatis oleh agen)
- Daftar agen: ketik `/agents` di dalam `agy`

## Struktur repo

```text
kantor-ai/
├── README.md                  # file ini — cara penggunaan
├── AGENTS.md                  # ingatan bersama tim (dibaca semua agen)
├── .agents/
│   └── agents/
│       ├── raka.md            # agen riset
│       ├── sekar.md           # agen naskah
│       └── lita.md            # agen jadwal
├── kantor-3d/                 # kantor 3D (npm install, npm run dev)
│   ├── package.json
│   ├── server.mjs             # server dev tanpa dependensi
│   └── public/
│       ├── index.html
│       ├── styles.css
│       ├── app.js
│       └── status.json        # status tim (diperbarui agen)
└── laporan/                   # laporan hasil kerja tim
```

## Aturan tim (ringkas)

Aturan lengkap ada di `AGENTS.md`. Intinya:

- Bahasa kerja: **Indonesia**.
- Fakta harus ada sumbernya — dilarang mengarang.
- **Tidak ada posting tanpa persetujuan kamu.** Agen hanya menyiapkan materi.
- Agen tidak menyentuh dompet, kredensial, atau API key.
- Semua laporan tersimpan sebagai file, jadi jejaknya selalu ada.

## Keamanan

- Antigravity CLI adalah produk resmi Google; login lewat Google OAuth asli.
- Agen berjalan dengan `commandExecutionPolicy: sandbox` — perintah shell
  dibatasi, dan setiap aksi penting tetap minta izinmu (`ctrl+k`).
- Repo ini tidak berisi kredensial apa pun. Jangan pernah menaruh API key
  atau password di repo ini.

## Lisensi

MIT — bebas dipakai untuk usahamu sendiri.
