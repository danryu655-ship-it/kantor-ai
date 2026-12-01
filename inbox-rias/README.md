# Inbox Rias — Kantor 3D

Perintah dari Kantor 3D yang ditujukan ke Rias (Muse di muse.ai) masuk ke sini,
karena Muse tidak punya webhook masuk. Bridge di laptop menulis perintah ke
`commands.jsonl`, Rias mengecek file ini tiap 5 menit lewat cron, mengerjakan
perintahnya, menjawab di chat, lalu menandai perintah itu selesai di file ini.

## Format `commands.jsonl`

Satu objek JSON per baris, tanpa komentar:

```json
{"id":"20261201-135500-a1b2c3","created_at_wib":"2026-12-01T13:55:00+07:00","source":"kantor-3d","agent":"muse","route":"muse","text":"Buatkan naskah Kaidan Teke Teke","tunnel_url":"https://fifty-crabs-stare.loca.lt","status":"pending","result":"","processed_at_wib":""}
```

- `id`: unik, dibuat bridge (`YYYYMMDD-HHMMSS-` + 6 hex acak).
- `agent`: selalu `"muse"` di file ini. Perintah Antigravity TIDAK masuk sini —
  bridge menjalankannya lokal di laptop seperti biasa.
- `route`: nilai dari UI v2 (`auto`/`muse`/`antigravity`/`both`), info saja.
- `tunnel_url`: URL tunnel publik bridge saat perintah dikirim, boleh kosong.
  Kalau terisi, Rias mencoba POST hasil kembali ke `{tunnel_url}/agent-event`
  (best-effort; kalau tunnel mati / butuh token yang Rias tidak punya, dilewati).
- `status`: `pending` -> `working` -> `done` | `failed`.
- `result`: ringkasan hasil (maks ~200 karakter) yang diisi Rias saat selesai.
- `processed_at_wib`: diisi Rias saat selesai.

## Aturan

- Bridge hanya MENAMBAH baris baru (append). Jangan menulis ulang file dari bridge.
- Rias hanya mengubah `status`/`result`/`processed_at_wib` baris yang diprosesnya,
  maksimal 3 perintah pending per run cron, tertua dulu.
- Jangan taruh secret, password, API key, atau token di file ini. File ini ada
  di repo publik.
- Perintah yang sudah `done`/`failed` tidak diproses ulang.
