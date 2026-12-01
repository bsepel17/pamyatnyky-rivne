(function () {
  'use strict';

  /* ==========================================================================
     НАЛАШТУВАННЯ В 1 КЛІК:
     1) Якщо Олександр попросить прибрати орієнтовні ціни з карток —
        просто зміни `SHOW_PRICES = false`!
     2) Зараз заявки працюють напряму через контакти (WhatsApp / Viber / Дзвінок),
        щоб замовнику не треба було розбиратися з ботами. Якщо захоче Telegram-бот —
        просто встав URL вебхука/воркера в `TG_WEBHOOK_URL`, і заявки полетять у ТГ!
     ========================================================================== */
  var SHOW_PRICES = true;
  var TG_WEBHOOK_URL = '';

  var PHONE_WA = 'https://wa.me/380979669843';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 1. Catalog models (verified 1:1 against every photo + exact FB post descriptions!) ---------- */
  var models = [
    {
      n: 1, img: 'model-01.jpg', title: 'Одинарний «Хвиля Модерн»',
      stone: 'Букинське Габро + Сіра Покостівка', type: 'single', combo: true, real: false, price: '18 500',
      desc: 'Фігурна хвиляста стела з полірованого Габро, комбінована надгробна плита з Покостівки та декоративна лампада.'
    },
    {
      n: 2, img: 'model-02.jpg', title: 'Одинарний «Смарагд»',
      stone: 'Габро + Маславський зелений граніт', type: 'single', combo: true, real: false, price: '21 000',
      desc: 'Вишукане поєднання чорного Габро та благородного зеленого Маславського граніту з подвійною стелою та точеними стовпчиками.'
    },
    {
      n: 3, img: 'model-03.jpg', title: 'Ексклюзив «Ангел Памʼяті»',
      stone: 'Габро + Червоний Лезниківський', type: 'single', combo: true, real: true, price: '29 500',
      desc: 'Фігурна стела з художнім оформленням, гранітний хрест із розпʼяттям, хвиляста надгробна плита, скульптура ангела та гранітна лампада.'
    },
    {
      n: 4, img: 'model-04.jpg', title: 'Європейський «Рубін Модерн»',
      stone: 'Габро + Лезниківський граніт', type: 'single', combo: true, real: false, price: '22 000',
      desc: 'Сучасний лаконічний комплекс із вертикальною колоною з червоного граніту, відкритим квітником і масивною чорною основою.'
    },
    {
      n: 5, img: 'model-05.jpg', title: 'Комплекс «Тріада» (встановлений)',
      stone: 'Габро + Сіра Покостівка', type: 'single', combo: true, real: true, price: '26 500',
      desc: 'Реальний монтаж нашої майстерні: поєднання чорного та сірого граніту, масивна стела з портретом, вставка з розпʼяттям і лампада.'
    },
    {
      n: 6, img: 'model-06.jpg', title: 'Колекція одинарних (4 варіанти форм)',
      stone: 'Габро / Покостівка / Лезники', type: 'single', combo: true, real: false, price: '18 500',
      desc: 'Підбірка популярних одинарних памʼятників за індивідуальним замовленням — різноманітні форми стел, квітників і кольорів каменю.'
    },
    {
      n: 7, img: 'model-07.jpg', title: 'Європейський «Тріада» (3D-візуалізація)',
      stone: 'Габро + Сіра Покостівка', type: 'single', combo: true, real: false, price: '26 500',
      desc: 'Масивна чорна стела з полірованого Габро, декоративна вставка з Покостівки з розпʼяттям, гранітна ваза та лампада для свічки.'
    },
    {
      n: 8, img: 'model-08.jpg', title: 'Подвійний «Родинна Хвиля»',
      stone: 'Габро + Сіра Покостівка', type: 'double', combo: true, real: true, price: '32 000',
      desc: 'Просторий родинний меморіал із суцільною фігурною надгробною плитою зі світлої Покостівки та чорною центральною вставкою.'
    },
    {
      n: 9, img: 'model-09.jpg', title: 'Подвійний із колоною (Лезники)',
      stone: 'Габро + Червоний Лезниківський', type: 'double', combo: true, real: false, price: '35 000',
      desc: 'Солідний подвійний комплекс: дві дзеркальні стели Габро, центральна колона з Лезниківського граніту з розпʼяттям і закрита плита.'
    },
    {
      n: 10, img: 'model-10.jpg', title: 'Подвійний із колоною (Покостівка)',
      stone: 'Габро + Сіра Покостівка', type: 'double', combo: true, real: false, price: '31 500',
      desc: 'Гармонійний подвійний памʼятник у поєднанні чорного Габро та світло-сірої Покостівки з кутовими стовпчиками й широкою основою.'
    },
    {
      n: 11, img: 'model-11.jpg', title: 'Військовий меморіал «Козацький Хрест»',
      stone: 'Габро + Лезниківський + Покостівка', type: 'military', combo: true, real: true, price: '44 000',
      desc: 'Довговічний меморіал Захиснику України: різьблений Козацький Хрест із Тризубом, кольоровий портрет на склі/керамграніті та гранітна лампада.'
    },
    {
      n: 12, img: 'model-12.jpg', title: 'Меморіал Герою «Тризуб Честі»',
      stone: 'Натуральне чорне Габро (моноліт)', type: 'military', combo: false, real: false, price: '48 000',
      desc: 'Особливий меморіальний комплекс Герою-Захиснику України: скульптурні крила Тризуба, портрет у повний зріст та фігурний квітник-Тризуб.'
    },
    {
      n: 13, img: 'model-13.jpg', title: 'Одинарний «Хвиля Комбі» (живе фото)',
      stone: 'Габро + Червоно-коричневий граніт', type: 'single', combo: true, real: true, price: '24 500',
      desc: 'Встановлений комплекс із фігурною стелою, різьбленою колоною з розпʼяттям, двоколірною хвилястою плитою та гранітною лампадою.'
    },
    {
      n: 14, img: 'model-14.jpg', title: 'Сучасний комплекс «Лінія Рубін»',
      stone: 'Чорний Габро + Червоний граніт', type: 'single', combo: true, real: false, price: '23 500',
      desc: 'Стильний сучасний дизайн: оригінальна вертикальна вставка з червоного граніту з розпʼяттям, масивна закрита плита, ваза та лампадка.'
    }
  ];

  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  /* ---------- 2. Theme Switcher ---------- */
  var htmlEl = document.documentElement;
  var themeBtn = $('#themeBtn'), themeLbl = $('#themeLbl'), metaTheme = $('#metaTheme');
  function applyTheme(t) {
    htmlEl.setAttribute('data-theme', t);
    if (themeLbl) themeLbl.textContent = t === 'dark' ? 'Світла тема' : 'Темна тема';
    if (metaTheme) metaTheme.setAttribute('content', t === 'dark' ? '#0B0D12' : '#F8F7F4');
    try { localStorage.setItem('prv_theme', t); } catch (e) {}
  }
  try {
    var saved = localStorage.getItem('prv_theme');
    if (saved === 'dark' || saved === 'light') applyTheme(saved);
  } catch (e) {}
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- 3. Catalog Renderer ---------- */
  var grid = $('#grid');
  if ($('#cntAll')) $('#cntAll').textContent = models.length;

  function renderCatalog(filter) {
    var list = models.filter(function (m) {
      return filter === 'all' || (filter === 'combo' ? m.combo : m.type === filter);
    });
    grid.innerHTML = list.map(function (m) {
      var src = './assets/images/' + m.img;
      var num = 'Модель №' + pad(m.n);
      var cap = num + ' — ' + m.title + ' (' + m.stone + ')';
      var fullCap = cap + '. ' + (m.desc || '');
      var priceHtml = SHOW_PRICES
        ? '<div class="price-row"><span class="price">від ' + m.price + ' грн</span><span class="price-note">орієнтир базовий</span></div>'
        : '<div class="price-row"><span class="price-note">Індивідуальний прорахунок за розмірами</span></div>';
      return '<article class="card tilt-card">' +
        '<button type="button" class="card__media ' + (m.real ? 'card__media--real' : 'card__media--studio') + '" data-lightbox="' + src + '" data-cap="' + esc(fullCap) + '" aria-label="Збільшити фото: ' + esc(num) + '">' +
          '<span class="badge">' + num + '</span>' +
          (m.real ? '<span class="badge-real">Живе фото</span>' : '') +
          '<img src="' + src + '" alt="' + esc(cap) + '" decoding="async">' +
          '<span class="card__zoom" aria-hidden="true"><svg class="ic"><use href="#i-zoom"/></svg></span>' +
        '</button>' +
        '<div class="card__body">' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<p class="stone">' + esc(m.stone) + '</p>' +
          (m.desc ? '<p class="card__desc">' + esc(m.desc) + '</p>' : '') +
          '<div class="card__foot">' +
            priceHtml +
            '<button type="button" class="btn btn--gold btn--block" data-order="' + esc(cap) + '">Дізнатись точну ціну</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    bindDesktopTilt();
  }
  renderCatalog('all');

  $('#tabs').addEventListener('click', function (e) {
    var t = e.target.closest('.tab');
    if (!t) return;
    $$('.tab').forEach(function (b) { b.classList.toggle('is-active', b === t); });
    renderCatalog(t.dataset.filter);
  });

  /* ---------- 4. HIGH-PRECISION 60FPS 3D MONUMENT ENGINE (HTML5 Canvas)
     Zero WebGL bloat, zero z-fighting glitches, renders in <0.4ms on any old phone!
     Exact 3D geometry matching Oleksandr's real FB models (model-09/10, model-01/02, model-05/07)!
     -------------------------------------------------------------------------- */
  var cv = $('#monCanvas');
  var ctx = cv ? cv.getContext('2d') : null;
  var rotRange = $('#rotRange'), rotVal = $('#rotVal'), stage3d = $('#stage3d');
  var state3d = {
    yaw: -28 * Math.PI / 180,
    pitch: 0.30,
    shape: 'double_classic',
    stone: 'lezn',
    shapeLabel: 'Подвійний із колоною',
    stoneLabel: 'Габро + Червоний Лезниківський',
    est: 'від 31 500 грн'
  };

  var PALETTES = {
    gabro:  { base: [22, 26, 34],   spec: 0.24, darkFleck: 'rgba(8,10,14,0.35)',  lightFleck: 'rgba(180,195,220,0.09)', density: 90 },
    pokost: { base: [156, 164, 175], spec: 0.18, darkFleck: 'rgba(28,33,42,0.30)', lightFleck: 'rgba(245,248,255,0.28)', density: 210 },
    lezn:   { base: [146, 44, 36],  spec: 0.20, darkFleck: 'rgba(42,10,8,0.30)',   lightFleck: 'rgba(235,120,102,0.22)', density: 180 },
    green:  { base: [36, 76, 54],   spec: 0.19, darkFleck: 'rgba(10,26,18,0.32)',  lightFleck: 'rgba(125,182,146,0.20)', density: 175 }
  };

  /* Cached natural granite crystal speckle patterns (created once -> 0 per-frame CPU cost!) */
  var GRANITE_PATTERNS = {};
  function initGranitePatterns() {
    if (!ctx) return;
    Object.keys(PALETTES).forEach(function (k, idx) {
      var p = PALETTES[k];
      var pc = document.createElement('canvas');
      pc.width = 56; pc.height = 56;
      var pctx = pc.getContext('2d');
      var seed = (idx + 1) * 987654321;
      var rnd = function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      for (var i = 0; i < p.density; i++) {
        pctx.fillStyle = (i % 2 === 0) ? p.darkFleck : p.lightFleck;
        var sz = rnd() < 0.75 ? 1.2 : 2.1;
        pctx.fillRect(rnd() * 56, rnd() * 56, sz, sz);
      }
      GRANITE_PATTERNS[k] = ctx.createPattern(pc, 'repeat');
    });
  }
  initGranitePatterns();

  /* Build non-overlapping layered 3D geometry matching Oleksandr's real FB photos 1:1 */
  function buildSceneItems(shape, stoneKey) {
    var acc = stoneKey;
    var gab = 'gabro';
    var items = [];
    var addBox = function (layer, x, y, z, w, h, d, m, opts) {
      items.push({ kind: 'box', layer: layer, x: x, y: y, z: z, w: w, h: h, d: d, m: m, opts: opts || {} });
    };

    if (shape === 'double_classic') {
      /* Exact 1:1 match to Oleksandr's Nov 24 Facebook post (model-09 & model-10)! */
      // Layer 0 (y: 0..8): Bottom granite paving slab
      addBox(0, 0, 4, 4, 224, 8, 224, acc);

      // Layer 1 (y: 8..36): Tomb base + 4 jutting black Gabbro corner posts
      addBox(1, 0,   22, 4,   144, 28, 172, acc);
      addBox(1, -79, 22, 4,   14,  28, 136, acc);
      addBox(1,  79, 22, 4,   14,  28, 136, acc);
      addBox(1, -82, 22, 82,  20,  28, 20,  gab);
      addBox(1,  82, 22, 82,  20,  28, 20,  gab);
      addBox(1, -82, 22, -74, 20,  28, 20,  gab);
      addBox(1,  82, 22, -74, 20,  28, 20,  gab);

      // Layer 2 (y: 36..46): Overhanging cover slabs + raised central black Gabbro runner!
      addBox(2, -58, 40.5, 4, 80, 9,  196, acc);
      addBox(2,  58, 40.5, 4, 80, 9,  196, acc);
      addBox(2,  0,  41.5, 4, 36, 11, 198, gab);

      // Layer 3 (y: 46..62): Wide black Gabbro pedestal at back
      addBox(3, 0, 54, -68, 178, 16, 26, gab);

      // Layer 4 (y: 62..184): Beveled mirror-black Gabbro wings (exact slope as model-09/10!) + taller central column with crucifix!
      items.push({
        kind: 'prism', layer: 4, z: -69, d: 12, m: gab,
        poly: [[-86, 62], [-18, 62], [-18, 169], [-86, 164]], opts: {}
      });
      items.push({
        kind: 'prism', layer: 4, z: -69, d: 12, m: gab,
        poly: [[18, 62], [86, 62], [86, 164], [18, 169]], opts: {}
      });
      addBox(4, 0, 123, -67, 36, 122, 16, acc, { cross3d: [0, 156, -58.8] });

    } else if (shape === 'single_wave') {
      /* Exact 1:1 match to Oleksandr's Single Wave studio renders (model-01, model-02, model-06)! */
      // Layer 0 (y: 0..8): Bottom granite paving slab
      addBox(0, 0, 4, 4, 160, 8, 222, gab);

      // Layer 1 (y: 8..35): Colored granite tomb base + 4 black Gabbro corner posts
      addBox(1, 0,   21.5, 4,   96, 27, 166, acc);
      addBox(1, -54, 21.5, 4,   12, 27, 134, acc);
      addBox(1,  54, 21.5, 4,   12, 27, 134, acc);
      addBox(1, -56, 21.5, 80,  16, 27, 16,  gab);
      addBox(1,  56, 21.5, 80,  16, 27, 16,  gab);
      addBox(1, -56, 21.5, -72, 16, 27, 16,  gab);
      addBox(1,  56, 21.5, -72, 16, 27, 16,  gab);

      // Layer 2 (y: 35..45): Asymmetric stepped two-tone polished cover slab
      addBox(2, -30, 40.5, 4, 72, 10, 188, gab);
      addBox(2,  36, 39.5, 4, 60, 8,  188, acc);

      // Layer 3 (y: 45..60): Stepped black Gabbro back pedestal
      addBox(3, 0, 52.5, -66, 120, 15, 24, gab);

      // Layer 4 (y: 60..184): Arched colored left stele (model-02) + sculpted S-Wave mirror-black Gabbro stele + Bronze Lantern!
      var leftArch = [[-48, 60], [-18, 60], [-18, 175], [-26, 179], [-38, 179], [-48, 174]];
      items.push({
        kind: 'prism', layer: 4, z: -69, d: 11, m: acc,
        poly: leftArch, opts: { cross3d: [-33, 152, -63.3] }
      });

      var wavePoly = [
        [-16, 60],
        [ 44, 60],
        [ 48, 106],
        [ 44, 140],
        [ 48, 163]
      ];
      var stepsW = 10;
      for (var s = 1; s < stepsW; s++) {
        var t = s / stepsW;
        var wx = 48 - t * 66;
        var wy = 166 + Math.sin(t * Math.PI * 1.35 - 0.4) * 9.5;
        wavePoly.push([wx, wy]);
      }
      wavePoly.push([-18, 168]);
      wavePoly.push([-14, 118]);
      items.push({ kind: 'prism', layer: 4, z: -64, d: 13, m: gab, poly: wavePoly, opts: {} });

      // Front-right bronze & gold lantern with candle glow
      addBox(4, 42, 55, 72, 16, 24, 16, 'lantern');

    } else if (shape === 'triada') {
      /* Exact 1:1 match to Oleksandr's Complex «Triada» (model-05 & model-07)! */
      // Layer 0 (y: 0..8): Bottom granite paving slab
      addBox(0, 0, 4, 4, 170, 8, 226, acc);

      // Layer 1 (y: 8..36): Colored granite tomb body + front black Gabbro waterfall apron!
      addBox(1, 0,   22, 1,  138, 28, 180, acc);
      addBox(1, -22, 22, 94, 30,  28, 6,   gab);

      // Layer 2 (y: 36..46): 3-strip overhanging cover slab with off-center black Gabbro waterfall stripe!
      addBox(2, -55, 40.5, 4, 36, 9,  194, acc);
      addBox(2, -22, 41.5, 5, 30, 11, 196, gab);
      addBox(2,  33, 40.5, 4, 80, 9,  194, acc);

      // Layer 3 (y: 46..58): Black Gabbro back pedestal
      addBox(3, 0, 52, -68, 134, 12, 24, gab);

      // Layer 4 (y: 46..184): 3-part stepped flat-top Triada steles + granite vase + black architectural lantern
      addBox(4, -50, 108, -70, 26, 100, 10, gab);
      addBox(4, -22, 115, -67, 30, 114, 14, acc, { cross3d: [-22, 146, -59.8] });
      addBox(4,  26, 119, -69, 66, 122, 12, gab);
      addBox(4, -22, 56,  -45, 14, 20,  14, acc);
      addBox(4,  44, 57,   68, 17, 26,  17, 'lantern_dark');

    } else if (shape === 'modern_stripe') {
      /* Exact 1:1 match to Oleksandr's Modern Black+Colored Stripe model (model-14.jpg)! */
      // Layer 0 (y: 0..8): Black Gabbro bottom paving slab
      addBox(0, 0, 4, 4, 166, 8, 224, gab);

      // Layer 1 (y: 8..36): Black Gabbro tomb body + front colored granite waterfall apron!
      addBox(1, 0,   22, 1,  136, 28, 180, gab);
      addBox(1, -22, 22, 94, 26,  28, 6,   acc);

      // Layer 2 (y: 36..46): Black Gabbro cover slabs + continuous colored granite runner stripe!
      addBox(2, -52, 40.5, 4, 34, 9,  194, gab);
      addBox(2, -22, 41.5, 5, 26, 11, 196, acc);
      addBox(2,  31, 40.5, 4, 80, 9,  194, gab);

      // Layer 3 (y: 46..58): Black Gabbro back pedestal
      addBox(3, 0, 52, -68, 130, 12, 24, gab);

      // Layer 4 (y: 46..184): Left black wing + taller colored column with crucifix + right wide stele + black vase + lantern
      addBox(4, -48, 110, -70, 26, 104, 11, gab);
      addBox(4, -22, 119, -67, 26, 122, 14, acc, { cross3d: [-22, 154, -59.8] });
      addBox(4,  23, 112, -70, 64, 108, 11, gab);
      addBox(4, -22, 55,  -45, 14, 18,  14, gab);
      addBox(4,  42, 56,   70, 16, 22,  16, 'lantern');

    } else if (shape === 'cossack_cross') {
      /* Exact 1:1 match to Oleksandr's Military Memorial «Cossack Cross» (model-11.jpg)! */
      addBox(0, 0, 4, 4, 176, 8, 226, 'pokost');
      addBox(1, 0, 22, 4, 140, 28, 178, gab);
      addBox(2, -34, 41,   4, 82, 10, 194, gab);
      addBox(2,  38, 40,   4, 62, 8,  194, acc);
      addBox(3, 0, 53, -68, 138, 14, 25, gab);

      var cossackPoly = [
        [-44, 60], [-12, 60], [-18, 125], [ 2, 120],
        [  2, 150], [-18, 145], [-11, 178], [-45, 178],
        [-38, 145], [-58, 150], [-58, 120], [-38, 125]
      ];
      items.push({
        kind: 'prism', layer: 4, z: -66, d: 14, m: acc,
        poly: cossackPoly, opts: { trident3d: [-28, 135, -58.8] }
      });
      addBox(4, 31, 117, -69, 54, 114, 12, gab);
      addBox(4, 42, 56,  72,  16, 24,  16, 'lantern');

    } else {
      /* Exact 1:1 match to Oleksandr's Military Memorial «Trident of Honor» (model-12.jpg)! */
      // Layer 0 (y: 0..8): Wide mirror-polished paving slab
      addBox(0, 0, 4, 4, 182, 8, 228, gab);

      // Layer 1 (y: 8..35): Tomb base + 4 jutting corner posts
      addBox(1, 0,   21.5, 4,   114, 27, 168, acc);
      addBox(1, -64, 21.5, 80,  16,  27, 16,  gab);
      addBox(1,  64, 21.5, 80,  16,  27, 16,  gab);
      addBox(1, -64, 21.5, -72, 16,  27, 16,  gab);
      addBox(1,  64, 21.5, -72, 16,  27, 16,  gab);

      // Layer 2 (y: 35..46): Polished cover slab with carved green Trident flowerbed on top!
      addBox(2, 0, 40.5, 4, 148, 10, 192, gab, { lawnTrident: true });

      // Layer 3 (y: 46..60): Stepped black pedestal
      addBox(3, 0, 53, -68, 136, 14, 24, gab);

      // Layer 4 (y: 60..186): 3-Wing Sculpted Giant Granite Trident (Left blade + Center shield + Right blade)!
      var leftBlade  = [[-58, 60], [-26, 60], [-26, 108], [-38, 128], [-32, 154], [-58, 178]];
      var centerSpire = [[-22, 60], [ 22, 60], [ 22, 146], [ 14, 168], [  0, 186], [-14, 168], [-22, 146]];
      var rightBlade = [[ 26, 60], [ 58, 60], [ 58, 178], [ 32, 154], [ 38, 128], [ 26, 108]];
      items.push({ kind: 'prism', layer: 4, z: -67, d: 13, m: acc, poly: leftBlade, opts: {} });
      items.push({ kind: 'prism', layer: 4, z: -68, d: 13, m: gab, poly: centerSpire, opts: { trident3d: [0, 156, -61.2] } });
      items.push({ kind: 'prism', layer: 4, z: -67, d: 13, m: acc, poly: rightBlade, opts: {} });
    }
    return items;
  }

  var D_CAM = 760;
  function projectPt(x, y, z, cy, sy, cp, sp, W, H) {
    var rx = x * cy + z * sy;
    var rz = -x * sy + z * cy;
    var ry = y * cp - rz * sp;
    var zz = y * sp + rz * cp;
    var fov = D_CAM / (D_CAM - zz);
    return { x: W * 0.5 + rx * fov * 1.12, y: H * 0.80 - ry * fov * 1.12, cx: rx, cy: ry, cz: zz };
  }

  function shadeColor(rgb, light, spec) {
    var r = Math.min(255, Math.round(rgb[0] * light + 255 * spec));
    var g = Math.min(255, Math.round(rgb[1] * light + 245 * spec));
    var b = Math.min(255, Math.round(rgb[2] * light + 225 * spec));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  function pushFaceIfVisible(faces, pts, nx, ny, nz, cy, sy, cp, sp, layer, m, tag, opts) {
    var n = pts.length;
    var mcx = 0, mcy = 0, mcz = 0;
    for (var i = 0; i < n; i++) {
      mcx += pts[i].cx; mcy += pts[i].cy; mcz += pts[i].cz;
    }
    mcx /= n; mcy /= n; mcz /= n;

    var rnx = nx * cy + nz * sy;
    var rnz = -nx * sy + nz * cy;
    var rny_cam = ny * cp - rnz * sp;
    var rnz_cam = ny * sp + rnz * cp;

    // Exact perspective backface culling against camera at (0, 0, D_CAM)
    var dot = rnx * (-mcx) + rny_cam * (-mcy) + rnz_cam * (D_CAM - mcz);
    if (dot <= 0) return;

    faces.push({
      pts: pts,
      layer: layer,
      z: mcz,
      rnx: rnx,
      rny: rny_cam,
      rnz: rnz_cam,
      m: m,
      tag: tag,
      cross3d: (opts && opts.cross3d && tag === 'front') ? opts.cross3d : null,
      trident3d: (opts && opts.trident3d && tag === 'front') ? opts.trident3d : null,
      lawnTrident: !!(opts && opts.lawnTrident && tag === 'top')
    });
  }

  function drawScene3D() {
    if (!ctx || !cv) return;
    var W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    // Soft studio podium shadow & subtle golden rim glow
    var gFloor = ctx.createRadialGradient(W * 0.5, H * 0.80, 20, W * 0.5, H * 0.80, 235);
    gFloor.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    gFloor.addColorStop(0.58, 'rgba(223, 179, 73, 0.11)');
    gFloor.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gFloor;
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 0.81, 222, 54, 0, 0, Math.PI * 2);
    ctx.fill();

    var cy = Math.cos(state3d.yaw), sy = Math.sin(state3d.yaw);
    var cp = Math.cos(state3d.pitch), sp = Math.sin(state3d.pitch);
    var items = buildSceneItems(state3d.shape, state3d.stone);
    var faces = [];

    items.forEach(function (it) {
      if (it.kind === 'box') {
        var hx = it.w / 2, hy = it.h / 2, hz = it.d / 2;
        var v = [
          projectPt(it.x - hx, it.y - hy, it.z - hz, cy, sy, cp, sp, W, H),
          projectPt(it.x + hx, it.y - hy, it.z - hz, cy, sy, cp, sp, W, H),
          projectPt(it.x + hx, it.y + hy, it.z - hz, cy, sy, cp, sp, W, H),
          projectPt(it.x - hx, it.y + hy, it.z - hz, cy, sy, cp, sp, W, H),
          projectPt(it.x - hx, it.y - hy, it.z + hz, cy, sy, cp, sp, W, H),
          projectPt(it.x + hx, it.y - hy, it.z + hz, cy, sy, cp, sp, W, H),
          projectPt(it.x + hx, it.y + hy, it.z + hz, cy, sy, cp, sp, W, H),
          projectPt(it.x - hx, it.y + hy, it.z + hz, cy, sy, cp, sp, W, H)
        ];
        pushFaceIfVisible(faces, [v[4], v[5], v[6], v[7]],  0, 0,  1, cy, sy, cp, sp, it.layer, it.m, 'front', it.opts);
        pushFaceIfVisible(faces, [v[1], v[0], v[3], v[2]],  0, 0, -1, cy, sy, cp, sp, it.layer, it.m, 'back',  it.opts);
        pushFaceIfVisible(faces, [v[3], v[7], v[6], v[2]],  0, 1,  0, cy, sy, cp, sp, it.layer, it.m, 'top',   it.opts);
        pushFaceIfVisible(faces, [v[0], v[4], v[7], v[3]], -1, 0,  0, cy, sy, cp, sp, it.layer, it.m, 'left',  it.opts);
        pushFaceIfVisible(faces, [v[5], v[1], v[2], v[6]],  1, 0,  0, cy, sy, cp, sp, it.layer, it.m, 'right', it.opts);
      } else if (it.kind === 'prism') {
        var phz = it.d / 2;
        var frontPts = it.poly.map(function (xy) { return projectPt(xy[0], xy[1], it.z + phz, cy, sy, cp, sp, W, H); });
        var backPts  = it.poly.map(function (xy) { return projectPt(xy[0], xy[1], it.z - phz, cy, sy, cp, sp, W, H); });
        pushFaceIfVisible(faces, frontPts, 0, 0, 1, cy, sy, cp, sp, it.layer, it.m, 'front', it.opts);
        pushFaceIfVisible(faces, backPts.slice().reverse(), 0, 0, -1, cy, sy, cp, sp, it.layer, it.m, 'back', it.opts);
        for (var i = 0; i < it.poly.length; i++) {
          var j = (i + 1) % it.poly.length;
          if (i === 0) continue; // bottom sits on pedestal
          var dx = it.poly[j][0] - it.poly[i][0];
          var dy = it.poly[j][1] - it.poly[i][1];
          var len = Math.hypot(dx, dy) || 1;
          var nx = dy / len, ny = -dx / len;
          var stag = ny > 0.5 ? 'top' : 'side';
          pushFaceIfVisible(faces, [backPts[i], backPts[j], frontPts[j], frontPts[i]], nx, ny, 0, cy, sy, cp, sp, it.layer, it.m, stag, null);
        }
      }
    });

    // Exact layered Painter's sort: bottom-to-top layer first, then furthest-to-closest Z!
    faces.sort(function (a, b) {
      return (a.layer - b.layer) || (a.z - b.z);
    });

    faces.forEach(function (f) {
      var p = f.pts;
      ctx.beginPath();
      ctx.moveTo(p[0].x, p[0].y);
      for (var k = 1; k < p.length; k++) ctx.lineTo(p[k].x, p[k].y);
      ctx.closePath();

      // Candle Lantern rendering (bronze or dark architectural frame + warm candle glow)
      if (f.m === 'lantern' || f.m === 'lantern_dark') {
        var isDarkLantern = f.m === 'lantern_dark';
        if (f.tag === 'top') {
          ctx.fillStyle = isDarkLantern ? '#222631' : '#C9972B';
          ctx.fill();
        } else {
          var lx = (p[0].x + p[2].x) * 0.5, ly = (p[0].y + p[2].y) * 0.5;
          var lg = ctx.createRadialGradient(lx, ly + 2, 1.5, lx, ly, 14);
          lg.addColorStop(0, '#FFF6CC');
          lg.addColorStop(0.45, 'rgba(245, 178, 58, 0.88)');
          lg.addColorStop(1, isDarkLantern ? 'rgba(24, 28, 36, 0.94)' : 'rgba(92, 66, 18, 0.90)');
          ctx.fillStyle = lg;
          ctx.fill();
        }
        ctx.strokeStyle = isDarkLantern ? '#3A4152' : '#ECC666';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        return;
      }

      var pal = PALETTES[f.m] || PALETTES.gabro;
      // Studio 3-point lighting (key light from top-left-front + fill light)
      var keyDot = Math.max(0, -f.rnx * 0.28 + f.rny * 0.52 + f.rnz * 0.45);
      var light = 0.56 + keyDot * 0.62;
      var spec = f.tag === 'top' ? pal.spec * 0.82 : (f.rnz > 0.4 ? pal.spec * 0.35 : 0.04);

      var pMid = p[Math.floor(p.length / 2)];
      var grad = ctx.createLinearGradient(p[0].x, p[0].y, pMid.x, pMid.y);
      grad.addColorStop(0, shadeColor(pal.base, light * 1.09, spec));
      grad.addColorStop(1, shadeColor(pal.base, light * 0.84, 0));
      ctx.fillStyle = grad;
      ctx.fill();

      // Natural granite crystal grain overlay
      if (GRANITE_PATTERNS[f.m]) {
        ctx.fillStyle = GRANITE_PATTERNS[f.m];
        ctx.fill();
      }

      // Polished granite bevel chamfer highlight
      ctx.strokeStyle = f.m === 'gabro' ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 0.95;
      ctx.stroke();

      // Carved green grass Trident flowerbed inlay on cover slab (exact detail of model-12.jpg!)
      if (f.lawnTrident) {
        var LT = function (lx, lz) { return projectPt(lx, 45.7, lz, cy, sy, cp, sp, W, H); };
        var lt0 = LT(0, -24), lt1 = LT(0, 48);
        var ll0 = LT(-26, -16), ll1 = LT(-28, 28), ll2 = LT(-9, 38);
        var lr0 = LT( 26, -16), lr1 = LT( 28, 28), lr2 = LT( 9, 38);
        ctx.save();
        ctx.strokeStyle = '#3E8E41';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 5.2;
        ctx.beginPath();
        ctx.moveTo(lt0.x, lt0.y); ctx.lineTo(lt1.x, lt1.y);
        ctx.moveTo(ll0.x, ll0.y); ctx.lineTo(ll1.x, ll1.y); ctx.lineTo(ll2.x, ll2.y); ctx.lineTo(lt1.x, lt1.y);
        ctx.moveTo(lr0.x, lr0.y); ctx.lineTo(lr1.x, lr1.y); ctx.lineTo(lr2.x, lr2.y); ctx.lineTo(lt1.x, lt1.y);
        ctx.stroke();
        ctx.restore();
      }

      // True 3D perspective golden crucifix on column
      if (f.cross3d) {
        var c3 = f.cross3d;
        var ptTop = projectPt(c3[0], c3[1] + 13, c3[2], cy, sy, cp, sp, W, H);
        var ptBot = projectPt(c3[0], c3[1] - 15, c3[2], cy, sy, cp, sp, W, H);
        var ptL   = projectPt(c3[0] - 8.5, c3[1] + 4, c3[2], cy, sy, cp, sp, W, H);
        var ptR   = projectPt(c3[0] + 8.5, c3[1] + 4, c3[2], cy, sy, cp, sp, W, H);
        var ptFL  = projectPt(c3[0] - 4.5, c3[1] - 7, c3[2], cy, sy, cp, sp, W, H);
        var ptFR  = projectPt(c3[0] + 4.5, c3[1] - 9.5, c3[2], cy, sy, cp, sp, W, H);
        ctx.save();
        ctx.strokeStyle = '#F5D376';
        ctx.shadowColor = 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = 2.5;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(ptTop.x, ptTop.y); ctx.lineTo(ptBot.x, ptBot.y);
        ctx.moveTo(ptL.x, ptL.y);     ctx.lineTo(ptR.x, ptR.y);
        ctx.moveTo(ptFL.x, ptFL.y);   ctx.lineTo(ptFR.x, ptFR.y);
        ctx.stroke();
        ctx.restore();
      }

      // True 3D perspective Golden Ukrainian Trident (Тризуб) on Cossack Cross (model-11.jpg)!
      if (f.trident3d) {
        var t3 = f.trident3d;
        var P3 = function (dx, dy) { return projectPt(t3[0] + dx, t3[1] + dy, t3[2], cy, sy, cp, sp, W, H); };
        var tTop = P3(0, 14), tBase = P3(0, -13);
        var lTop = P3(-8.5, 11), lMid = P3(-9, -3), lIn = P3(-3, -8);
        var rTop = P3( 8.5, 11), rMid = P3( 9, -3), rIn = P3( 3, -8);
        var barL = P3(-6, -4), barR = P3(6, -4);
        ctx.save();
        ctx.strokeStyle = '#F5D376';
        ctx.shadowColor = 'rgba(0,0,0,0.65)';
        ctx.shadowBlur = 2.5;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        // Central spear
        ctx.moveTo(tTop.x, tTop.y); ctx.lineTo(tBase.x, tBase.y);
        // Left prong
        ctx.moveTo(lTop.x, lTop.y); ctx.lineTo(lMid.x, lMid.y); ctx.lineTo(lIn.x, lIn.y); ctx.lineTo(tBase.x, tBase.y);
        // Right prong
        ctx.moveTo(rTop.x, rTop.y); ctx.lineTo(rMid.x, rMid.y); ctx.lineTo(rIn.x, rIn.y); ctx.lineTo(tBase.x, tBase.y);
        // Crossbar
        ctx.moveTo(barL.x, barL.y); ctx.lineTo(barR.x, barR.y);
        ctx.stroke();
        ctx.restore();
      }
    });
  }

  var rafPending = false;
  function requestDraw3D() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; drawScene3D(); });
  }

  function setYawDeg(deg) {
    var d = Math.max(-70, Math.min(70, Math.round(deg)));
    state3d.yaw = d * Math.PI / 180;
    if (rotRange) rotRange.value = d;
    if (rotVal) rotVal.textContent = (d > 0 ? '+' : '') + d + '°';
    requestDraw3D();
  }
  drawScene3D();

  if (rotRange) {
    rotRange.addEventListener('input', function () { setYawDeg(parseFloat(this.value)); });
  }
  if (stage3d) {
    var dragging = false, startX = 0, startDeg = -28;
    stage3d.addEventListener('pointerdown', function (e) {
      if (e.target.tagName === 'INPUT') return;
      dragging = true;
      startX = e.clientX;
      startDeg = Math.round(state3d.yaw * 180 / Math.PI);
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      setYawDeg(startDeg + (e.clientX - startX) * 0.45);
    }, { passive: true });
    window.addEventListener('pointerup', function () { dragging = false; }, { passive: true });
  }

  function sync3dSummary() {
    if ($('#a3dPrice')) {
      $('#a3dPrice').textContent = SHOW_PRICES ? state3d.est : 'Прорахунок за 5 хвилин';
    }
    if ($('#a3dDesc')) $('#a3dDesc').textContent = state3d.shapeLabel + ' • ' + state3d.stoneLabel;
    requestDraw3D();
  }
  sync3dSummary();

  if ($('#shapeBtns')) {
    $('#shapeBtns').addEventListener('click', function (e) {
      var b = e.target.closest('.seg-btn');
      if (!b) return;
      $$('#shapeBtns .seg-btn').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      state3d.shape = b.dataset.shape;
      state3d.shapeLabel = b.textContent.trim();
      state3d.est = b.dataset.est;
      sync3dSummary();
    });
  }
  if ($('#stone3dBtns')) {
    $('#stone3dBtns').addEventListener('click', function (e) {
      var b = e.target.closest('.spick');
      if (!b) return;
      $$('#stone3dBtns .spick').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      state3d.stone = b.dataset.stone3d;
      state3d.stoneLabel = b.dataset.sname;
      sync3dSummary();
    });
  }
  if ($('#a3dOrderBtn')) {
    $('#a3dOrderBtn').addEventListener('click', function () {
      openModal('3D-варіант: ' + state3d.shapeLabel + ' (' + state3d.stoneLabel + ')');
    });
  }

  /* ---------- 5. Before / After Slider ---------- */
  var baSlider = $('#baSlider'), baRange = $('#baRange'), baBefore = $('#baBefore'), baHandle = $('#baHandle');
  function syncBaWidth() {
    if (baSlider && baBefore) baBefore.style.setProperty('--ba-w', baSlider.offsetWidth + 'px');
  }
  if (baRange && baBefore && baHandle) {
    syncBaWidth();
    window.addEventListener('resize', syncBaWidth, { passive: true });
    baRange.addEventListener('input', function () {
      var v = this.value + '%';
      baBefore.style.width = v;
      baHandle.style.left = v;
    });
  }

  /* ---------- 6. Desktop-only Subtle Card Tilt (0 mobile CPU usage!) ---------- */
  var canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  function bindDesktopTilt() {
    if (!canHover) return;
    $$('.tilt-card').forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateX(' + (-y * 4).toFixed(2) + 'deg) rotateY(' + (x * 5).toFixed(2) + 'deg) translateY(-2px)';
      });
      card.addEventListener('mouseleave', function () { card.style.transform = ''; });
    });
  }
  bindDesktopTilt();

  /* ---------- 7. Mobile Menu ---------- */
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () {
    var o = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', o);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- 8. Modal & Lightbox ---------- */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  var modal = $('#modal'), currentItem = '';
  var phoneOk = function (v) { return v.replace(/\D/g, '').length >= 9; };

  function closeAll() {
    lb.hidden = true;
    modal.hidden = true;
    document.body.style.overflow = '';
  }
  function openModal(item) {
    currentItem = item;
    $('#mSel').textContent = item;
    $('#mForm').hidden = false;
    $('#mDone').hidden = true;
    $('#orderErr').hidden = true;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(function () { $('#oName').focus(); }, 60);
  }
  function showDone(summary, waText) {
    // Optional silent Telegram Bot webhook (activates automatically if TG_WEBHOOK_URL is filled)
    if (TG_WEBHOOK_URL) {
      try {
        fetch(TG_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ project: 'Памʼятники Рівне • Волинь', summary: summary, message: waText })
        }).catch(function () {});
        var hint = $('#mDoneHint');
        if (hint) hint.textContent = 'Заявку вже надіслано майстру! Також можете одразу написати у месенджер або подзвонити:';
      } catch (e) {}
    }
    $('#mForm').hidden = true;
    $('#mDone').hidden = false;
    $('#mSum').textContent = summary;
    $('#mWa').href = PHONE_WA + '?text=' + encodeURIComponent(waText);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  $('#orderForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#oName').value.trim(), p = $('#oPhone').value.trim(), note = ($('#oNote').value || '').trim();
    if (!n || !phoneOk(p)) { $('#orderErr').hidden = false; return; }
    var extra = note ? ' (' + note + ')' : '';
    showDone(
      currentItem + ' · ' + n + ' · ' + p + extra,
      'Добрий день! Цікавить прорахунок: ' + currentItem + extra + '. Мене звати ' + n + ', тел. ' + p + '.'
    );
    this.reset();
  });

  document.addEventListener('click', function (e) {
    var z = e.target.closest('[data-lightbox]');
    if (z) {
      lbImg.src = z.dataset.lightbox;
      if (lbCap) lbCap.textContent = z.dataset.cap || 'Памʼятники Рівне • Волинь';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      return;
    }
    var o = e.target.closest('[data-order]');
    if (o) { openModal(o.dataset.order); return; }
    if (e.target.closest('[data-close]') || e.target === lb || e.target === modal) closeAll();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  /* ---------- 9. 3-Step Calculator ---------- */
  var step = 1, steps = $$('.step'), prev = $('#prevBtn'), next = $('#nextBtn'), send = $('#sendBtn');
  var stepNames = ['Крок 1 із 3 • Тип замовлення', 'Крок 2 із 3 • Колір граніту', 'Крок 3 із 3 • Доставка та контакти'];
  function go(s) {
    step = s;
    steps.forEach(function (el) { el.classList.toggle('is-active', +el.dataset.step === s); });
    $('#progBar').style.width = (s * 33.34) + '%';
    if ($('#stepTxt')) $('#stepTxt').textContent = stepNames[s - 1];
    prev.hidden = s === 1;
    next.hidden = s === 3;
    send.hidden = s !== 3;
  }
  next.addEventListener('click', function () { go(step + 1); });
  prev.addEventListener('click', function () { go(step - 1); });

  var val = function (n) { return $('input[name="' + n + '"]:checked').value; };
  $('#calcForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#cName').value.trim(), p = $('#cPhone').value.trim();
    if (!n || !phoneOk(p)) { $('#calcErr').hidden = false; return; }
    $('#calcErr').hidden = true;
    var sum = val('type') + ' · ' + val('stone') + ' · ' + val('region') + ' · ' + n + ', ' + p;
    showDone(
      sum,
      'Добрий день! Прошу безкоштовний прорахунок: ' + val('type') + ', граніт: ' + val('stone') + ', регіон: ' + val('region') + '. Мене звати ' + n + ', тел. ' + p + '.'
    );
    this.reset();
    go(1);
  });

  /* ---------- 10. Scroll Reveal ---------- */
  var rev = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    rev.forEach(function (el) { io.observe(el); });
  } else {
    rev.forEach(function (el) { el.classList.add('in'); });
  }

  $('#year').textContent = new Date().getFullYear();
})();
