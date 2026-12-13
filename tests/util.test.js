const test = require('node:test');
const assert = require('node:assert/strict');
const Util = require('../assets/util.js');

test('sisa waktu dihitung dalam hari, jam, menit, detik', () => {
  const s = Util.sisaWaktu(Date.parse('2027-03-20T09:00:00+08:00'), Date.parse('2027-03-19T07:58:50+08:00'));
  assert.deepEqual(s, { hari: 1, jam: 1, menit: 1, detik: 10, selesai: false });
});

test('sisa waktu berhenti di nol setelah hari acara', () => {
  const s = Util.sisaWaktu(1000, 5000);
  assert.equal(s.selesai, true);
  assert.equal(s.hari + s.jam + s.menit + s.detik, 0);
});

test('nama tamu dibaca dari parameter to dan dibersihkan', () => {
  assert.equal(Util.namaTamu('?to=Bapak+I+Wayan+Sudra'), 'Bapak I Wayan Sudra');
  assert.equal(Util.namaTamu('?to=%20%20Ibu%20%20Ayu%20'), 'Ibu Ayu');
  assert.equal(Util.namaTamu(''), '');
  assert.equal(Util.namaTamu('?to=' + 'a'.repeat(200)).length, 60);
  assert.equal(Util.namaTamu('?to=%00%07A'), 'A');
});

test('nama tamu berisi markup tetap berupa teks biasa', () => {
  assert.equal(Util.namaTamu('?to=%3Cimg+src%3Dx+onerror%3Dalert(1)%3E'), '<img src=x onerror=alert(1)>');
});

test('tanggal dan jam memakai zona WITA', () => {
  assert.equal(Util.tanggalPanjang('2027-03-20T09:00:00+08:00'), 'Sabtu, 20 Maret 2027');
  assert.equal(Util.jam('2027-03-20T09:00:00+08:00'), '09.00');
  assert.equal(Util.jam('2027-03-20T01:00:00Z'), '09.00');
  assert.equal(Util.rentangJam('2027-03-20T09:00:00+08:00', '2027-03-20T12:00:00+08:00'), '09.00 sampai 12.00 WITA');
  assert.equal(Util.rentangJam('2027-03-20T09:00:00+08:00'), '09.00 WITA sampai selesai');
});

test('berkas kalender memakai UTC dan karakter khusus di-escape', () => {
  const ics = Util.buatICS({
    nama: 'Resepsi', mulai: '2027-03-20T18:00:00+08:00', selesai: '2027-03-20T21:00:00+08:00',
    tempat: 'Gedung A; Lt. 2', alamat: 'Jl. Contoh, Denpasar'
  }, 'Nama Pria & Nama Wanita', '2026-12-14T00:00:00Z');
  assert.match(ics, /DTSTART:20270320T100000Z\r\n/);
  assert.match(ics, /DTEND:20270320T130000Z\r\n/);
  assert.match(ics, /LOCATION:Gedung A\\; Lt\. 2\\, Jl\. Contoh\\, Denpasar\r\n/);
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n') && ics.endsWith('END:VCALENDAR\r\n'));
});

test('pesan WhatsApp lengkap dan tautan hanya berisi angka nomor', () => {
  const pesan = Util.pesanWA({ nama: 'Ayu', hadir: 'hadir', jumlah: 2, ucapan: 'Selamat' }, 'A & B');
  assert.match(pesan, /Saya Ayu\./);
  assert.match(pesan, /Kehadiran: Hadir/);
  assert.match(pesan, /Untuk pawiwahan A & B\./);
  const url = Util.tautanWA('+62 812-3456-7890', 'Halo & salam');
  assert.equal(url, 'https://wa.me/6281234567890?text=Halo%20%26%20salam');
});
