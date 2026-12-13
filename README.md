# Undangan pernikahan Bali

Undangan pernikahan digital bernuansa Bali: sampul gerbang candi bentar yang terbelah saat dibuka, musik gamelan latar, hitung mundur, rangkaian acara, galeri, amplop digital, dan konfirmasi kehadiran lewat WhatsApp. Dibuat dengan HTML, CSS, dan JavaScript tanpa framework.

Semua nama, tanggal, dan alamat di sini masih placeholder.

## Mengganti isi undangan

Buka `assets/config.js`, ganti teks berkurung siku `[seperti ini]`, lalu simpan. Di file itu Anda bisa mengubah:

- nama, orang tua, dan alamat kedua mempelai
- tanggal, jam, tempat, dan tautan peta tiap acara (tanggal tampil dan hitung mundur otomatis menyesuaikan)
- daftar foto galeri dan rekening amplop digital (kosongkan dengan `[]` bila tidak dipakai)
- nomor WhatsApp penerima konfirmasi, diawali `62`
- kalimat pembuka dan penutup

Format waktu: `2027-03-20T09:00:00+08:00` (tahun-bulan-tanggal, jam, lalu `+08:00` untuk WITA).

## Mengganti gambar

Gambar saat ini berupa ilustrasi vektor bertema Bali di `assets/img`. Ganti dengan foto Anda dengan salah satu cara:

- timpa file dengan nama yang sama, atau
- ubah alamat `src` atau `foto` di `assets/config.js` ke berkas baru, misalnya `assets/img/foto-1.jpg`

Foto mempelai sebaiknya persegi. Kompres foto ke di bawah 300 KB agar cepat dibuka di ponsel.

## Mengganti musik

Berkas `assets/musik/gamelan.mp3` adalah loop gamelan buatan sintesis komputer, bukan rekaman asli. Ganti dengan rekaman gamelan yang Anda punya haknya, lalu sesuaikan `musik` di `assets/config.js`. Musik baru berbunyi setelah tamu menekan **Buka undangan**, karena browser tidak mengizinkan suara otomatis.

## Nama tamu pada tautan

Tambahkan `?to=` di ujung alamat untuk menampilkan nama tamu di sampul:

```
https://tangkasagussucita.github.io/undangan-bali/?to=Bapak+I+Wayan+Sudra
```

Gunakan tanda `+` sebagai pengganti spasi.

## Menayangkan lewat GitHub Pages

1. Buka **Settings → Pages** di repository ini.
2. Pilih **Deploy from a branch**, lalu branch **main** dan folder **/ (root)**.
3. Klik **Save**, dan biarkan **Custom domain** kosong.

## Pengujian

Memerlukan Node.js 18 atau lebih baru.

```bash
npm test
```

## Batasan

- Konfirmasi dan ucapan dikirim lewat WhatsApp. Tidak ada basis data, jadi daftar ucapan tidak tampil di halaman.
- Simpan data pribadi secukupnya di halaman publik, misalnya alamat rumah lengkap.

## Struktur

```
index.html            Halaman undangan
assets/config.js      Semua isi yang perlu diganti
assets/util.js        Hitung mundur, kalender, dan pesan WhatsApp
assets/app.js         Interaksi halaman
assets/style.css      Tampilan
assets/img/           Ilustrasi dan foto
assets/musik/         Musik latar
tests/                Pengujian
```
