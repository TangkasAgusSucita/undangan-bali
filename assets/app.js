(function () {
  'use strict';

  const U = window.UNDANGAN;
  const $ = (id) => document.getElementById(id);
  const ambil = (jalur) => jalur.split('.').reduce((o, k) => (o == null ? o : o[k]), U);
  const judul = U.pria.panggilan + ' & ' + U.wanita.panggilan;
  const utama = $('utama');
  const audio = $('audio');
  const tombolMusik = $('musik');
  const reduksiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- isi dari config ---------- */
  document.title = 'Undangan Pawiwahan ' + judul;
  document.querySelectorAll('[data-isi]').forEach((el) => { el.textContent = ambil(el.dataset.isi) || ''; });
  document.querySelectorAll('[data-src]').forEach((el) => { el.src = ambil(el.dataset.src) || ''; });

  const acara0 = U.acara[0];
  const tanggal = Util.tanggalPanjang(acara0.mulai);
  document.querySelectorAll('[data-tanggal]').forEach((el) => { el.textContent = tanggal; });

  const tamu = Util.namaTamu(location.search);
  if (tamu) {
    document.querySelectorAll('[data-tamu]').forEach((el) => { el.textContent = tamu; });
    $('tamu-sampul').hidden = false;
    $('tamu-isi').hidden = false;
  }

  function buat(tag, kelas, teks) {
    const el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks != null) el.textContent = teks;
    return el;
  }

  /* ---------- acara ---------- */
  U.acara.forEach((a) => {
    const kartu = buat('article', 'acara');
    kartu.append(
      buat('h3', null, a.nama),
      buat('p', 'waktu', Util.tanggalPanjang(a.mulai)),
      buat('p', 'waktu', Util.rentangJam(a.mulai, a.selesai)),
      buat('p', 'tempat', a.tempat),
      buat('p', 'alamat', a.alamat)
    );
    const aksi = buat('div', 'aksi');
    const peta = buat('a', 'tombol', 'Lihat peta');
    peta.href = a.peta;
    peta.target = '_blank';
    peta.rel = 'noopener';
    const kalender = buat('button', 'tombol pinggir', 'Simpan ke kalender');
    kalender.type = 'button';
    kalender.addEventListener('click', () => {
      const berkas = new Blob([Util.buatICS(a, judul)], { type: 'text/calendar;charset=utf-8' });
      const tautan = buat('a');
      tautan.href = URL.createObjectURL(berkas);
      tautan.download = a.nama.toLowerCase().replace(/\s+/g, '-') + '.ics';
      document.body.append(tautan);
      tautan.click();
      tautan.remove();
      setTimeout(() => URL.revokeObjectURL(tautan.href), 1000);
    });
    aksi.append(peta, kalender);
    kartu.append(aksi);
    $('daftar-acara').append(kartu);
  });

  /* ---------- galeri ---------- */
  U.galeri.forEach((g) => {
    const img = buat('img');
    img.src = g.src;
    img.alt = g.alt;
    $('kisi-galeri').append(img);
  });

  /* ---------- hadiah ---------- */
  if (U.hadiah && U.hadiah.length) {
    $('hadiah').hidden = false;
    U.hadiah.forEach((h) => {
      const kartu = buat('div', 'rekening');
      const salin = buat('button', 'tombol pinggir', 'Salin nomor');
      salin.type = 'button';
      salin.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(h.nomor.replace(/\s/g, ''));
          pesan('Nomor rekening disalin');
        } catch (e) {
          pesan('Salin nomor secara manual');
        }
      });
      kartu.append(buat('p', 'bank', h.bank), buat('p', 'nomor', h.nomor), buat('p', null, 'a.n. ' + h.atasNama), salin);
      $('daftar-hadiah').append(kartu);
    });
  } else {
    $('poleng-hadiah').hidden = true;
  }

  /* ---------- hitung mundur ---------- */
  const unit = {};
  document.querySelectorAll('[data-unit]').forEach((el) => { unit[el.dataset.unit] = el; });
  const dua = (n) => String(n).padStart(2, '0');
  const target = Date.parse(acara0.mulai);

  function perbarui() {
    const s = Util.sisaWaktu(target, Date.now());
    unit.hari.textContent = s.hari;
    unit.jam.textContent = dua(s.jam);
    unit.menit.textContent = dua(s.menit);
    unit.detik.textContent = dua(s.detik);
    if (s.selesai) {
      $('hitung-judul').textContent = 'Terima kasih atas doa restu Anda';
      clearInterval(pewaktu);
    }
  }
  const pewaktu = setInterval(perbarui, 1000);
  perbarui();

  /* ---------- toast ---------- */
  let waktuToast;
  function pesan(teks) {
    const el = $('toast');
    el.textContent = teks;
    el.classList.add('tampil');
    clearTimeout(waktuToast);
    waktuToast = setTimeout(() => el.classList.remove('tampil'), 2200);
  }

  /* ---------- musik ---------- */
  audio.src = U.musik;
  audio.addEventListener('error', () => { tombolMusik.hidden = true; });

  function aturMusik(putar) {
    tombolMusik.setAttribute('aria-pressed', String(putar));
    tombolMusik.setAttribute('aria-label', putar ? 'Jeda musik' : 'Putar musik');
  }
  tombolMusik.addEventListener('click', () => {
    if (audio.paused) audio.play().then(() => aturMusik(true)).catch(() => aturMusik(false));
    else { audio.pause(); aturMusik(false); }
  });

  /* ---------- buka undangan ---------- */
  utama.inert = true;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  $('buka').addEventListener('click', () => {
    audio.play().then(() => aturMusik(true)).catch(() => aturMusik(false));
    tombolMusik.hidden = false;
    utama.inert = false;
    window.scrollTo(0, 0);
    document.body.classList.add('terbuka');
    const selesai = () => {
      $('sampul').hidden = true;
      document.body.classList.remove('terkunci');
      $('pembuka').querySelector('h2').setAttribute('tabindex', '-1');
      $('pembuka').querySelector('h2').focus({ preventScroll: true });
    };
    if (reduksiGerak) selesai();
    else setTimeout(selesai, 2700);
  });

  /* ---------- formulir ucapan ---------- */
  const form = $('form-ucapan');
  const salah = (id, teks) => {
    $('e-' + id).textContent = teks;
    $(id).setAttribute('aria-invalid', teks ? 'true' : 'false');
  };

  form.addEventListener('input', (e) => { if (e.target.id === 'nama' || e.target.id === 'jumlah') salah(e.target.id, ''); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = form.elements.nama.value.trim();
    const jumlah = Number(form.elements.jumlah.value);
    salah('nama', nama ? '' : 'Isi nama Anda.');
    const jumlahValid = Number.isInteger(jumlah) && jumlah >= 1 && jumlah <= 10;
    salah('jumlah', jumlahValid ? '' : 'Jumlah tamu antara 1 dan 10 orang.');
    if (!nama) return form.elements.nama.focus();
    if (!jumlahValid) return form.elements.jumlah.focus();

    const teks = Util.pesanWA({
      nama, jumlah,
      hadir: form.elements.hadir.value,
      ucapan: form.elements.ucapan.value.trim()
    }, judul);
    window.open(Util.tautanWA(U.whatsapp, teks), '_blank', 'noopener');
  });
})();
