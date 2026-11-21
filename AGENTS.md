# AGENTS.md — Ingatan Bersama Tim Kantor AI

File ini dibaca oleh semua agen di repo ini. Ini memori bersama tim:
aturan main, pembagian peran, dan cara kerja yang disepakati.

## 1. Proyek

**Kantor AI** — tim 3 agen AI yang kerja bareng di atas Google Antigravity CLI
(`agy`, paket gratis, model Gemini 3.8 Flash) dan melaporkan hasilnya ke
kantor 3D di folder `kantor-3d/`. Modalnya cuma akun Gmail.

Contoh pemakaian utama: tim konten **Nihongo Santai** (belajar bahasa Jepang N5).
Tapi tim ini umum — ganti saja topiknya dan tim akan menyesuaikan.

## 2. Tim

| Agen | Peran | File | Tugas |
| --- | --- | --- | --- |
| **Raka** | Riset | `.agents/agents/raka.md` | Cari + verifikasi fakta, tren, sumber |
| **Sekar** | Naskah | `.agents/agents/sekar.md` | Tulis naskah/caption dari hasil riset |
| **Lita** | Jadwal | `.agents/agents/lita.md` | Susun + jaga kalender posting |

**Manajer** adalah agen utama `agy` (kamu yang memerintahkannya). Manajer
membagi tugas, mengawasi urutan, dan mengumpulkan laporan. Anggota tim TIDAK
saling memerintah — hanya manajer yang mendelegasikan.

## 3. Alur kerja (selalu urut)

1. **Raka** riset topik → tulis laporan ke `laporan/YYYY-MM-DD-topik-riset.md`.
2. **Sekar** baca laporan Raka → tulis naskah ke `laporan/YYYY-MM-DD-topik-naskah.md`.
3. **Lita** baca naskah Sekar → perbarui `laporan/jadwal.md` + tulis
   `laporan/YYYY-MM-DD-topik-jadwal.md`.
4. Setiap agen selesai tugas → perbarui `kantor-3d/public/status.json`
   (status, tugas terakhir, waktu). Kantor 3D membaca file ini.

Jangan loncat urutan. Sekar tidak boleh menulis naskah sebelum laporan Raka ada.
Lita tidak boleh menjadwalkan sebelum naskah Sekar ada.

## 4. Aturan yang tidak boleh dilanggar

1. **Bahasa kerja: Indonesia.** Semua laporan, naskah, dan status berbahasa Indonesia.
2. **Fakta harus ada sumbernya.** Tulis sumber (nama + tautan) di laporan. Kalau tidak
   ketemu sumbernya, tulis "belum terverifikasi" — jangan mengarang.
3. **Tidak ada posting tanpa persetujuan user.** Agen hanya menyiapkan materi.
   Mengirim, mengunggah, atau mempublikasikan apa pun WAJIB menunggu user bilang ya.
4. **Dilarang menyentuh dompet, kredensial, API key, dan password.** Tidak ada
   transaksi, tidak ada transfer, tidak ada login ke akun apa pun atas nama user.
5. **Izin tetap aktif.** Jangan pernah meminta atau memakai
   `--dangerously-skip-permissions`. Kalau ada aksi yang butuh izin, biarkan
   user menyetujuinya lewat kotak kuning (`ctrl+k`).
6. **Hemat kuota.** Paket gratis kuotanya reset mingguan. Kerjakan yang diminta
   saja; jangan mengulang riset yang sudah ada di `laporan/`.
7. **Semua hasil berupa file.** Laporan, naskah, dan jadwal selalu ditulis ke
   `laporan/` — jangan hanya tampil di chat. Jejak kerja harus bisa dibuka lagi.
8. **Jangan mengubah file agen lain.** Raka hanya menulis laporan riset, Sekar
   hanya naskah, Lita hanya jadwal + `status.json`.
9. **Kalau mentok, berhenti dan laporkan.** Jangan menebak, jangan memutar
   jalan pintas yang melanggar aturan di atas.

## 5. Format laporan

Setiap laporan diawali:

```markdown
# [Jenis] — [Topik] — [Tanggal]

- Agen: [nama]
- Status: selesai / butuh review user
- Sumber: (untuk riset) / Berdasarkan: (untuk naskah/jadwal)
```

Lalu isi. Akhiri dengan "Langkah berikutnya" — satu baris, jelas.

## 6. Format status.json

```json
{
  "updated_at": "2026-11-21T21:30:00+07:00",
  "agents": {
    "raka":  { "status": "idle | bekerja | selesai", "tugas_terakhir": "...", "laporan": "laporan/..." },
    "sekar": { "status": "idle | bekerja | selesai", "tugas_terakhir": "...", "laporan": "laporan/..." },
    "lita":  { "status": "idle | bekerja | selesai", "tugas_terakhir": "...", "laporan": "laporan/..." }
  }
}
```

## 7. Contoh perintah ke manajer

```text
Jalankan tim untuk topik "Hiragana untuk pemula".
```

```text
Raka, riset "makanan khas Osaka" untuk konten hari Kamis.
```

```text
Lita, jadwal minggu ini bentrok tidak?
```
