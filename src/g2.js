'use strict';
/* ===== 記憶（10）：上半記憶、對摺後下半作答 ===== */
(() => {
  /* 延遲回想：記住 → 做一小段計算（干擾）→ 再回想，拉長到 5 分鐘以上 */
  const delay = (r, L) => {
    const qs = rep(lv(L, 12, 16, 16), () => { if (L === 3) { const a = r.int(11, 89), b = r.int(2, 9); return r() < .5 ? `${a} + ${b}` : `${a} − ${b}`; } const M = lv(L, 10, 20, 0); if (r() < .5) { const a = r.int(1, M - 1), b = r.int(1, M - a); return `${a} + ${b}`; } const a = r.int(2, M), b = r.int(1, a - 1); return `${a} − ${b}`; });
    return `<div class="mmid"><div class="mlab">先別急著回答！把這幾題算完（大約 2 分鐘），再往下回想</div>${Q(qs.map(q => N(q + ' = ') + BX(10, 8)), 4, { fs: 14, nonum: 1, st: 'flex:none;gap:2.4mm 4mm' })}</div>`;
  };
  const add = (name, skill, gen) => W.add('mem', name, skill, (r, L) => { const o = gen(r, L); o.body = o.body.replace('<!--D-->', delay(r, L)); return o; });
  add('圖形記憶', '易：記 4 個｜中：記 6 個｜難：記 8 個（含延遲回想）', (r, L) => {
    const n = lv(L, 4, 6, 8), all = r.shuf(rep(8, i => [i, 0]).concat(rep(8, i => [i, 1]))), tg = all.slice(0, n), opts = r.shuf(all.slice(0, Math.min(16, n * 2 + 2)));
    const d = ([k, f], mm) => shs(k, mm, f ? '#222' : 'none');
    return { tip: '先記住上面的圖形（顏色也要記），再把紙往後摺，在下面把剛剛看過的圖形圈起來。', body: memo(ROW(tg.map(t => d(t, lv(L, 24, 20, 15))), 4, 'justify-content:center'), `<div class="mq">剛剛看過哪些？圈起來：</div>` + ROW(opts.map(t => d(t, 15)), 5, 'justify-content:center;flex-wrap:wrap')), ans: tg.map(([k, f]) => (f ? '黑色' : '白色') + SHN[k]).join('、') };
  });
  add('數字記憶', '易：4 位數｜中：6 位數｜難：8 位數（各 4 串，含延遲回想）', (r, L) => {
    const n = lv(L, 4, 6, 8), qs = rep(4, () => rep(n, () => r.int(0, 9)).join(' '));
    return { tip: '先記住上面四串數字，再把紙往後摺，在下面照順序寫出來。', body: memo(Q(qs.map(N), 1, { fs: lv(L, 27, 24, 21) }), Q(rep(4, () => B(130)), 1, { fs: 17 }), '每串看 20 秒'), ans: A(qs) };
  });
  add('詞語記憶', '易：記 6 個｜中：記 9 個｜難：記 12 個（含延遲回想）', (r, L) => {
    const n = lv(L, 6, 9, 12), all = r.sample(ITEMS, n * 2), tg = all.slice(0, n), sh = r.shuf(all);
    return { tip: '先唸一遍並記住上面的詞語，再把紙往後摺，在下面把剛剛看過的詞語圈起來。', body: memo(`<div class="words" style="font-size:${lv(L, 21, 18, 16)}pt;gap:2mm 4mm">${tg.map(t => `<span>${t.n}</span>`).join('')}</div>`, `<div class="mq">剛剛看過哪些詞？圈起來：</div><div class="words" style="font-size:${lv(L, 18, 16, 14)}pt;gap:2mm 3mm">${sh.map(t => `<span>${t.n}</span>`).join('')}</div>`), ans: tg.map(t => t.n).join('、') };
  });
  add('位置記憶', '易：3×3、3 個點｜中：4×4、5 個點｜難：5×5、7 個點（各 3 格，含延遲回想）', (r, L) => {
    const n = lv(L, 3, 4, 5), k = lv(L, 3, 5, 7), s = lv(L, 17, 13, 10.5);
    const gs = rep(3, () => { const on = r.sample(rep(n * n, i => i), k); return rep(n, i => rep(n, j => on.includes(i * n + j) ? '●' : '')); });
    return { tip: '記住上面三個方格裡黑點的位置，再把紙往後摺，在下面的空方格畫出黑點。', body: memo(ROW(gs.map(g => G(g, s, s * 2, 'thick')), 6, 'justify-content:center'), ROW(gs.map(g => G(g.map(row => row.map(() => '')), s, 12, 'thick')), 6, 'justify-content:center')) };
  });
  add('購物清單記憶', '易：5 樣｜中：7 樣｜難：9 樣（含延遲回想）', (r, L) => {
    const n = lv(L, 5, 7, 9), it = r.sample(ITEMS.filter(x => x.c === '水果' || x.c === '食物'), n + 2), buy = it.slice(0, n).map(x => [x, r.int(1, 5)]);
    const qs = r.sample(buy, lv(L, 3, 4, 5)).map(([x, q]) => [`${x.n}買了幾個？ ${B(20)}`, q + ' 個']).concat(r.shuf([it[n], buy[0][0]]).map(x => [`有沒有買${x.n}？　☐ 有　☐ 沒有`, x === it[n] ? '沒有' : '有']));
    return { tip: '想像你要去買東西。先記住上面的購物清單，再把紙往後摺，回答下面的問題。', body: memo(`<div class="list2" style="font-size:${lv(L, 18, 16, 14)}pt;gap:1.5mm 8mm">${buy.map(([x, q]) => `<div>${EM(x.e, lv(L, 9, 8, 7))} ${x.n} <b class="nm">${q}</b> 個</div>`).join('')}</div>`, Q(qs.map(q => q[0]), 1, { fs: 14.5 })), ans: A(qs.map(q => q[1])) };
  });
  add('配對記憶', '易：5 組｜中：7 組｜難：9 組（含延遲回想）', (r, L) => {
    const n = lv(L, 5, 7, 9), it = r.sample(ITEMS, n), nums = r.sample(rep(9, i => i + 1).concat(rep(n, i => i + 10)), n), sh = r.shuf(rep(n, i => i));
    const cell = (i, v) => `<div class="pair">${EM(it[i].e, lv(L, 13, 11.5, 10))}<span class="nm" style="font-size:16pt">${v}</span></div>`;
    return { tip: '每個圖案配一個數字。先記住，再把紙往後摺，在下面寫出每個圖案的數字。', body: memo(ROW(rep(n, i => cell(i, nums[i])), 4, 'justify-content:center;flex-wrap:wrap'), ROW(sh.map(i => cell(i, BX(11, 10))), 4, 'justify-content:center;flex-wrap:wrap')), ans: sh.map(i => it[i].n + '=' + nums[i]).join('，') };
  });
  add('短文回憶', '易：4 題｜中：6 題｜難：7 題、內容較長（含延遲回想）', (r, L) => {
    const who = r.pick(PEOPLE), t = r.pick(['早上八點', '早上九點半', '下午兩點', '下午四點']), place = r.pick(['市場', '超市', '水果攤', '雜貨店']), q = r.int(2, 6), f = r.pick(byCat('水果')).n, o = r.pick(['一瓶醬油', '一包米', '一盒雞蛋', '一條吐司']), cost = r.int(8, 45) * 10, meet = r.until(() => r.pick(PEOPLE), x => x !== who), wx = r.pick(['出大太陽', '下著小雨', '風很大', '天氣很涼爽']), by = r.pick(['走路', '騎腳踏車', '搭公車']);
    const txt = `${who}今天${t}${L > 1 ? by : ''}去${place}，買了 ${q} 個${f}和${o}，一共花了 ${cost} 元。` + (L > 1 ? `回家的路上遇到${meet}，兩個人聊了一會兒。` : '') + (L > 2 ? `那天${wx}，${who}回到家已經快要吃飯了。` : '');
    const qs = [['誰去買東西？', who], [`買了幾個${f}？`, q + ' 個'], ['一共花了多少錢？', cost + ' 元'], ['路上遇到誰？', meet], ['幾點出門的？', t], ['怎麼去的？', by], ['那天天氣怎麼樣？', wx]];
    const use = L === 1 ? [0, 1, 2, 4] : L === 2 ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6];
    return { tip: '把上面的短文唸兩遍並記住，再把紙往後摺，回答下面的問題。', body: memo(`<p class="story" style="font-size:${lv(L, 19, 17, 15.5)}pt;line-height:1.6">${txt}</p>`, Q(use.map(i => qs[i][0] + ' ' + B(60)), 1, { fs: lv(L, 15, 14, 13) }), '唸兩遍'), ans: A(use.map(i => qs[i][1])) };
  });
  add('人物資料記憶', '易：3 個人｜中：4 個人｜難：5 個人（含延遲回想）', (r, L) => {
    const n = lv(L, 3, 4, 5), ps = r.sample(PEOPLE, n), js = r.sample(JOBS, n), hs = r.sample(HOBBY, n);
    const qs = r.shuf(rep(n, i => [`誰是${js[i]}？`, ps[i]]).concat(rep(n, i => [`${ps[i]}喜歡做什麼？`, hs[i]]))).slice(0, lv(L, 4, 6, 8));
    return { tip: '記住每個人的職業和興趣，再把紙往後摺，回答下面的問題。', body: memo(G([['姓名', '職業', '興趣']].concat(rep(n, i => [ps[i], js[i], hs[i]])), 44, lv(L, 17, 15, 13.5), 'wide full slim'), Q(qs.map(q => q[0] + ' ' + B(40)), lv(L, 1, 2, 2), { fs: lv(L, 15, 13.5, 13), tight: 1 })), ans: A(qs.map(q => q[1])) };
  });
  add('順序記憶', '易：5 個｜中：6 個｜難：8 個（含延遲回想）', (r, L) => {
    const n = lv(L, 5, 6, 8), it = r.sample(ITEMS, n), sh = r.shuf(rep(n, i => i)), mm = lv(L, 15, 13, 11);
    return { tip: '記住上面圖案出現的順序，再把紙往後摺，在下面每個圖案的框裡寫上它是第幾個。', body: memo(ROW(it.map((x, i) => (i ? '<span class="arr2">→</span>' : '') + EM(x.e, mm)), 2, 'justify-content:center'), ROW(sh.map(i => `<div class="pair">${EM(it[i].e, mm)}${BX(12, 11)}</div>`), 5, 'justify-content:center;flex-wrap:wrap')), ans: sh.map(i => it[i].n + ' 第' + (i + 1)).join('，') };
  });
  add('生活號碼記憶', '易：2 組號碼｜中：3 組｜難：4 組（含延遲回想）', (r, L) => {
    const d = k => rep(k, () => r.int(0, 9)).join('');
    const all = [['女兒家的電話', `(02) 5550-${d(4)}`], ['要搭的公車', `${r.int(2, 9)}${d(2)} 號`], ['朋友家的門牌', `${r.pick(['中山', '和平', '民生', '光復'])}路 ${r.int(11, 299)} 號 ${r.int(2, 9)} 樓`], ['下次回診時間', `${r.int(1, 12)} 月 ${r.int(1, 28)} 日${r.pick(['上午', '下午'])} ${r.int(1, 11)} 點`]].slice(0, lv(L, 2, 3, 4));
    return { tip: '記住上面的生活資訊（都是練習用的虛構號碼），再把紙往後摺，在下面寫出來。', body: memo(Q(all.map(a => `${a[0]}：<b class="nm">${a[1]}</b>`), 1, { fs: lv(L, 21, 19, 17), nonum: 1 }), Q(all.map(a => `${a[0]}：${B(90)}`), 1, { fs: 15.5, nonum: 1 })), ans: all.map(a => a[1]).join('；') };
  });
})();

/* ===== 邏輯推理（14） ===== */
(() => {
  const sud = (name, n, br, bc, giv, per, s, fs) => W.add('logic', name, `易：提示 ${giv[0]} 格｜中：${giv[1]} 格｜難：${giv[2]} 格（每張 ${per} 題）`, (r, L) => {
    const ps = rep(per, () => sudoku(r, n, br, bc, giv[L - 1]));
    return { tip: `每一橫排、每一直排、每個粗線框裡，數字 1 到 ${n} 都只能出現一次。`, body: Q(ps.map(x => sudG(x.p, n, br, bc, s, fs)), per > 2 ? 2 : 1, { fs: 11, st: 'justify-items:center' }), ans: ps.map((x, i) => `<div class="ansg">(${i + 1})${sudG(x.s, n, br, bc, n > 6 ? 4.2 : 5, n > 6 ? 8 : 9, v => v, x.p)}</div>`).join('') };
  });
  sud('數獨 四宮格', 4, 2, 2, [9, 7, 5], 8, 13.5, 24);
  sud('數獨 六宮格', 6, 2, 3, [20, 15, 12], 6, 11.8, 20);
  sud('數獨 九宮格', 9, 3, 3, [44, 36, 30], 2, 11.6, 20);
  W.add('logic', '圖形數獨', '易：提示 9 格｜中：7 格｜難：5 格（各 6 題）', (r, L) => {
    const ks = r.sample(rep(8, i => i), 4), ps = rep(6, () => sudoku(r, 4, 2, 2, lv(L, 9, 7, 5)));
    return { tip: `用 ${ks.map(k => shs(k, 6)).join(' ')} 四種圖形把空格畫滿：每一橫排、直排、粗線框裡，每種圖形只能出現一次。`, body: Q(ps.map(x => sudG(x.p, 4, 2, 2, 15, 12, v => v ? shs(ks[v - 1], 10.5) : '')), 2, { fs: 11, st: 'justify-items:center' }), ans: ps.map((x, i) => `<div class="ansg">(${i + 1})${sudG(x.s, 4, 2, 2, 6, 8, v => shs(ks[v - 1], 4.6), x.p)}</div>`).join('') };
  });
  W.add('logic', '圖形規律接龍', '易：兩個一組｜中：三個一組｜難：圖形和顏色一起變（各 12 題）', (r, L) => {
    const ans = [], out = rep(12, () => {
      const u = r.pick(lv(L, [[0, 1], [0, 0, 1], [0, 1, 1]], [[0, 1, 2], [0, 0, 1, 2], [0, 1, 1, 2], [0, 1, 0, 2]], [[0, 1, 2], [0, 1, 2, 3], [0, 1, 0, 2]])), ks = r.sample(rep(8, i => i), 4), fu = L === 3 ? r.pick([[0, 1], [0, 0, 1], [0, 1, 2]]) : [0];
      const at = i => shs(ks[u[i % u.length]], 11.5, FILLS[fu[i % fu.length]]);
      ans.push([7, 8, 9].map(i => (L === 3 ? ['白', '黑', '灰'][fu[i % fu.length]] || '' : '') + SHN[ks[u[i % u.length]]]).join('、'));
      return rep(7, at).join('') + BX(12, 12) + BX(12, 12) + BX(12, 12);
    });
    return { tip: '找出圖形排列的規律，在最後三個框框裡畫出接下來的圖形。', body: Q(out, 1, { fs: 12 }), ans: A(ans) };
  });
  W.add('logic', '圖形矩陣推理', '易：圖形與數量｜中：圖形輪替｜難：圖形、數量、顏色一起變（各 6 題）', (r, L) => {
    const ans = [], cell = (k, n, f, mm = 4.3) => `<span class="mc">${rep(n, () => shs(k, mm, FILLS[f])).join('')}</span>`;
    const out = rep(6, () => {
      const ks = r.sample(rep(8, i => i), 3), fs = r.shuf([0, 1, 2]);
      const at = (i, j) => L === 1 ? [ks[i], j + 1, 0] : L === 2 ? [ks[(i + j) % 3], i + 1, 0] : [ks[(i + j) % 3], j + 1, fs[i]];
      const right = at(2, 2), opts = [right], seen = new Set([right.join()]);
      while (opts.length < 4) { const o = [r.pick(ks), r.int(1, 3), L === 3 ? r.int(0, 2) : 0]; if (!seen.has(o.join())) { seen.add(o.join()); opts.push(o); } }
      const sh = r.shuf(opts); ans.push('ABCD'[sh.indexOf(right)]);
      return ROW([G(rep(3, i => rep(3, j => i === 2 && j === 2 ? '<b style="font-size:17pt">？</b>' : cell(...at(i, j)))), 16, 10, 'thick'),
        `<div class="colx" style="gap:1.6mm">${sh.map((o, i) => `<div class="opt2" style="min-width:24mm;min-height:10mm;font-size:12pt;padding:.8mm 2mm;gap:2mm"><b>${'ABCD'[i]}</b>${cell(...o)}</div>`).join('')}</div>`], 3, 'justify-content:center');
    });
    return { tip: '觀察九宮格裡橫排和直排的變化規律，從右邊選出「？」應該放哪一個，把代號圈起來。', body: Q(out, 2, { fs: 11, tight: 1, st: 'justify-items:center' }), ans: A(ans) };
  });
  W.add('logic', '行列和填數', '易：3×3 缺 2 格｜中：3×3 缺 4 格｜難：4×4 缺 6 格（各 6 題）', (r, L) => {
    const n = lv(L, 3, 3, 4), k = lv(L, 2, 4, 6), ans = [], s = lv(L, 16, 16, 13);
    const out = rep(6, () => {
      const g = rep(n, () => rep(n, () => r.int(1, 9)));
      const hid = r.until(() => r.sample(rep(n * n, i => i), k), h => { const u = new Set(h); let ch = true; while (ch) { ch = false; for (let i = 0; i < n; i++) { const a = rep(n, j => i * n + j).filter(x => u.has(x)), b = rep(n, j => j * n + i).filter(x => u.has(x)); if (a.length === 1) { u.delete(a[0]); ch = true; } if (b.length === 1) { u.delete(b[0]); ch = true; } } } return u.size === 0; });
      ans.push(hid.slice().sort((a, b) => a - b).map(i => g[Math.floor(i / n)][i % n]).join('、'));
      const rows = g.map((row, i) => row.map((v, j) => hid.includes(i * n + j) ? '' : v).concat({ t: row.reduce((a, b) => a + b), k: 'sum' }));
      rows.push(rep(n, j => ({ t: g.reduce((a, row) => a + row[j], 0), k: 'sum' })).concat({ t: '', k: 'none' }));
      return G(rows, s, lv(L, 19, 19, 16), 'nmf');
    });
    return { tip: '灰色格子是那一排（橫的或直的）數字的總和。把空格裡的數字算出來。', body: Q(out, 2, { fs: 12, st: 'justify-items:center' }), ans: A(ans) + '（由左到右、由上到下）' };
  });
  W.add('logic', '踩地雷填數', '易：5×5｜中：6×6｜難：7×7（各 4 題）', (r, L) => {
    const n = lv(L, 5, 6, 7), s = lv(L, 15, 13, 11), ans = [];
    const out = rep(4, () => {
      const m = new Set(r.sample(rep(n * n, i => i), lv(L, 6, 9, 13))), cnt = (i, j) => { let c = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const y = i + a, x = j + b; if ((a || b) && y >= 0 && y < n && x >= 0 && x < n && m.has(y * n + x)) c++; } return c; };
      ans.push(rep(n, i => rep(n, j => m.has(i * n + j) ? '●' : cnt(i, j)).join('')).join(' / '));
      return G(rep(n, i => rep(n, j => m.has(i * n + j) ? '●' : '')), s, s * 1.8, 'thick');
    });
    return { tip: '● 是地雷。在每個空格寫上它周圍八格（上下左右和斜角）一共有幾顆地雷，沒有就寫 0。', body: Q(out, 2, { fs: 12, st: 'justify-items:center' }), ans: A(ans) };
  });
  W.add('logic', '數字蛇', '易：4×4、提示多｜中：5×5｜難：5×5、提示少（各 4 題）', (r, L) => {
    const n = lv(L, 4, 5, 5), s = lv(L, 18, 15.5, 15.5), ans = [];
    const path = () => { const g = rep(n, () => rep(n, () => 0)); let steps = 0; const go = (y, x, k) => { g[y][x] = k; if (k === n * n) return true; if (++steps > 4000) { g[y][x] = 0; return false; } for (const [dy, dx] of r.shuf([[1, 0], [-1, 0], [0, 1], [0, -1]])) { const Y = y + dy, X = x + dx; if (Y >= 0 && Y < n && X >= 0 && X < n && !g[Y][X] && go(Y, X, k + 1)) return true; } g[y][x] = 0; return false; }; for (let t = 0; t < 60; t++) { steps = 0; if (go(r.int(0, n - 1), r.int(0, n - 1), 1)) return g; g.forEach(row => row.fill(0)); } return rep(n, i => rep(n, j => i % 2 ? i * n + n - j : i * n + j + 1)); };
    const out = rep(4, () => { const g = path(), keep = lv(L, .6, .48, .36); ans.push(g.map(row => row.join(' ')).join(' / ')); return G(g.map(row => row.map(v => v === 1 || v === n * n || r() < keep ? v : '')), s, lv(L, 24, 20, 20), 'nmf thick'); });
    return { tip: `把 1 到 ${n * n} 填滿：相鄰的兩個數字（例如 4 和 5）一定要上下或左右相連，像一條蛇一樣。`, body: Q(out, 2, { fs: 12, st: 'justify-items:center' }), ans: A(ans) };
  });
  W.add('logic', '找出不同類', '易：圖加字、4 選 1｜中：圖加字、5 選 1｜難：只有文字、6 選 1（各 14 題，並寫出類別）', (r, L) => {
    const ans = [], out = rep(14, () => { const [a, b] = r.sample(ICATS, 2), k = lv(L, 3, 4, 5), it = r.shuf(r.sample(byCat(a), k).concat(r.sample(byCat(b), 1))), odd = it.find(x => x.c === b); ans.push(`${odd.n}（${a}）`);
      return `<div class="row" style="width:100%;gap:2mm;flex-wrap:nowrap">${it.map(x => `<span class="chip" style="padding:.8mm 2mm">${L < 3 ? EM(x.e, lv(L, 7.5, 6.5, 0)) : ''}${x.n}</span>`).join('')}<span style="margin-left:auto;white-space:nowrap">其他是 ${B(18)}</span></div>`; });
    return { tip: '每一排裡有一個和其他的不同類，把它圈起來；再想一想其他幾個是哪一類（例如：水果），寫在右邊橫線上。', body: Q(out, 1, { fs: lv(L, 14.5, 13, 14.5), st: 'justify-items:stretch' }), ans: A(ans) };
  });
  W.add('logic', '詞語類比', '易：3 選 1｜中：4 選 1｜難：自己寫答案（各 12 題）', (r, L) => {
    const qs = r.sample(ANALOGY, 12), out = qs.map(q => `${q[0]} → ${q[1]}　　${q[2]} → ` + (L === 3 ? B(26) : '（　）　' + r.shuf([q[3]].concat(r.sample([...new Set(ANALOGY.map(x => x[3]))].filter(x => x !== q[3] && x !== q[1]), lv(L, 2, 3, 0)))).map((o, i) => `${'①②③④'[i]}${o}`).join(' ')));
    return { tip: '想一想前面兩個詞的關係，後面兩個詞也要有一樣的關係。', body: Q(out, 1, { fs: lv(L, 16, 15, 18) }), ans: A(qs.map(q => q[3])) };
  });
  W.add('logic', '數字排大小', '易：5 個、20 以內｜中：6 個、100 以內｜難：8 個、1000 以內（各 10 題）', (r, L) => {
    const k = lv(L, 5, 6, 8), qs = rep(10, () => r.sample(rep(lv(L, 20, 99, 999), i => i + 1), k)), bw = lv(L, 18, 16, 14);
    return { tip: '把每一題的數字「由小到大」重新排好，寫在下面的框框裡。', body: Q(qs.map(s => `<div class="colx" style="gap:1mm"><div class="nm" style="letter-spacing:1pt">${s.join('、')}</div><div>${rep(k, i => BX(bw, 8.5) + (i < k - 1 ? '＜' : '')).join('')}</div></div>`), 1, { fs: lv(L, 17, 16, 14.5) }), ans: A(qs.map(s => s.slice().sort((a, b) => a - b).join('<'))) };
  });
  W.add('logic', '圖案代表多少', '易：兩種圖案｜中：三種圖案｜難：三種、含減法（各 6 題）', (r, L) => {
    const ans = [], out = rep(6, () => {
      const it = r.sample(ITEMS.slice(0, 18), 3), v = r.sample(rep(9, i => i + 1), 3), e = i => EM(it[i].e, 7.5);
      const eq = [`${e(0)} + ${e(0)} = ${N(v[0] * 2)}`, `${e(0)} + ${e(1)} = ${N(v[0] + v[1])}`];
      if (L > 1) eq.push(L === 3 ? (v[2] > v[1] ? `${e(2)} − ${e(1)} = ${N(v[2] - v[1])}` : `${e(1)} − ${e(2)} = ${N(v[1] - v[2])}`) : `${e(1)} + ${e(2)} = ${N(v[1] + v[2])}`);
      const n = L === 1 ? 2 : 3; ans.push(rep(n, i => it[i].n + '=' + v[i]).join('，'));
      return `<div class="eqs" style="padding:2mm 3mm;width:76mm;box-sizing:border-box">${eq.map(x => `<div>${x}</div>`).join('')}<div class="eqa">${rep(n, i => `${e(i)} = ${BX(8, 9)}`).join('')}</div></div>`;
    });
    return { tip: '同一題裡，一樣的圖案代表一樣的數字。推算出每個圖案是多少。', body: Q(out, 2, { fs: 15, tight: 1 }), ans: A(ans) };
  });
  W.add('logic', '線索推理', '易：3 人、線索直接、4 題｜中：3 人、要用刪去法、4 題｜難：4 人、3 題', (r, L) => {
    const n = lv(L, 3, 3, 4), ans = [];
    const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map(p => [x, ...p]));
    const out = rep(lv(L, 4, 4, 3), () => {
      const ps = r.sample(PEOPLE, n), it = r.sample(byCat('水果'), n), sol = r.shuf(rep(n, i => i));
      const pool = r.shuf(rep(n, i => rep(n, j => [i, j, sol[i] === j])).flat().filter(c => L === 1 ? true : !c[2] || r() < .3)), cl = [], all = perms(rep(n, i => i));
      const fit = () => all.filter(p => cl.every(([i, j, y]) => (p[i] === j) === y));
      for (const c of pool) { if (fit().length === 1) break; const before = fit().length; cl.push(c); if (fit().length === before) cl.pop(); }
      ans.push(ps.map((p, i) => p + '－' + it[sol[i]].n).join('，'));
      return `<div class="clue" style="padding:2mm 5mm"><ol style="font-size:14pt;line-height:1.5">${cl.map(([i, j, y]) => `<li>${ps[i]}${y ? '喜歡' : '不喜歡'}${it[j].n}。</li>`).join('')}</ol>` +
        G([[''].concat(it.map(x => EM(x.e, 5.5) + '<br>' + x.n))].concat(ps.map(p => [p].concat(rep(n, () => '')))), lv(L, 25, 25, 21), 12.5, 'thick', lv(L, 10.5, 10.5, 11)) + '</div>';
    });
    return { tip: `每個人喜歡的水果都不一樣。看線索，在表格裡把不可能的打 ✕、確定的打 ○，找出每個人喜歡什麼。`, body: out.join(''), ans: A(ans) };
  });
})();
