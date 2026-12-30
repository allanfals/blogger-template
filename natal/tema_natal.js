/* js/tema_natal.js â€” hiasan Natal & Tahun Baru HaWe.
   Hanya menambah elemen hiasan; tidak mengubah formulir, tautan, data, atau skrip halaman. */
(function () {
  'use strict';
  var N = window.TEMA_NATAL, akar = document.documentElement;
  if (!N) return;
  try { mulai(); } catch (e) { /* hiasan gagal: halaman tetap berjalan seperti biasa */ }

  function buat(tag, kelas, isi) { var e = document.createElement(tag); if (kelas) e.className = kelas; if (isi) e.innerHTML = isi; return e; }
  function acak(a, b) { return a + Math.random() * (b - a); }

  function mulai() {
    var HP = window.matchMedia('(pointer:coarse)').matches || window.innerWidth < 768;
    var beranda = N.halaman === 'beranda', baru = N.fase === 'tahunbaru';
    var simpan = null; try { simpan = localStorage.getItem('hawe_natal_gerak'); } catch (e) {}
    var gerak = simpan ? simpan === 'ya' : !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    akar.classList.toggle('nt-diam', !gerak);
    var pendengar = [];                       // dipanggil saat animasi dihentikan / diputar

    /* â”€â”€ Untaian lampu di bawah menu â”€â”€ */
    var kepala = document.getElementById('main-header') || document.getElementById('hy-header');
    if (kepala) {
      var warna = ['#ffd36b', '#ff5b4f', '#6fc3ff', '#74e09a'], L = 1920, s = '', jr = 160;
      for (var x = 0; x < L; x += jr) {
        s += '<path d="M' + x + ' 0Q' + (x + jr / 2) + ' 24 ' + (x + jr) + ' 0" fill="none" stroke="#1d3b2c" stroke-width="1.6"/>';
      }
      for (var i = 0; i < L / 40; i++) {
        var t = ((i * 40 + 20) % jr) / jr, y = 48 * t * (1 - t), w = warna[i % 4];
        s += '<g class="b" transform="translate(' + (i * 40 + 20) + ' ' + y.toFixed(1) + ')"><circle cy="9" r="9" fill="' + w + '" opacity=".22"/><rect x="-2" width="4" height="4" rx="1" fill="#1d3b2c"/><path d="M0 3.5c3.6 1.500 4.300 6.500 0 11.500c-4.300-5-3.600-10 0-11.500z" fill="' + w + '"/></g>';
      }
      kepala.appendChild(buat('div', 'nt-lampu', '<svg width="' + L + '" height="30" viewBox="0 0 ' + L + ' 30" aria-hidden="true">' + s + '</svg>'));
    }

    /* â”€â”€ Bagian judul halaman (hero) â”€â”€ */
    var hero = beranda ? document.querySelector('body > section') : document.querySelector('section.hy-hero, body > section[class*="bg-[#0C1A30]"], body > section.bg-slate-900, body > div.overflow-hidden[class*="bg-[#0C1A30]"]');
    var lapis = null;
    if (hero) {
      lapis = buat('div', 'nt-lapis'); lapis.setAttribute('aria-hidden', 'true');
      var rendah = hero.classList.contains('hy-hero') || hero.tagName === 'DIV';
      lapis.style.zIndex = beranda ? 1 : rendah ? 5 : 15;     // selalu di belakang tulisan
      lapis.appendChild(buat('div', 'nt-langit'));
      var sudut = '<svg viewBox="-10 -10 20 20"><path d="M0-10C.8-2.200 2.200-.8 10 0 2.200.8.8 2.200 0 10-.8 2.200-2.200.8-10 0-2.200-.8-.8-2.200 0-10z" fill="currentColor"/></svg>';
      [[7, 15, 20], [31, 11, 14], [46, 24, 22], [63, 13, 16], [82, 19, 24], [93, 34, 14], [3, 40, 12]].forEach(function (p, i) {
        var b = buat('span', 'nt-kedip', sudut); b.style.cssText = 'left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + 'px;animation-delay:-' + (i * .73).toFixed(2) + 's'; lapis.appendChild(b);
      });
      if (baru) kembangApi(lapis);
      if (beranda) lapis.insertAdjacentHTML('beforeend', bukit()); else lapis.insertAdjacentHTML('beforeend', hutan());
      kereta(lapis);
      if (beranda) hero.insertBefore(lapis, hero.children[1] || null); else hero.appendChild(lapis);
    }
    if (beranda && hero) isiBeranda(hero);

    salju();
    tombol();

    /* â”€â”€ Pemandangan â”€â”€ */
    function cemara(x, y, t, a, b) {
      var l = t * .27, h = '', i;
      for (i = 0; i < 3; i++) { var yy = y - t * (.3 * i), ll = l * (1 - i * .24), tt = t * .46; h += '<path d="M' + x + ' ' + (yy - tt).toFixed(1) + 'L' + (x + ll).toFixed(1) + ' ' + yy.toFixed(1) + 'Q' + x + ' ' + (yy - t * .05).toFixed(1) + ' ' + (x - ll).toFixed(1) + ' ' + yy.toFixed(1) + 'z" fill="' + a + '"/><path d="M' + x + ' ' + (yy - tt).toFixed(1) + 'L' + (x + ll * .46).toFixed(1) + ' ' + (yy - tt * .54).toFixed(1) + 'Q' + x + ' ' + (yy - tt * .3).toFixed(1) + ' ' + (x - ll * .46).toFixed(1) + ' ' + (yy - tt * .54).toFixed(1) + 'z" fill="' + b + '"/>'; }
      return h;
    }
    function bukit() {
      var s = '<svg class="nt-bukit" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice"><path d="M0 170C180 90 330 120 520 165S900 60 1120 95s240 60 320 40V400H0z" fill="#3f6d99"/>';
      [[34, 172, 92], [88, 160, 62], [588, 180, 74], [1296, 104, 60], [1345, 100, 92], [1404, 104, 70]].forEach(function (p) { s += cemara(p[0], p[1], p[2], '#234f78', '#7ea6c8'); });
      s += '<path d="M0 250C220 190 420 215 640 235S1040 110 1440 150V400H0z" fill="#8fb2ce"/>';
      [[12, 262, 120], [610, 246, 92], [1424, 176, 104]].forEach(function (p) { s += cemara(p[0], p[1], p[2], '#2c6157', '#dfeaf4'); });
      return s + '<path d="M0 325C260 268 520 300 760 302S1180 205 1440 240V400H0z" fill="#d3e2ee"/></svg>';
    }
    function hutan() {
      var s = '<svg class="nt-hutan" viewBox="0 0 1440 118" preserveAspectRatio="xMidYMax slice">', i;
      for (i = 0; i < 30; i++) s += cemara(i * 50 + (i % 3) * 9, 112 + (i % 2) * 4, 52 + (i * 37 % 46), i % 2 ? '#1d4a63' : '#173a57', '#7fa3c2');
      return s + '</svg>';
    }

    /* â”€â”€ Santa terbang bersama rusa â”€â”€ */
    function kereta(induk) {
      var k = buat('div', 'nt-kereta nt-tetap', '<i></i>'), tunda; induk.appendChild(k);
      function terbang() { clearTimeout(tunda); if (!gerak) return; k.classList.remove('terbang'); void k.offsetWidth; k.classList.add('terbang'); }
      k.addEventListener('animationend', function (e) { if (e.target === k) { k.classList.remove('terbang'); tunda = setTimeout(terbang, beranda ? 9000 : 16000); } });
      pendengar.push(function (g) { clearTimeout(tunda); k.classList.remove('terbang'); if (g) terbang(); });
      tunda = setTimeout(terbang, 1200);
    }

    /* â”€â”€ Beranda: ucapan, pohon 3D â”€â”€ */
    function isiBeranda(h) {
      h.insertAdjacentHTML('beforeend', '<svg class="nt-depan" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 62C240 8 470 96 760 58S1220 22 1440 70V150H0z" fill="#fff" opacity=".75"/><path d="M0 96C300 44 560 122 860 92S1260 66 1440 104V150H0z" fill="#F7F1E3"/></svg>');
      var j = h.querySelector('h1');
      if (j) {
        var u = buat('div', 'nt-ucapan'), th = +N.tahun;
        u.innerHTML = baru
          ? '<b>Selamat Tahun Baru ' + th + '</b><p>â€œAjarlah kami menghitung hari-hari kami sedemikian, hingga kami beroleh hati yang bijaksana.â€ <cite>Mazmur 90:12</cite></p>'
          : '<b>Selamat Natal ' + (th - 1) + '</b><p>â€œHari ini telah lahir bagimu Juruselamat, yaitu Kristus, Tuhan, di kota Daud.â€ <cite>Lukas 2:11</cite></p>';
        j.insertAdjacentElement('afterend', u);
        if (!baru && N.sisa > 0 && N.sisa < 6 * 86400) hitungMundur(u, th);
      }
      var g = h.querySelector('img[src*="ilustrasi_hagios2"]'); if (!g) return;
      g.insertAdjacentElement('afterend', buat('div', 'nt-gundukan'));
      var w = buat('div', 'nt-pohon'); w.setAttribute('role', 'img'); w.setAttribute('aria-label', 'Pohon Natal dengan Santa, rusa, dan kado');
      var c = new Image(); c.alt = ''; c.src = 'image/natal/pohon_' + (baru ? 'tahunbaru' : 'natal') + '.webp'; w.appendChild(c);
      g.parentNode.appendChild(w);
      var hemat = (navigator.connection && navigator.connection.saveData) || (navigator.deviceMemory && navigator.deviceMemory < 2);
      if (!N.pohon || hemat) return;          // HP lama / mode hemat data: cukup gambar pohon
      function muat() {
        var s = document.createElement('script'); s.src = N.pohon; s.async = true;
        s.onload = function () {
          try {
            var p = window.PohonNatal.pasang(w, { gerak: gerak, ringan: HP, tahun: baru ? N.tahun : '',
              siap: function () { w.classList.add('siap'); }, gagal: function () { w.classList.remove('siap'); } });
            pendengar.push(p.gerak);
          } catch (e) { w.classList.remove('siap'); var k = w.querySelector('canvas'); if (k) k.remove(); }
        };
        document.head.appendChild(s);
      }
      // dimuat sesudah halaman selesai agar beranda tetap cepat terbuka
      if (document.readyState === 'complete') setTimeout(muat, 200); else window.addEventListener('load', function () { setTimeout(muat, 200); });
    }
    function hitungMundur(u, th) {
      var e = buat('div', 'nt-hitung'), akhir = Date.now() + N.sisa * 1000; u.appendChild(e);
      function tik() {
        var d = Math.max(0, Math.round((akhir - Date.now()) / 1000));
        if (d <= 0) { e.innerHTML = '<strong>Selamat Tahun Baru ' + th + '</strong>'; if (lapis && gerak) kembangApi(lapis); return; }
        var h = Math.floor(d / 86400), j = Math.floor(d % 86400 / 3600), m = Math.floor(d % 3600 / 60);
        e.innerHTML = 'Menuju ' + th + ': <strong>' + (h ? h + ' hari ' : '') + (h || j ? j + ' jam ' : '') + m + ' menit' + (h ? '' : ' ' + d % 60 + ' detik') + '</strong>';
        setTimeout(tik, 1000);
      }
      tik();
    }

    /* â”€â”€ Salju â”€â”€ */
    function salju() {
      var kv = buat('canvas', 'nt-salju'); kv.setAttribute('aria-hidden', 'true'); document.body.appendChild(kv);
      var c = kv.getContext('2d'), l, t, raf = 0, lalu = 0, bt = [], rapat = 1;
      var data = N.halaman === 'keuangan' || N.halaman === 'pemetaan' || N.halaman === 'keuangan_pemuda';
      var sp = [0, 1].map(function (tajam) {
        var k = document.createElement('canvas'); k.width = k.height = 48; var x = k.getContext('2d');
        if (tajam) { x.strokeStyle = 'rgba(120,154,190,.55)'; gambarKristal(x, 5); x.strokeStyle = '#fff'; gambarKristal(x, 3); }
        else { var g = x.createRadialGradient(24, 24, 0, 24, 24, 22); g.addColorStop(0, '#fff'); g.addColorStop(.5, 'rgba(255,255,255,.95)'); g.addColorStop(.72, 'rgba(168,194,220,.5)'); g.addColorStop(1, 'rgba(168,194,220,0)'); x.fillStyle = g; x.fillRect(0, 0, 48, 48); }
        return k;
      });
      function gambarKristal(x, tb) { x.save(); x.translate(24, 24); x.lineWidth = tb; x.lineCap = 'round'; for (var i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -19); x.moveTo(-5, -16); x.lineTo(0, -11); x.lineTo(5, -16); x.stroke(); x.rotate(Math.PI / 3); } x.restore(); }
      function butir(atas) { var d = Math.random(); return { x: Math.random(), y: atas ? -.05 : Math.random(), r: 2 + d * d * 6, v: .035 + d * .06, f: Math.random() * 6.3, a: .55 + Math.random() * .45, k: d > .62 && Math.random() < .55 ? 1 : 0, p: Math.random() * 6 }; }
      function ukur() { l = window.innerWidth; t = window.innerHeight; var d = Math.min(window.devicePixelRatio || 1, 1.5); kv.width = l * d; kv.height = t * d; c.setTransform(d, 0, 0, d, 0, 0); var n = Math.round(Math.min(HP ? 46 : 110, l * t / 9000)); while (bt.length < n) bt.push(butir()); bt.length = n; }
      function putar(w) {
        raf = 0; if (!gerak || document.hidden) return;
        var dt = Math.min(.06, (w - lalu) / 1000); if (HP && dt < .028) { minta(); return; } lalu = w;
        // di bawah bagian judul salju menipis agar tulisan tetap mudah dibaca
        var batas = hero ? hero.offsetTop + hero.offsetHeight * .75 : 200, sasaran = window.scrollY < batas ? 1 : (data ? 0 : .22);
        rapat += (sasaran - rapat) * Math.min(1, dt * 2.5); c.clearRect(0, 0, l, t);
        var n = Math.round(bt.length * rapat), i, b;
        for (i = 0; i < n; i++) { b = bt[i]; b.y += b.v * dt * 1.35; b.f += dt; if (b.y > 1.04) bt[i] = b = butir(true);
          var x = b.x * l + Math.sin(b.f * .8 + b.p) * 26, y = b.y * t, kr = b.k && rapat > .5, u = kr ? b.r * 2.2 : b.r * 1.25; c.globalAlpha = b.a;
          if (kr) { c.save(); c.translate(x, y); c.rotate(b.f * .4); c.drawImage(sp[1], -u / 2, -u / 2, u, u); c.restore(); } else c.drawImage(sp[0], x - u / 2, y - u / 2, u, u); }
        minta();
      }
      function minta() { if (!raf) raf = requestAnimationFrame(putar); }
      ukur(); window.addEventListener('resize', ukur); document.addEventListener('visibilitychange', function () { lalu = performance.now(); minta(); });
      pendengar.push(function (g) { if (g) { lalu = performance.now(); minta(); } else c.clearRect(0, 0, l, t); }); minta();
    }

    /* â”€â”€ Kembang api (mulai 1 Januari) â”€â”€ */
    function kembangApi(induk) {
      var kv = buat('canvas', 'nt-kembang'); induk.appendChild(kv);
      var c = kv.getContext('2d'), l = 0, t = 0, bn = [], raf = 0, lalu = 0, nanti = .4, W = ['#ffd36b', '#ff6f61', '#7cc8ff', '#8ff0b0', '#ffffff'];
      function ukur() { l = kv.width = induk.clientWidth || window.innerWidth; t = kv.height = induk.clientHeight || 400; }
      function letus() { var x = acak(.08, .95) * l, y = acak(.1, .38) * t, w = W[Math.random() * 5 | 0], n = HP ? 34 : 56, j = acak(70, 130) * (HP ? .7 : 1); for (var i = 0; i < n; i++) { var a = i / n * 6.283, q = j * (i % 2 ? 1 : .62); bn.push({ x: x, y: y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, u: 0, m: acak(1.2, 1.9), w: i % 2 ? w : '#fff3cf' }); } }
      function putar(w) {
        raf = 0; if (!gerak || document.hidden) return; var dt = Math.min(.05, (w - lalu) / 1000); lalu = w;
        if (hero.getBoundingClientRect().bottom > 0) {
          if ((nanti -= dt) < 0) { letus(); nanti = acak(.9, 2.6); }
          c.clearRect(0, 0, l, t); c.lineCap = 'round';
          bn = bn.filter(function (p) { p.u += dt; if (p.u > p.m) return false; var k = Math.pow(.32, dt); p.vx *= k; p.vy = p.vy * k + 32 * dt; p.x += p.vx * dt; p.y += p.vy * dt; c.globalAlpha = Math.pow(1 - p.u / p.m, .8); c.strokeStyle = p.w; c.lineWidth = 2; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.vx * .09, p.y - p.vy * .09); c.stroke(); return true; });
        }
        raf = requestAnimationFrame(putar);
      }
      function jalan() { lalu = performance.now(); if (!raf) raf = requestAnimationFrame(putar); }
      setTimeout(function () { ukur(); jalan(); }, 60); window.addEventListener('resize', ukur); document.addEventListener('visibilitychange', jalan);
      pendengar.push(function (g) { bn = []; c.clearRect(0, 0, l, t); if (g) jalan(); });
    }

    /* â”€â”€ Tombol hentikan / putar â”€â”€ */
    function tombol() {
      var b = buat('button', 'nt-tombol', '<svg class="henti" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2.500v19M3.800 7.250l16.400 9.500M20.200 7.250l-16.400 9.500M9.500 4.200 12 6.500l2.500-2.300M9.500 19.800 12 17.500l2.500 2.300"/></svg><svg class="main" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a1 1 0 0 0 1.530.850l10.700-6.800a1 1 0 0 0 0-1.700L9.530 4.350A1 1 0 0 0 8 5.200z"/></svg>');
      b.type = 'button';
      function label() { var s = gerak ? 'Hentikan animasi Natal' : 'Putar animasi Natal'; b.title = s; b.setAttribute('aria-label', s); }
      label(); document.body.appendChild(b);
      b.addEventListener('click', function () { gerak = !gerak; akar.classList.toggle('nt-diam', !gerak); try { localStorage.setItem('hawe_natal_gerak', gerak ? 'ya' : 'tidak'); } catch (e) {} label(); pendengar.forEach(function (f) { f(gerak); }); });
    }
  }
})();
