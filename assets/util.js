/* Fungsi murni untuk undangan: mudah diuji tanpa browser. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Util = api;
})(this, function () {
  'use strict';

  const ZONA = 'Asia/Makassar';

  /** Selisih waktu menuju target, dalam hari, jam, menit, detik. */
  function sisaWaktu(targetMs, sekarangMs) {
    const selisih = targetMs - sekarangMs;
    if (!(selisih > 0)) return { hari: 0, jam: 0, menit: 0, detik: 0, selesai: true };
    const total = Math.floor(selisih / 1000);
    return {
      hari: Math.floor(total / 86400),
      jam: Math.floor((total % 86400) / 3600),
      menit: Math.floor((total % 3600) / 60),
      detik: total % 60,
      selesai: false
    };
  }

  /** Nama tamu dari ?to=Nama+Tamu, dibatasi 60 karakter, tanpa kontrol. */
  function namaTamu(search) {
    const nilai = new URLSearchParams(search || '').get('to') || '';
    return nilai.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
  }

  function tanggalPanjang(iso) {
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: ZONA
    }).format(new Date(iso));
  }

  function jam(iso) {
    return new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: ZONA
    }).format(new Date(iso));
  }

  function rentangJam(mulai, selesai) {
    return selesai ? jam(mulai) + ' sampai ' + jam(selesai) + ' WITA' : jam(mulai) + ' WITA sampai selesai';
  }

  const utc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const esc = (t) => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

  /** Berkas kalender (.ics) untuk satu acara. */
  function buatICS(acara, judul, sekarang) {
    const baris = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Undangan Bali//ID', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:' + utc(acara.mulai) + '@undangan-bali',
      'DTSTAMP:' + utc(sekarang || new Date().toISOString()),
      'DTSTART:' + utc(acara.mulai),
      'DTEND:' + utc(acara.selesai || acara.mulai),
      'SUMMARY:' + esc(acara.nama + ' ' + judul),
      'LOCATION:' + esc(acara.tempat + ', ' + acara.alamat),
      'END:VEVENT', 'END:VCALENDAR'
    ];
    return baris.join('\r\n') + '\r\n';
  }

  const KEHADIRAN = { hadir: 'Hadir', tidak: 'Tidak dapat hadir', ragu: 'Belum pasti' };

  function pesanWA(isi, judul) {
    return [
      'Om Swastyastu,',
      'Saya ' + isi.nama + '.',
      'Kehadiran: ' + (KEHADIRAN[isi.hadir] || KEHADIRAN.ragu),
      'Jumlah tamu: ' + isi.jumlah,
      'Ucapan: ' + (isi.ucapan || '-'),
      '',
      'Untuk pawiwahan ' + judul + '.'
    ].join('\n');
  }

  function tautanWA(nomor, pesan) {
    return 'https://wa.me/' + String(nomor).replace(/\D/g, '') + '?text=' + encodeURIComponent(pesan);
  }

  return { sisaWaktu, namaTamu, tanggalPanjang, jam, rentangJam, buatICS, pesanWA, tautanWA };
});
