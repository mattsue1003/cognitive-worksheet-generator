'use strict';
/* ===== 視覺空間（14） ===== */
(() => {
  const dotgrid = (n, c, segs) => { let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += `<circle cx="${j * c + c / 2}" cy="${i * c + c / 2}" r="1.1"/>`; if (segs) s += `<polyline points="${segs.map(p => `${p[0] * c + c / 2},${p[1] * c + c / 2}`).join(' ')}" fill="none" stroke="#111" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>`; return s; };
  W.add('vis', '點格仿畫', '易：4×4 點｜中：5×5 點｜難：6×6 點、線段多（各 6 題）', (r, L) => {
    const n = lv(L, 4, 5, 6), k = lv(L, 5, 8, 12), c = 14, w = n * c, mm = 46;
    const fig = () => { const p = [[r.int(0, n - 1), r.int(0, n - 1)]]; let g = 0; while (p.length <= k && g++ < 400) { const q = [r.int(0, n - 1), r.int(0, n - 1)], l = p[p.length - 1]; if ((q[0] !== l[0] || q[1] !== l[1]) && !p.some(x => x[0] === q[0] && x[1] === q[1])) p.push(q); } return p; };
    return { tip: '看上面的圖，在它下面的點點上畫出一模一樣的圖形。', body: Q(rep(6, () => `<div class="colx" style="align-items:center;gap:1mm">${SVG(w, w, dotgrid(n, c, fig()), mm)}<span style="font-size:13pt;font-weight:700">↓</span><div style="border:.3mm solid #bbb;border-radius:2mm">${SVG(w, w, dotgrid(n, c), mm)}</div></div>`), 3, { nonum: 1, st: 'justify-items:center' }) };
  });
  W.add('vis', '對稱畫', '易：6×6、6 題｜中：8×8、6 題｜難：10×10、4 題', (r, L) => {
    const n = lv(L, 6, 8, 10), s = lv(L, 10.5, 8.2, 8);
    const one = () => { const h = pat(r, n, .45).map(row => row.slice(0, n / 2)); return G(h.map(row => row.map(v => ({ k: v ? 'on' : '' })).concat(rep(n / 2, i => ({ k: i === 0 ? 'axis' : '' })))), s, 8, 'mini'); };
    return { tip: '中間的粗線是鏡子。把左邊塗黑的格子，在右邊對稱的位置也塗黑，完成左右對稱的圖。', body: Q(rep(lv(L, 6, 6, 4), one), 2, { nonum: 1, st: 'justify-items:center' }) };
  });
  W.add('vis', '格子著色仿畫', '易：5×5｜中：6×6｜難：8×8（各 6 題）', (r, L) => {
    const n = lv(L, 5, 6, 8), s = lv(L, 9.6, 8, 6);
    return { tip: '看上面的圖，在它下面的空白格子裡塗出一模一樣的圖案。', body: Q(rep(6, () => { const p = pat(r, n, .4); return `<div class="colx" style="align-items:center;gap:1mm">${mini(p, s)}<span style="font-size:13pt;font-weight:700">↓</span>${mini(p.map(row => row.map(() => 0)), s)}</div>`; }), 3, { nonum: 1, st: 'justify-items:center' }) };
  });
  const pick4 = (r, n, rows, s, good, bad, ans) => rep(rows, () => {
    let p, g, opts;
    for (let t = 0; t < 80; t++) { p = pat(r, n, .5); g = good(p); const fam = new Set([p, rot(p), rot(rot(p)), rot(rot(rot(p)))].map(pkey)); if (fam.size < 4 || fam.has(pkey(flip(p)))) continue; opts = [g]; const seen = new Set(good.all ? good.all(p).map(pkey) : [pkey(g)]); let gd = 0; while (opts.length < 4 && gd++ < 200) { const q = bad(p); if (!seen.has(pkey(q))) { seen.add(pkey(q)); opts.push(q); } } if (opts.length === 4) break; }
    const sh = r.shuf(opts); ans.push('ABCD'[sh.indexOf(g)]);
    return ROW([`<div class="model">${mini(p, s)}</div>`, ...sh.map((q, i) => `<div class="opt"><b>${'ABCD'[i]}</b>${mini(q, s)}</div>`)], 7, 'justify-content:space-between');
  });
  W.add('vis', '圖形旋轉辨識', '易：3×3、7 題｜中：3×3、8 題｜難：4×4、9 題', (r, L) => {
    const ans = [], n = lv(L, 3, 3, 4), rk = (p, k) => { for (; k > 0; k--) p = rot(p); return p; };
    const good = p => rk(p, r.int(1, 3)); good.all = p => [p, rot(p), rk(p, 2), rk(p, 3)];
    const body = pick4(r, n, lv(L, 7, 8, 9), lv(L, 7.4, 7, 4.8), good, p => r() < .5 ? rk(flip(p), r.int(0, 3)) : tweak(r, rk(p, r.int(1, 3)), 1), ans).join('');
    return { tip: '把最左邊的圖「轉動」之後，會變成右邊哪一個？把代號圈起來。（只能轉，不能翻面）', body, ans: A(ans) };
  });
  W.add('vis', '鏡中影像辨識', '易：3×3、7 題｜中：3×3、8 題｜難：4×4、9 題', (r, L) => {
    const ans = [], n = lv(L, 3, 3, 4), good = p => flip(p);
    const body = pick4(r, n, lv(L, 7, 8, 9), lv(L, 7.4, 7, 4.8), good, p => r() < .4 ? rot(p) : r() < .5 ? flip(p).reverse() : tweak(r, flip(p), 1), ans).join('');
    return { tip: '把鏡子立在最左邊圖的右側，鏡子裡看到的會是右邊哪一個？把代號圈起來。', body, ans: A(ans) };
  });
  W.add('vis', '方塊數一數', '易：2×2 底、最高 3 層、12 題｜中：3×3 底、最高 3 層、12 題｜難：3×3 底、最高 4 層、9 題', (r, L) => {
    const n = lv(L, 2, 3, 3), H = lv(L, 3, 3, 4), ans = [], a = 10, mm = lv(L, 52, 50, 50);
    const one = () => {
      const h = rep(n, () => rep(n, () => r.int(0, H))); h[0][0] = Math.max(1, h[0][0]); let s = '', tot = 0;
      for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < h[x][y]; z++) { tot++; const X = 60 + (x - y) * a * .87, Y = 28 + (x + y) * a * .5 - z * a + H * a; const P = (l) => l.map(([dx, dy]) => (X + dx * a * .87).toFixed(1) + ',' + (Y + dy * a).toFixed(1)).join(' ');
        s += `<polygon points="${P([[0, -1], [1, -.5], [0, 0], [-1, -.5]])}" fill="#fff" stroke="#111" stroke-width=".7" stroke-linejoin="round"/><polygon points="${P([[-1, -.5], [0, 0], [0, 1], [-1, .5]])}" fill="#bbb" stroke="#111" stroke-width=".7" stroke-linejoin="round"/><polygon points="${P([[1, -.5], [0, 0], [0, 1], [1, .5]])}" fill="#777" stroke="#111" stroke-width=".7" stroke-linejoin="round"/>`; }
      ans.push(tot + ' 個'); return `<div class="colx" style="align-items:center">${SVG(120, 50 + H * a + n * a, s, mm)}<div style="font-size:12.5pt">共 ${B(14)} 個</div></div>`;
    };
    return { tip: '數一數每一堆有幾個方塊。被擋住看不到的方塊也要算（上面的方塊下面一定有方塊撐著）。', body: Q(rep(lv(L, 12, 12, 9), one), 3, { fs: 11, tight: 1, st: 'justify-items:center;gap:1mm 2mm' }), ans: A(ans) };
  });
  W.add('vis', '重疊圖形辨識', '易：3 個重疊｜中：4 個｜難：5 個（各 8 題）', (r, L) => {
    const k = lv(L, 3, 4, 5), ans = [];
    const one = () => { const ks = r.sample(rep(8, i => i), k); ans.push(ks.map(i => SHN[i]).join('、')); return `<div class="colx" style="align-items:center;gap:1mm">${SVG(70, 56, ks.map(i => shp(i, 35 + r.int(-9, 9), 28 + r.int(-6, 6), r.int(15, 21), 'none', 1.2)).join(''), 50)}<div>${rep(8, i => shs(i, 6.3)).join(' ')}</div></div>`; };
    return { tip: '上面有幾個圖形疊在一起。看看是哪幾個，在下面一排圖形裡把它們圈出來。', body: Q(rep(8, one), 2, { fs: 11, tight: 1, st: 'justify-items:center' }), ans: A(ans) };
  });
  W.add('vis', '線條追蹤', '易：4 條線｜中：5 條線｜難：6 條線（各 3 題）', (r, L) => {
    const n = lv(L, 4, 5, 6), ans = [], H = 70, sp = (H - 20) / (n - 1), bs = Math.min(12, sp - 1.5), y = i => 10 + i * sp;
    const one = () => { const pm = r.until(() => r.shuf(rep(n, i => i)), p => p.some((v, i) => v !== i)); ans.push(pm.map((v, i) => 'ABCDEF'[i] + '→' + (v + 1)).join(' '));
      let s = ''; pm.forEach((v, i) => { const m1 = y(r.int(0, n - 1)), m2 = y(r.int(0, n - 1)); s += `<path d="M20 ${y(i)} C70 ${m1}, 100 ${m2}, 158 ${y(v)}" fill="none" stroke="#111" stroke-width="1"/><text x="9" y="${y(i) + 3.4}" font-size="9.5" font-weight="700" text-anchor="middle">${'ABCDEF'[i]}</text><rect x="161" y="${y(i) - bs / 2}" width="${bs}" height="${bs}" fill="none" stroke="#111" stroke-width=".7"/>`; });
      return SVG(180, H, s, 172); };
    return { tip: '用眼睛（或手指）沿著線走，看每個字母的線通到右邊哪個框，把字母寫進那個框框裡。', body: ROW(rep(3, one), 0, 'flex-direction:column;align-items:center;gap:6mm'), ans: A(ans) + '（數字＝右邊由上往下第幾個框）' };
  });
  W.add('vis', '迷宮', '易：13×8 兩座｜中：18×11 兩座｜難：24×30 一大座', (r, L) => ({ tip: '從左上角的「起」走到右下角的「終」。先用眼睛找路，再用筆畫出來，盡量不要碰到牆。' + (L < 3 ? '兩座迷宮都要走完。' : ''), body: `<div class="colx" style="align-items:center;gap:6mm">${L === 3 ? maze(r, 24, 30, 166) : rep(2, () => maze(r, lv(L, 13, 18, 0), lv(L, 8, 11, 0), 164)).join('')}</div>` }));
  W.add('vis', '座標定位', '易：6×6、18 題｜中：7×7、24 題｜難：8×8、28 題', (r, L) => {
    const n = lv(L, 6, 7, 8), k = lv(L, 18, 24, 28), s = lv(L, 17, 15.5, 14), cells = r.sample(rep(n * n, i => i), k), sy = L === 1 ? '○△✕' : '○△✕□☆', m = sy.length;
    const qs = cells.map((c, i) => `在 <b class="nm">${'ABCDEFGH'[c % n]}${Math.floor(c / n) + 1}</b> 畫 ${sy[i % m]}`);
    const grid = G([[{ t: '', k: 'none' }].concat(rep(n, j => ({ t: 'ABCDEFGH'[j], k: 'none' })))].concat(rep(n, i => [{ t: i + 1, k: 'none' }].concat(rep(n, () => '')))), s, 14, 'nmf');
    return { tip: '英文字母是直排、數字是橫排。照下面的指示，一題一題在正確的格子裡畫上符號。', body: `<div style="align-self:center;margin-right:${s}mm">${grid}</div>` + Q(qs, lv(L, 3, 4, 4), { fs: lv(L, 17, 15.5, 14.5), tight: 1, st: 'gap:1mm 3mm' }), ans: cells.map((c, i) => 'ABCDEFGH'[c % n] + (Math.floor(c / n) + 1) + sy[i % m]).join(' ') };
  });
  W.add('vis', '照指令走格子', '易：6×6、8 步｜中：8×8、10 步｜難：10×10、12 步（各 3 題）', (r, L) => {
    const n = lv(L, 6, 8, 10), k = lv(L, 8, 10, 12), c = 10, ans = [];
    const one = () => { let x = r.int(1, n - 2), y = r.int(1, n - 2); const sx = x, sy = y, st = []; let last = -1;
      for (let i = 0; i < k; i++) { const o = r.until(() => { const d = r.int(0, 3), m = r.int(1, 3); return [d, m]; }, ([d, m]) => { const X = x + [0, 0, -1, 1][d] * m, Y = y + [-1, 1, 0, 0][d] * m; return d !== last && (d ^ 1) !== last && X >= 0 && X <= n && Y >= 0 && Y <= n; }); last = o[0]; x += [0, 0, -1, 1][o[0]] * o[1]; y += [-1, 1, 0, 0][o[0]] * o[1]; st.push('↑↓←→'[o[0]] + o[1]); }
      let s = ''; for (let i = 0; i <= n; i++) s += `<path d="M0 ${i * c}H${n * c}M${i * c} 0V${n * c}" stroke="#999" stroke-width=".4"/>`;
      ans.push((`終點在起點${x - sx === 0 ? '' : (x > sx ? '右' : '左') + Math.abs(x - sx) + '格'}${y - sy === 0 ? '' : (y > sy ? '下' : '上') + Math.abs(y - sy) + '格'}`).replace(/起點$/, '起點（回到原位）'));
      return ROW([SVG(n * c + 4, n * c + 4, `<g transform="translate(2 2)">${s}<circle cx="${sx * c}" cy="${sy * c}" r="2.2"/></g>`, 70), `<div class="steps nm" style="display:grid;grid-template-columns:repeat(4,auto);gap:3mm 3mm;font-size:18pt">${st.map((t, i) => `<span><small style="font-size:8pt;font-weight:500;color:#666">${i + 1} </small>${t}</span>`).join('')}</div>`], 8, 'justify-content:center'); };
    return { tip: '從黑點出發，照右邊的指令依序沿著格線畫線。例如「→3」是往右走 3 格，「↑2」是往上走 2 格。', body: rep(3, one).join(''), ans: A(ans) };
  });
  W.add('vis', '時鐘畫指針', '易：整點、半點｜中：5 分鐘為單位｜難：任意分鐘（各 12 題）', (r, L) => {
    const qs = rep(12, () => [r.int(1, 12), L === 1 ? r.pick([0, 30]) : L === 2 ? r.int(0, 11) * 5 : r.int(0, 59)]);
    return { tip: '看時鐘下面的時間，在鐘面上畫出短針（時針）和長針（分針）。', body: Q(qs.map(([h, m]) => `<div class="colx" style="align-items:center">${clock(h, m, false, 42)}<b class="nm" style="font-size:17pt">${tstr(h, m)}</b></div>`), 3, { nonum: 1, st: 'justify-items:center' }) };
  });
  W.add('vis', '影子配對', '易：8 組｜中：10 組｜難：12 組（連線後寫出名稱）', (r, L) => {
    const SHAD = '香蕉 葡萄 鳳梨 大象 魚 兔子 馬 雞 汽車 公車 腳踏車 火車 輪船 眼鏡 鑰匙 手錶 鞋子 書 椅子 襪子 紅蘿蔔 玉米 牛奶 麵包 茄子'.split(' ');
    const n = lv(L, 8, 10, 12), it = r.sample(ITEMS.filter(x => SHAD.includes(x.n)), n), sh = r.shuf(rep(n, i => i)), mm = lv(L, 15, 13, 11.5);
    return { tip: '左邊是圖案，右邊是它們的黑色影子。用線把圖案和它的影子連起來，再在影子旁邊的橫線寫出它是什麼。', body: match(it.map(x => EM(x.e, mm)), sh.map(i => `<span class="row" style="gap:3mm">${EM(it[i].e, mm, true)}${B(26)}</span>`), 13), ans: A(sh.map(i => it[i].n)) + '（右邊由上到下）' };
  });
  W.add('vis', '拼圖缺一塊', '易：5×5、缺 2×2｜中：6×6、缺 2×2｜難：7×7、缺 3×3（各 8 題）', (r, L) => {
    const n = lv(L, 5, 6, 7), s = lv(L, 7, 5.9, 5), h = lv(L, 2, 2, 3), os = lv(L, 5, 5, 3.8), ans = [];
    const out = rep(8, () => {
      const p = pat(r, n, .5), y = r.int(0, n - h), x = r.int(0, n - h), piece = rep(h, i => rep(h, j => p[y + i][x + j])), opts = [piece], seen = new Set([pkey(piece)]);
      while (opts.length < 4) { const q = L === 3 ? tweak(r, piece, r.int(1, 2)) : rep(h, () => rep(h, () => r.int(0, 1))); if (!seen.has(pkey(q))) { seen.add(pkey(q)); opts.push(q); } }
      const sh = r.shuf(opts); ans.push('ABCD'[sh.indexOf(piece)]);
      const big = G(p.map((row, i) => row.map((v, j) => (i >= y && i < y + h && j >= x && j < x + h) ? { k: 'hole', t: '' } : { k: v ? 'on' : '' })), s, 8, 'mini');
      return ROW([big, `<div style="display:grid;grid-template-columns:auto auto;gap:2mm 3mm">${sh.map((q, i) => `<div class="opt"><b>${'ABCD'[i]}</b>${mini(q, os)}</div>`).join('')}</div>`], 4, 'justify-content:center;align-items:center');
    });
    return { tip: '左邊的大圖少了一塊（灰色的地方）。從右邊選出剛好可以補上的那一塊，把代號圈起來。', body: Q(out, 2, { fs: 11, tight: 1, st: 'justify-items:center' }), ans: A(ans) };
  });
})();

/* ===== 語言（14） ===== */
(() => {
  W.add('lang', '詞語搜尋', '易：10×10、8 個詞｜中：12×12、12 個詞｜難：14×14、16 個詞含斜向', (r, L) => {
    const n = lv(L, 10, 12, 14), k = lv(L, 8, 12, 16), g = rep(n, () => rep(n, () => '')), words = [];
    for (const w of r.shuf(ITEMS.map(x => x.n).filter(x => x.length >= 2).concat(IDIOMS.slice(0, 20)))) {
      if (words.length >= k) break;
      for (let t = 0; t < 60; t++) { const [dy, dx] = r.pick(L === 3 ? [[0, 1], [1, 0], [1, 1]] : [[0, 1], [1, 0]]), y = r.int(0, n - 1 - dy * (w.length - 1)), x = r.int(0, n - 1 - dx * (w.length - 1)); if (y < 0 || x < 0) continue; if ([...w].every((ch, i) => !g[y + dy * i][x + dx * i] || g[y + dy * i][x + dx * i] === ch)) { [...w].forEach((ch, i) => g[y + dy * i][x + dx * i] = ch); words.push(w); break; } }
    }
    const used = new Set(words.join(''));
    const fill = FILLCH.split('').filter(c => !used.has(c));
    return { tip: `下面的詞語藏在方格裡，方向是由左到右、由上到下${L === 3 ? '或斜向右下' : ''}。找到就圈起來，並在詞語旁邊打勾。`, body: G(g.map(row => row.map(c => c || r.pick(fill))), 166 / n, lv(L, 21, 18, 15)) + `<div class="words" style="font-size:${lv(L, 15, 14, 12.5)}pt;gap:2mm 3mm">${words.map(w => `<span>☐ ${w}</span>`).join('')}</div>` };
  });
  W.add('lang', '成語填空', '易：三選一、16 題｜中：填 1 個字、20 題｜難：填 2 個字、20 題', (r, L) => {
    const qs = r.sample(IDIOMS, lv(L, 16, 20, 20)).map(w => { const hid = r.sample([0, 1, 2, 3], L === 3 ? 2 : 1), a = hid.slice().sort().map(i => w[i]).join(''); return [[...w].map((c, i) => hid.includes(i) ? BX(10.5, 10.5) : `<b>${c}</b>`).join('') + (L === 1 ? `<span class="choice" style="margin-left:6mm;padding:.6mm 3mm">${r.shuf([a].concat(r.sample(FILLCH.split('').filter(c => c !== a), 2))).join('　')}</span>` : ''), a]; });
    return { tip: L === 1 ? '從右邊三個字裡選一個填進框框，完成四字成語。' : '把空格填上正確的字，完成四字成語。', body: Q(qs.map(q => q[0]), 2, { fs: lv(L, 18, 21, 21), tight: 1 }), ans: A(qs.map(q => q[1])) };
  });
  W.add('lang', '反義詞連連看', '易：連 8 組、寫 8 個｜中：連 10 組、寫 12 個｜難：連 12 組、寫 16 個', (r, L) => {
    const n = lv(L, 8, 10, 12), m = lv(L, 8, 12, 16), all = r.sample(OPP, n + m), ps = all.slice(0, n), ws = all.slice(n).map(p => r() < .5 ? p : p[1] + p[0]), right = r.shuf(ps.map(p => p[1]));
    return { tip: '上半：左邊每個字，在右邊都有一個意思相反的字，用線連起來。下半：在框框裡寫出意思相反的字。', body: match(ps.map(p => p[0]), right, lv(L, 21, 19, 17)) + '<div class="sep"></div>' + Q(ws.map(p => `<b>${p[0]}</b> ↔ ${BX(11, 10.5)}`), 4, { fs: 19, tight: 1, st: 'flex:none;gap:3mm 4mm' }), ans: ps.map(p => p[0] + '↔' + p[1]).join('　') + '；' + A(ws.map(p => p[1])) };
  });
  W.add('lang', '量詞填空', '易：有提示字可選、21 題｜中：自己填、24 題｜難：自己填、27 題', (r, L) => {
    const qs = r.sample(MEAS, lv(L, 21, 24, 27));
    return { tip: '在框框裡填上合適的量詞，例如「一（隻）狗」。' + (L === 1 ? `<br>可以用的字：<b>${r.shuf([...new Set(qs.map(q => q[0]))]).join('　')}</b>` : ''), body: Q(qs.map(q => `一 ${BX(11.5, 11)} ${q[1]}`), 3, { fs: lv(L, 20, 20, 19), tight: 1 }), ans: A(qs.map(q => q[0])) };
  });
  W.add('lang', '分類說說看', '易：4 類各 4 個｜中：5 類各 5 個｜難：6 類各 6 個', (r, L) => {
    const k = lv(L, 4, 5, 6), cs = r.sample(NAMECATS, lv(L, 4, 5, 6));
    return { tip: `每一類請寫出 ${k} 個。想不到字怎麼寫可以用注音，或請旁邊的人幫忙寫。`, body: Q(cs.map(c => `<div class="colx" style="gap:5mm;width:100%"><b>寫出 ${k} 種「${c}」</b><div class="lines">${rep(k, () => B(lv(L, 36, 28, 23))).join('')}</div></div>`), 1, { fs: lv(L, 19, 17, 15), st: 'justify-items:stretch' }) };
  });
  W.add('lang', '拆字組字', '易：兩個字合成一個字｜中：把一個字拆成兩部分｜難：混合（各 16–18 題）', (r, L) => {
    const qs = r.sample(SPLIT, lv(L, 16, 16, 18)).map(s => { const rev = L === 2 || (L === 3 && r() < .5); return rev ? [`<b>${s[2]}</b> ＝ ${BX(12, 12)} ＋ ${BX(12, 12)}`, s[0] + '＋' + s[1]] : [`<b>${s[0]}</b> ＋ <b>${s[1]}</b> ＝ ${BX(12, 12)}`, s[2]]; });
    return { tip: '國字可以拆開，也可以組合。例如「日」＋「月」＝「明」。把框框填上正確的字。', body: Q(qs.map(q => q[0]), 2, { fs: 22, tight: 1 }), ans: A(qs.map(q => q[1])) };
  });
  W.add('lang', '句子重組', '易：4 張詞卡｜中：4–5 張｜難：5–6 張（各 8 句）', (r, L) => {
    const qs = r.sample(SENT.filter(s => L === 1 ? s.length === 4 : L === 2 ? s.length <= 5 : s.length >= 5), 8);
    return { tip: '把打亂的詞卡重新排成一句通順的話，寫在橫線上。', body: Q(qs.map(s => `<div class="colx" style="gap:3mm;width:100%"><div>${r.until(() => r.shuf(s), x => x.join('') !== s.join('')).map(w => `<span class="card" style="margin-right:2.2mm;padding:.8mm 3mm">${w}</span>`).join('')}</div>${B(160)}</div>`), 1, { fs: lv(L, 17, 16, 14.5), st: 'justify-items:stretch' }), ans: A(qs.map(s => s.join(''))) };
  });
  W.add('lang', '找錯字', '易：10 句｜中：12 句｜難：14 句', (r, L) => {
    const qs = r.sample(TYPO, lv(L, 10, 12, 14));
    return { tip: '每一句裡有一個錯字。把錯字圈起來，並在框框裡寫上正確的字。', body: Q(qs.map(q => `<span style="letter-spacing:2pt">${q[0].replace(q[1], q[2])}。</span><span style="margin-left:auto">${BX(12, 11)}</span>`), 1, { fs: lv(L, 21, 19, 17), st: 'justify-items:stretch' }), ans: A(qs.map(q => `${q[2]}→${q[1]}`)) };
  });
  W.add('lang', '俗語接下句', '易：連連看 10 句｜中：有提示可選 12 句｜難：自己寫 12 句', (r, L) => {
    const ps = r.sample(PROV, lv(L, 10, 12, 12));
    if (L === 1) return { tip: '左邊是俗語的上半句，用線連到右邊正確的下半句。', body: match(ps.map(p => p[0]), r.shuf(ps.map(p => p[1])), 17), ans: ps.map(p => p.join('，')).join('；') };
    return { tip: '寫出俗語的下半句。' + (L === 2 ? `<br>提示：${r.shuf(ps.map(p => p[1])).join('／')}` : ''), body: Q(ps.map(p => `${p[0]}，${B(78)}`), 1, { fs: 17 }), ans: A(ps.map(p => p[1])) };
  });
  W.add('lang', '詞語分類表', '易：3 類 15 個詞｜中：4 類 20 個詞｜難：5 類 30 個詞', (r, L) => {
    const per = lv(L, 5, 5, 6), cs = r.sample(ICATS, lv(L, 3, 4, 5)), ws = r.shuf(cs.flatMap(c => r.sample(byCat(c), per)));
    return { tip: '把上面的詞語分類，寫進下面對應的欄位裡。寫過的詞可以劃掉。', body: `<div class="words" style="font-size:${lv(L, 19, 17, 15)}pt;gap:2mm 3.5mm">${ws.map(w => `<span>${w.n}</span>`).join('')}</div>` + G([cs.map(c => ({ t: c, k: 'sum' })), ...rep(per, () => cs.map(() => ''))], 0, 15, 'wide full tall'), ans: cs.map(c => c + '：' + ws.filter(w => w.c === c).map(w => w.n).join('、')).join('；') };
  });
  W.add('lang', '字頭造詞', '易：8 個字各 2 個詞｜中：10 個字各 3 個詞｜難：10 個字各 4 個詞', (r, L) => {
    const cs = r.sample(HEADS, lv(L, 8, 10, 10)), k = lv(L, 2, 3, 4);
    return { tip: `用每個字開頭造詞，例如「花」→ 花園、花生。每個字寫 ${k} 個。`, body: Q(cs.map(c => rep(k, () => `<b>${c}</b>${B(lv(L, 56, 34, 26))}`).join('　')), 1, { fs: lv(L, 22, 19, 18), nonum: 1 }) };
  });
  W.add('lang', '猜謎語', '易：三選一、8 題｜中：自己猜、8 題｜難：自己猜、10 題', (r, L) => {
    const qs = r.sample(RIDD, lv(L, 8, 8, 10)), all = RIDD.map(x => x[1]);
    return { tip: '唸一唸謎語，猜猜看是什麼東西。', body: Q(qs.map(q => `<div class="colx" style="gap:1.5mm;width:100%"><div>${q[0]}。</div><div>答案：${L === 1 ? r.shuf([q[1]].concat(r.sample(all.filter(a => a !== q[1]), 2))).map(o => '☐ ' + o).join('　　') : B(50)}</div></div>`), 1, { fs: lv(L, 16.5, 16.5, 14.5), st: 'justify-items:stretch' }), ans: A(qs.map(q => q[1])) };
  });
  W.add('lang', '詞語接龍', '易：7 題各接 3 個｜中：7 題各接 5 個｜難：8 題各接 7 個', (r, L) => {
    const k = lv(L, 3, 5, 7), qs = r.sample(CHAIN0, lv(L, 7, 7, 8));
    return { tip: '用前一個詞的最後一個字當開頭，接下一個詞。例如：天空 → 空氣 → 氣球。', body: Q(qs.map(w => `<b>${w}</b>` + rep(k, () => ` → ${B(lv(L, 32, 18, 12))}`).join('')), 1, { fs: lv(L, 21, 18, 15) }) };
  });
  W.add('lang', '看圖寫名稱', '易：16 個、有詞可選｜中：20 個｜難：24 個', (r, L) => {
    const it = r.sample(ITEMS, lv(L, 16, 20, 24));
    return { tip: '看圖，把它的名稱寫在下面的橫線上。' + (L === 1 ? `<br>可以用的詞：<b>${r.shuf(it.map(x => x.n)).join('、')}</b>` : ''), body: Q(it.map(x => `<div class="colx" style="align-items:center;gap:2mm">${EM(x.e, lv(L, 17, 15, 13))}${B(30)}</div>`), 4, { nonum: 1, st: 'justify-items:center' }), ans: A(it.map(x => x.n)) };
  });
})();
