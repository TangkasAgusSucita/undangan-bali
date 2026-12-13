/*
 * Semua isi undangan ada di file ini.
 * Ganti teks berkurung siku [seperti ini] dengan data asli, lalu simpan.
 * Waktu memakai format tahun-bulan-tanggal dan jam, dengan +08:00 untuk WITA.
 */
window.UNDANGAN = {
  pria: {
    panggilan: 'Nama Pria',
    lengkap: '[Nama Lengkap Pria, Gelar]',
    orangTua: 'Putra dari Bapak [Nama Ayah] dan Ibu [Nama Ibu]',
    alamat: '[Banjar, Desa, Kecamatan, Kabupaten]',
    foto: 'assets/img/mempelai-pria.svg'
  },

  wanita: {
    panggilan: 'Nama Wanita',
    lengkap: '[Nama Lengkap Wanita, Gelar]',
    orangTua: 'Putri dari Bapak [Nama Ayah] dan Ibu [Nama Ibu]',
    alamat: '[Banjar, Desa, Kecamatan, Kabupaten]',
    foto: 'assets/img/mempelai-wanita.svg'
  },

  /* Acara pertama dipakai untuk hitung mundur dan tanggal di sampul. */
  acara: [
    {
      nama: 'Upacara pawiwahan',
      mulai: '2027-03-20T09:00:00+08:00',
      selesai: '2027-03-20T12:00:00+08:00',
      tempat: '[Nama Tempat atau Rumah Mempelai]',
      alamat: '[Jalan, Banjar, Desa, Kecamatan, Kabupaten, Bali]',
      peta: 'https://maps.google.com/?q=Bali'
    },
    {
      nama: 'Resepsi',
      mulai: '2027-03-20T18:00:00+08:00',
      selesai: '2027-03-20T21:00:00+08:00',
      tempat: '[Nama Tempat Resepsi]',
      alamat: '[Jalan, Banjar, Desa, Kecamatan, Kabupaten, Bali]',
      peta: 'https://maps.google.com/?q=Bali'
    }
  ],

  /* Ganti file gambar di folder assets/img, atau arahkan src ke foto Anda. */
  galeri: [
    { src: 'assets/img/gapura.svg', alt: 'Gapura candi bentar yang terbelah dua' },
    { src: 'assets/img/sawah.svg', alt: 'Sawah bertingkat saat matahari terbit' },
    { src: 'assets/img/kamboja.svg', alt: 'Bunga kamboja' },
    { src: 'assets/img/canang.svg', alt: 'Canang sari' },
    { src: 'assets/img/penjor.svg', alt: 'Barisan penjor di jalan desa' },
    { src: 'assets/img/pura.svg', alt: 'Meru bertingkat di pura saat senja' }
  ],

  /* Kosongkan dengan [] bila tidak memakai amplop digital. */
  hadiah: [
    { bank: '[Nama Bank]', nomor: '0000 0000 0000', atasNama: '[Nama Pemilik Rekening]' }
  ],

  /* Nomor WhatsApp keluarga penerima ucapan, diawali 62 tanpa tanda + atau 0. */
  whatsapp: '6281234567890',

  /* Ganti dengan rekaman gamelan Anda sendiri bila ada. */
  musik: 'assets/musik/gamelan.mp3',

  kalimatPembuka:
    'Atas asung kerta wara nugraha Ida Sang Hyang Widhi Wasa, kami bermaksud mengundang ' +
    'Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada upacara pawiwahan kami.',

  kalimatPenutup:
    'Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir ' +
    'dan memberikan doa restu. Atas perhatian dan kehadirannya, kami ucapkan terima kasih.'
};
