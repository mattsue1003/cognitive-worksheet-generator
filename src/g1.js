'use strict';
/* ===== 計算（17） ===== */
(() => {
  const carry = (a, b) => { let c = 0, k = 0; while (a || b) { k = (a % 10 + b % 10 + k) > 9 ? 1 : 0; c += k; a = Math.floor(a / 10); b = Math.floor(b / 10); } return c; };
  const borrow = (a, b) => { let c = 0, k = 0; while (a || b) { k = (a % 10 - k) < (b % 10) ? 1 : 0; c += k; a = Math.floor(a / 10); b = Math.floor(b / 10); } return c; };
  const VS = L => lv(L, '--vw:8mm;--vf:21pt;--va:10mm', '--vw:8mm;--vf:21pt;--va:10mm', '--vw:9.5mm;--vf:24pt;--va:12mm');
  const vsheet = (r, L, op) => {
    const n = lv(L, 24, 20, 15), qs = [];
    for (let i = 0; i < n; i++) qs.push(r.until(() => {
      let a = L === 3 ? r.int(101, 989) : r.int(11, 89), b = L === 3 ? r.int(101, 989) : r.int(11, 89);
      if (op === '-' && a < b) [a, b] = [b, a]; return [a, b];
    }, ([a, b]) => a !== b && (op === '+' ? (a + b <= (L === 3 ? 999 : 99) && (L === 1 ? carry(a, b) === 0 : carry(a, b) > 0))
      : (a - b >= (L === 3 ? 100 : 10) && (L === 1 ? borrow(a, b) === 0 : borrow(a, b) > 0)))));
    return { body: Q(qs.map(([a, b]) => vert(a, b, op)), lv(L, 4, 4, 3), { fs: 11, tight: 1, st: VS(L) }), ans: A(qs.map(([a, b]) => op === '+' ? a + b : a - b)) };
  };
  W.add('calc', '直式加法', '易：二位數不進位 24 題｜中：二位數進位 20 題｜難：三位數進位 15 題', (r, L) => ({ tip: '從個位數開始算，把答案寫在橫線下面。' + (L > 1 ? '記得進位。' : ''), ...vsheet(r, L, '+') }));
  W.add('calc', '直式減法', '易：二位數不退位 24 題｜中：二位數退位 20 題｜難：三位數退位 15 題', (r, L) => ({ tip: '從個位數開始算，把答案寫在橫線下面。' + (L > 1 ? '不夠減要向前一位借。' : ''), ...vsheet(r, L, '-') }));
  W.add('calc', '直式乘法', '易：二位數乘 2–5、20 題｜中：二位數乘一位數 20 題｜難：三位數乘一位數 15 題', (r, L) => {
    const qs = rep(lv(L, 20, 20, 15), () => [L === 3 ? r.int(102, 498) : r.int(11, lv(L, 24, 98, 0)), r.int(2, lv(L, 5, 9, 9))]);
    return { tip: '從個位數開始乘，把答案寫在橫線下面。', body: Q(qs.map(([a, b]) => vert(a, b, '*')), lv(L, 4, 4, 3), { fs: 11, tight: 1, st: VS(L) }), ans: A(qs.map(([a, b]) => a * b)) };
  });
  W.add('calc', '橫式加減', '易：20 以內 36 題｜中：100 以內 26 題｜難：三個數加減混合 20 題', (r, L) => {
    const qs = rep(lv(L, 36, 26, 20), () => {
      const M = lv(L, 20, 100, 100);
      if (L === 3) { const a = r.int(20, 80), b = r.int(5, 40), c = r.int(5, a + b - 1); return [`${a} + ${b} − ${c}`, a + b - c]; }
      if (r() < .5) { const a = r.int(1, M - 2), b = r.int(1, M - a); return [`${a} + ${b}`, a + b]; }
      const a = r.int(2, M), b = r.int(1, a - 1); return [`${a} − ${b}`, a - b];
    });
    return { tip: '算出答案，寫在框框裡。', body: Q(qs.map(q => N(q[0] + ' = ') + BX(lv(L, 13, 20, 20), 10)), lv(L, 3, 2, 2), { fs: lv(L, 16, 19, 19), tight: 1 }), ans: A(qs.map(q => q[1])) };
  });
  W.add('calc', '三個數連加', '易：一位數 30 題｜中：二位數（和 99 以內）20 題｜難：二位數（和超過 100）20 題', (r, L) => {
    const qs = rep(lv(L, 30, 20, 20), () => r.until(() => rep(3, () => L === 1 ? r.int(2, 9) : r.int(11, lv(L, 0, 49, 89))), t => new Set(t).size === 3 && (L === 1 || (L === 2 ? t[0] + t[1] + t[2] <= 99 : t[0] + t[1] + t[2] > 100))));
    return { tip: '從左邊算到右邊，把答案寫在框框裡。', body: Q(qs.map(t => N(t.join(' + ') + ' = ') + BX(lv(L, 13, 18, 20), 10.5)), lv(L, 3, 2, 2), { fs: lv(L, 16, 18, 18), tight: 1 }), ans: A(qs.map(t => t[0] + t[1] + t[2])) };
  });
  W.add('calc', '九九乘法', '易：2、5、10 的乘法 42 題｜中：全部九九乘法 45 題｜難：含填空（3 × □ = 12）45 題', (r, L) => {
    const qs = rep(lv(L, 42, 45, 45), () => { const a = L === 1 ? r.pick([2, 5, 10]) : r.int(2, 9), b = r.int(1, 9); return L === 3 && r() < .5 ? [`${a} × ${BX(10, 9)} = ${a * b}`, b] : [`${a} × ${b} = ${BX(13, 9)}`, a * b]; });
    return { tip: '背一背九九乘法，把答案寫在框框裡。', body: Q(qs.map(q => N(q[0])), 3, { fs: 17, tight: 1 }), ans: A(qs.map(q => q[1])) };
  });
  W.add('calc', '除法', '易：九九乘法內整除 30 題｜中：二位數除以一位數 20 題｜難：有餘數 16 題', (r, L) => {
    const qs = rep(lv(L, 30, 20, 16), () => { const b = r.int(2, 9), q = L === 1 ? r.int(1, 9) : r.int(4, lv(L, 9, 19, 12)), m = L === 3 ? r.int(1, b - 1) : 0; return [b * q + m, b, q, m]; });
    return { tip: L === 3 ? '算出商和餘數。' : '算出答案，寫在框框裡。', body: Q(qs.map(([a, b]) => N(`${a} ÷ ${b} = `) + BX(lv(L, 13, 16, 14), 10) + (L === 3 ? ' … ' + BX(11, 10) : '')), lv(L, 3, 2, 2), { fs: lv(L, 16, 20, 19), tight: 1 }), ans: A(qs.map(q => q[2] + (L === 3 ? ' 餘 ' + q[3] : ''))) };
  });
  W.add('calc', '算式填空', '易：10 以內加減 30 題｜中：100 以內加減 24 題｜難：含乘除 20 題', (r, L) => {
    const bx = BX(lv(L, 11, 13, 13), 10), M = lv(L, 10, 100, 100);
    const qs = rep(lv(L, 30, 24, 20), () => {
      const t = r.int(0, L === 3 ? 5 : 3), a = r.int(1, M - 1), b = r.int(1, M - a), x = r.int(2, 9), y = r.int(2, 9);
      return [[`${bx} + ${b} = ${a + b}`, a], [`${a} + ${bx} = ${a + b}`, b], [`${a + b} − ${bx} = ${a}`, b], [`${bx} − ${b} = ${a}`, a + b], [`${x} × ${bx} = ${x * y}`, y], [`${bx} ÷ ${x} = ${y}`, x * y]][t];
    });
    return { tip: '框框裡要填多少，算式才會對？', body: Q(qs.map(q => N(q[0])), lv(L, 3, 2, 2), { fs: lv(L, 16, 20, 20), tight: 1 }), ans: A(qs.map(q => q[1])) };
  });
  W.add('calc', '比大小', '易：100 以內的數 60 題｜中：三位數 60 題｜難：兩邊都是算式 26 題', (r, L) => {
    const cs = lv(L, 9, 9, 11), circ = `<span class="circ" style="width:${cs}mm;height:${cs}mm;margin:0 1.5mm"></span>`;
    const qs = rep(lv(L, 60, 60, 26), () => {
      if (L === 3) { const a = r.int(5, 50), b = r.int(5, 50), c = r.int(5, 50), d = r() < .2 ? a + b - c : r.int(5, 50); return [`${a} + ${b}`, `${c} + ${Math.max(1, d)}`, a + b, c + Math.max(1, d)]; }
      const a = r.int(lv(L, 1, 100, 0), lv(L, 99, 999, 0)), b = r() < .15 ? a : r() < .5 ? a + r.pick([-10, -1, 1, 10, 9, -9]) : r.int(lv(L, 1, 100, 0), lv(L, 99, 999, 0)); return [a, Math.max(1, b), a, Math.max(1, b)];
    });
    return { tip: '在圓圈裡填上 ＞、＜ 或 ＝。', body: Q(qs.map(q => N(q[0]) + circ + N(q[1])), lv(L, 4, 4, 2), { fs: lv(L, 15, 14.5, 18), tight: 1, st: 'gap:1mm 3mm' }), ans: A(qs.map(q => q[2] > q[3] ? '＞' : q[2] < q[3] ? '＜' : '＝')) };
  });
  W.add('calc', '加法金字塔', '易：三層 10 座｜中：四層 6 座｜難：四層、底層有空格要回推 6 座', (r, L) => {
    const n = lv(L, 3, 4, 4), cnt = lv(L, 10, 6, 6), out = [], ans = [];
    for (let k = 0; k < cnt; k++) {
      const rows = [rep(n, () => r.int(1, lv(L, 9, 9, 15)))];
      while (rows[0].length > 1) rows.unshift(rows[0].slice(1).map((v, i) => v + rows[0][i]));
      const hide = L === 3 ? r.int(0, n - 1) : -1, s = 16;
      out.push('<div class="pyr">' + rows.map((row, ri) => '<div>' + row.map((v, ci) => {
        const show = ri === n - 1 ? ci !== hide : (L === 3 && ri === n - 2 && (ci === hide || ci === hide - 1));
        return BX(s * 1.25, s * .8, show ? N(v) : '');
      }).join('') + '</div>').join('') + '</div>');
      ans.push('頂端 ' + rows[0][0]);
    }
    return { tip: '上面的數字＝下面相鄰兩個數字相加。把空格填滿。', body: Q(out, 2, { fs: 16, tight: 1, st: 'justify-items:center' }), ans: A(ans) };
  });
  W.add('calc', '魔方陣', '易：缺 3 格｜中：缺 4 格｜難：缺 5 格（各 6 題）', (r, L) => {
    const base = [[2, 7, 6], [9, 5, 1], [4, 3, 8]], out = [], ans = [];
    const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (let k = 0; k < 6; k++) {
      let p = base; for (let i = r.int(0, 3); i > 0; i--) p = rot(p); if (r() < .5) p = flip(p);
      const add = r.int(0, lv(L, 3, 10, 20)), mul = L === 3 ? r.int(1, 3) : 1, f = p.flat().map(v => v * mul + add);
      const hid = r.until(() => r.sample(rep(9, i => i), lv(L, 3, 4, 5)), h => {
        const kn = new Set(rep(9, i => i).filter(i => !h.includes(i))); let ch = true;
        while (ch) { ch = false; for (const l of lines) { const u = l.filter(i => !kn.has(i)); if (u.length === 1) { kn.add(u[0]); ch = true; } } }
        return kn.size === 9;
      });
      out.push(`<div class="colx" style="align-items:center;gap:1.5mm"><div style="font-size:11pt">每一排加起來都是 <b class="nm">${f[0] + f[1] + f[2]}</b></div>` +
        G(rep(3, i => rep(3, j => hid.includes(i * 3 + j) ? '' : f[i * 3 + j])), 19, 22, 'nmf thick') + '</div>');
      ans.push(rep(3, i => f.slice(i * 3, i * 3 + 3).join(' ')).join(' / '));
    }
    return { tip: '每一橫排、直排、斜排的三個數字加起來都一樣。把空格填滿。', body: Q(out, 2, { fs: 12, tight: 1, st: 'justify-items:center' }), ans: A(ans) };
  });
  W.add('calc', '數列規律', '易：固定加一個數｜中：加減或乘 2｜難：交替、遞增差（各 12 題）', (r, L) => {
    const mk = () => {
      const t = L === 1 ? 0 : L === 2 ? r.int(0, 2) : r.int(3, 5), a = r.int(1, 20), k = r.pick(L === 1 ? [1, 2, 5, 10] : [3, 4, 6, 7, 8, 9, 11]);
      if (t === 0) return rep(7, i => a + i * k);
      if (t === 1) return rep(7, i => a + 6 * k - i * k);
      if (t === 2) { const s = r.int(1, 7); return rep(7, i => s * 2 ** i); }
      if (t === 3) { const k2 = r.int(1, 5); let v = a; return rep(7, i => { const o = v; v += i % 2 ? k2 : k; return o; }); }
      if (t === 4) { let v = a, d = r.int(1, 3); return rep(7, () => { const o = v; v += d; d++; return o; }); }
      const s = [r.int(1, 4), r.int(2, 6)]; while (s.length < 7) s.push(s[s.length - 1] + s[s.length - 2]); return s;
    };
    const seen = new Set(), qs = rep(12, () => r.until(mk, s => !seen.has(s.join()) && s[6] < 1000 && s[6] > 0)).map(s => (seen.add(s.join()), s));
    qs.forEach((s, i) => { if (qs.findIndex(x => x.join() === s.join()) !== i) qs[i] = rep(7, k => s[0] + 1 + k * (i + 2)); });
    return { tip: '找出數字的規律，把後面兩個數字填上去。', body: Q(qs.map(s => N(s.slice(0, 5).join('、') + '、') + BX(18, 10.5) + '、' + BX(18, 10.5)), 1, { fs: 19 }), ans: A(qs.map(s => s[5] + '、' + s[6])) };
  });
  W.add('calc', '連續運算鏈', '易：三步加減｜中：四步含乘法｜難：五步、數字較大（各 10 題）', (r, L) => {
    const qs = rep(10, () => {
      let v = r.int(2, lv(L, 10, 12, 30)); const st = v, ops = [];
      for (let i = 0; i < lv(L, 3, 4, 5); i++) {
        const o = r.pick(L === 1 ? ['+', '-'] : ['+', '-', '×']);
        if (o === '×' && v <= 50) { const k = r.int(2, 3); ops.push('× ' + k); v *= k; }
        else if (o === '-' && v > 3) { const k = r.int(1, Math.min(v - 1, 20)); ops.push('− ' + k); v -= k; }
        else { const k = r.int(1, lv(L, 9, 15, 40)); ops.push('+ ' + k); v += k; }
      }
      const bw = lv(L, 17, 15, 13); return [BX(bw, 11, N(st)) + ops.map(o => `<span class="arr">${N(o)}<br>⟶</span>` + BX(bw, 11)).join(''), v];
    });
    return { tip: '照著箭頭上的指示一步一步算，把每一步的答案寫進框框。', body: Q(qs.map(q => q[0]), 1, { fs: lv(L, 20, 18, 15) }), ans: A(qs.map(q => '最後 ' + q[1])) };
  });
  W.add('calc', '算式連連看', '易：20 以內加法、兩組各 6 題｜中：100 以內加減、兩組各 7 題｜難：乘除、兩組各 8 題', (r, L) => {
    const grp = () => { const n = lv(L, 6, 7, 8), used = new Set(), qs = [];
      while (qs.length < n) {
        const a = r.int(2, lv(L, 10, 60, 9)), b = r.int(2, lv(L, 10, 39, 9)), t = r() < .5;
        const q = L === 1 ? [`${a} + ${b}`, a + b] : L === 2 ? (t ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]) : (t ? [`${a} × ${b}`, a * b] : [`${a * b} ÷ ${b}`, a]);
        if (!used.has(q[1])) { used.add(q[1]); qs.push(q); }
      } return qs; };
    const g = rep(2, grp);
    return { tip: '算出左邊的答案，用線連到右邊正確的數字。上下兩組都要做。', body: g.map((qs, k) => `<div class="mq">第 ${k + 1} 組</div>` + match(qs.map(q => N(q[0])), r.shuf(qs.map(q => q[1])).map(N), lv(L, 21, 20, 18))).join('<div class="sep"></div>'), ans: A(g.flat().map(q => q[1])) };
  });
  W.add('calc', '湊十圈圈看', '易：10×12 格｜中：13×16 格｜難：16×19 格（湊成 10）', (r, L) => {
    const c = lv(L, 10, 13, 16), rw = lv(L, 12, 16, 19), g = rep(rw, () => rep(c, () => r.int(1, 9))); let cnt = 0;
    for (let i = 0; i < rw; i++) for (let j = 0; j < c; j++) { if (j < c - 1 && g[i][j] + g[i][j + 1] === 10) cnt++; if (i < rw - 1 && g[i][j] + g[i + 1][j] === 10) cnt++; }
    return { tip: '左右相鄰或上下相鄰、加起來剛好是 10 的兩個數字，用筆圈在一起。一個數字可以被圈不只一次。看看能找到幾組。', body: G(g, 172 / c, lv(L, 24, 19, 16), 'nmf', 200 / rw) + `<div class="big">我找到 ${B(24)} 組</div>`, ans: `共 ${cnt} 組` };
  });
  W.add('calc', '錢幣加總', '易：1、5、10 元｜中：加入 50 元｜難：加入 100、500 元鈔票（各 10 題）', (r, L) => {
    const coin = v => v >= 100 ? `<span class="bill nm" style="width:22mm;height:12mm;font-size:11pt">${v}</span>` : `<span class="coin nm" style="--d:${{ 1: 11, 5: 12.5, 10: 14, 50: 16 }[v]}mm;font-size:11pt">${v}</span>`;
    const qs = rep(10, () => { const c = rep(r.int(lv(L, 4, 5, 5), lv(L, 7, 8, 7)), () => r.pick(lv(L, [1, 5, 10], [1, 5, 10, 10, 50], [1, 5, 10, 50, 50, 100, 100, 500]))).sort((a, b) => b - a); return [c.map(coin).join(''), c.reduce((a, b) => a + b, 0)]; });
    return { tip: '數一數每一題總共有多少錢。', body: Q(qs.map(q => `<span class="coins">${q[0]}</span><span style="margin-left:auto;white-space:nowrap">＝ ${B(20)} 元</span>`), 1, { fs: 16, st: 'justify-items:stretch' }), ans: A(qs.map(q => q[1] + ' 元')) };
  });
  W.add('calc', '購物算帳', '易：買兩樣｜中：有數量｜難：三樣並計算找零（各 8 題）', (r, L) => {
    const shop = r.sample(PRICE, 6), qs = rep(8, () => {
      const it = r.sample(shop, lv(L, 2, 2, 3)).map(p => [p, L === 1 ? 1 : r.int(1, 3)]), sum = it.reduce((a, [p, q]) => a + p[2] * q, 0), pay = [100, 200, 500, 1000].find(v => v >= sum);
      return [`買 ${it.map(([p, q]) => `${p[1]} ${q} 個`).join('、')}，共 ${B(L === 3 ? 14 : 18)} 元` + (L === 3 ? `，付 ${pay} 找 ${B(14)} 元` : ''), sum + ' 元' + (L === 3 ? `，找 ${pay - sum} 元` : '')];
    });
    return {
      tip: '先看上面的價目表，再算出每一題要付多少錢。',
      body: `<div class="shop">${shop.map(p => `<div>${EM(p[0], 10)}<b>${p[1]}</b><span class="nm">${p[2]} 元</span></div>`).join('')}</div>` + Q(qs.map(q => q[0]), 1, { fs: lv(L, 15.5, 15, 12.5) }), ans: A(qs.map(q => q[1]))
    };
  });
})();

/* ===== 注意力（14） ===== */
(() => {
  const cancel = (r, L, pool, tg, cls = 'nmf') => {
    const rows = lv(L, 14, 17, 21), cols = lv(L, 20, 24, 30), g = rep(rows, () => rep(cols, () => r() < .18 ? r.pick(tg) : r.pick(pool.filter(x => !tg.includes(x)))));
    return { body: G(g, 172 / cols, lv(L, 18, 15, 12.5), 'nob ' + cls, 196 / rows) + `<div class="big">一共劃掉 ${B(22)} 個　　花了 ${B(22)} 秒</div>`, ans: tg.map(t => `「${t}」${g.flat().filter(x => x === t).length} 個`).join('，') };
  };
  W.add('attn', '數字刪除', '易：280 個字、找 1 個數字｜中：408 個字、找 2 個數字｜難：630 個字、找 2 個數字', (r, L) => {
    const tg = r.sample(rep(10, i => i), L === 1 ? 1 : 2); return { tip: `從左到右、一行一行找，把所有的「${tg.join('」和「')}」劃掉。`, ...cancel(r, L, rep(10, i => i), tg) };
  });
  W.add('attn', '符號刪除', '易：280 個符號、找 1 種｜中：408 個、找 2 種｜難：630 個、找 2 種', (r, L) => {
    const pool = '○△□☆◇♡＋✕'.split(''), tg = r.sample(pool, L === 1 ? 1 : 2); return { tip: `從左到右、一行一行找，把所有的「${tg.join('」和「')}」劃掉。`, ...cancel(r, L, pool, tg, '') };
  });
  W.add('attn', '相似字搜尋', '易：13×13｜中：16×17｜難：19×22', (r, L) => {
    const [a, b] = r.pick(SIMCH).split(''), rows = lv(L, 13, 16, 19), cols = lv(L, 13, 17, 22), g = rep(rows, () => rep(cols, () => r() < .1 ? b : a));
    return { tip: `這一頁大部分都是「${a}」，請把藏在裡面的「${b}」圈出來。`, body: G(g, 172 / cols, lv(L, 22, 18, 14), 'nob', 200 / rows) + `<div class="big">一共找到 ${B(22)} 個</div>`, ans: `共 ${g.flat().filter(x => x === b).length} 個「${b}」` };
  });
  W.add('attn', '每排找不同', '易：16 排、每排 12 個字｜中：18 排、16 個字｜難：20 排、20 個字（每排藏 1–3 個）', (r, L) => {
    const cols = lv(L, 12, 16, 20), rows = lv(L, 16, 18, 20), ans = [];
    const g = rep(rows, () => { const [a, b] = r.shuf(r.pick(SIMCH).split('')), ks = r.sample(rep(cols, i => i), r.int(1, 3)).sort((x, y) => x - y); ans.push('第 ' + ks.map(k => k + 1).join('、') + ' 個'); return rep(cols, i => ks.includes(i) ? b : a); });
    return { tip: '每一排大部分是同一個字，但藏了 1 到 3 個長得很像的字。一排一排慢慢看，把不一樣的字全部圈出來。', body: G(g, 172 / cols, lv(L, 22, 18, 15), 'nob rowline', 215 / rows), ans: A(ans) };
  });
  W.add('attn', '舒爾特方格', '易：4×4｜中：5×5｜難：6×6（各 6 回，後 2 回倒著點）', (r, L) => {
    const n = lv(L, 4, 5, 6), one = () => { const s = r.shuf(rep(n * n, i => i + 1)); return G(rep(n, i => s.slice(i * n, i * n + n)), 60 / n, lv(L, 24, 19, 15.5), 'nmf thick'); };
    return { tip: `依照 1 到 ${n * n} 的順序，用手指一個一個點出來並唸出聲，每一回都計時。第 5、6 回改成從 ${n * n} 倒著點回 1。`, body: Q(rep(6, i => `<div class="colx" style="align-items:center;gap:1.5mm">${one()}<div style="font-size:12pt">第 ${i + 1} 回${i > 3 ? '（倒著點）' : ''}　${B(16)} 秒</div></div>`), 2, { nonum: 1, st: 'justify-items:center' }) };
  });
  const scatter = (r, n, w = 178, h = 232, d = 24) => { const p = []; let guard = 0; while (p.length < n && guard++ < 20000) { const c = [r.int(10, w - 10), r.int(10, h - 10)]; if (p.every(q => (q[0] - c[0]) ** 2 + (q[1] - c[1]) ** 2 > d * d)) p.push(c); } return p; };
  const dots = (pts, lab, R = 6.2, fs = 6.4, H = 232) => SVG(178, H, pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${R}" fill="#fff" stroke="#111" stroke-width=".8"/><text x="${p[0]}" y="${p[1] + fs * .36}" font-size="${fs}" font-weight="700" text-anchor="middle" font-family="Helvetica,Arial,'PingFang TC'">${lab[i]}</text>`).join(''), 178);
  W.add('attn', '數字連線', '易：1–25｜中：1–50｜難：1–80', (r, L) => {
    const n = lv(L, 25, 50, 80), p = scatter(r, n, 178, 232, lv(L, 30, 21, 16.5));
    return { tip: `從 1 開始，依照順序用筆一路連到 ${p.length}。筆盡量不要離開紙。`, body: dots(p, rep(p.length, i => i + 1), lv(L, 7, 5.8, 4.9), lv(L, 7, 5.6, 4.6)) };
  });
  W.add('attn', '數字國字交替連線', '易：兩回，各連到「辛」｜中：兩回，各連到「癸」｜難：一回天干、一回十二生肖', (r, L) => {
    const TG = '甲乙丙丁戊己庚辛壬癸', SX = '鼠牛虎兔龍蛇馬羊猴雞狗豬', sets = L === 1 ? [TG.slice(0, 8), TG.slice(0, 8)] : L === 2 ? [TG, TG] : [TG, SX];
    const one = tg => { const k = tg.length, p = r.until(() => scatter(r, k * 2, 178, 100, 19), x => x.length === k * 2), lab = rep(k * 2, i => i % 2 ? tg[(i - 1) / 2] : i / 2 + 1); return dots(p, lab, 6.4, 6.4, 100); };
    return { tip: '數字和國字輪流連：1 → 甲 → 2 → 乙 → 3 → 丙……一路連到最後一個字。上下兩回都要做。', body: sets.map((tg, i) => `<div class="colx" style="gap:1mm"><div style="font-size:11.5pt;font-weight:700">第 ${i + 1} 回　國字順序：${tg.split('').join(' ')}</div><div style="border:.3mm solid #999;border-radius:2mm;align-self:center">${one(tg)}</div></div>`).join('') };
  });
  W.add('attn', '符號替代', '易：5 種符號、84 格｜中：9 種、126 格｜難：9 種、160 格', (r, L) => {
    const k = lv(L, 5, 9, 9), sy = r.sample('○△□☆◇♡＋✕＝∧⊥∥'.split(''), k), cols = lv(L, 12, 14, 16), rows = lv(L, 7, 9, 10);
    const key = G([rep(k, i => i + 1), sy], 11, 17, 'nmf thick');
    const g = rep(rows, () => rep(cols, () => r.int(1, k)));
    return { tip: '先看上面的對照表，在每個數字下面的空格畫上對應的符號。越快越好，做完記下花了多久。', body: `<div style="align-self:center">${key}</div>` + g.map(row => G([row, row.map(() => '')], 172 / cols, lv(L, 18, 16, 14), 'nmf', lv(L, 11.5, 9.3, 8.4))).join(''), ans: '對照表：' + sy.map((s, i) => `${i + 1}=${s}`).join(' ') };
  });
  W.add('attn', '數圖形', '易：4 種、30 個｜中：5 種、45 個｜難：6 種、60 個', (r, L) => {
    const k = lv(L, 4, 5, 6), ks = r.sample(rep(8, i => i), k), p = scatter(r, lv(L, 30, 45, 60), 178, 190, lv(L, 24, 19, 16)), cnt = rep(k, () => 0);
    const s = p.map(q => { const i = r.int(0, k - 1); cnt[i]++; return shp(ks[i], q[0], q[1], lv(L, 8, 6.6, 5.6), 'none', 1.1); }).join('');
    return { tip: '數一數每一種圖形各有幾個，把數量寫在下面。數過的可以打勾做記號。', body: SVG(178, 190, s, 178) + ROW(ks.map(i => shs(i, 10) + ' ' + BX(13, 12)), 3, 'justify-content:center;font-size:15pt'), ans: ks.map((i, j) => SHN[i] + ' ' + cnt[j]).join('，') };
  });
  W.add('attn', '找出一模一樣', '易：3×3、8 題｜中：4×4、8 題｜難：4×4 只差一格、9 題', (r, L) => {
    const n = lv(L, 3, 4, 4), rows = lv(L, 8, 8, 9), s = lv(L, 7, 5.4, 4.8), ans = [];
    const out = rep(rows, () => {
      const p = pat(r, n), set = new Set([pkey(p)]), opts = [p]; while (opts.length < 4) { const q = tweak(r, p, L === 3 ? 1 : r.int(1, 2)); if (!set.has(pkey(q))) { set.add(pkey(q)); opts.push(q); } }
      const sh = r.shuf(opts); ans.push('ABCD'[sh.indexOf(p)]);
      return ROW([`<div class="model">${mini(p, s)}</div>`, ...sh.map((q, i) => `<div class="opt"><b>${'ABCD'[i]}</b>${mini(q, s)}</div>`)], 5, 'justify-content:space-between');
    });
    return { tip: '看最左邊框起來的圖，從右邊 A、B、C、D 裡找出和它一模一樣的，把代號圈起來。', body: out.join(''), ans: A(ans) };
  });
  W.add('attn', '兩串比一比', '易：5 碼數字 24 題｜中：7 碼數字 28 題｜難：9 碼英數混合 30 題', (r, L) => {
    const len = lv(L, 5, 7, 9), ch = L === 3 ? '0123456789ABCDEFGHKMNPRSTUVWXYZ' : '0123456789', ans = [], sp = L === 3 ? 'letter-spacing:.3pt' : 'letter-spacing:1.2pt';
    const qs = rep(lv(L, 24, 28, 30), () => { const a = rep(len, () => r.pick(ch.split(''))), b = a.slice(), same = r() < .45; if (!same) { const i = r.int(0, len - 1); b[i] = r.until(() => r.pick(ch.split('')), c => c !== a[i]); } ans.push(same ? '○' : '✕'); return `<span class="nm" style="${sp}">${a.join('')}</span><span class="nm" style="${sp};margin-left:${L === 3 ? 2.5 : 4}mm">${b.join('')}</span>` + BX(L === 3 ? 7 : 9, L === 3 ? 7 : 9); });
    return { tip: '左右兩串完全一樣就在框裡畫 ○，有不一樣就畫 ✕。', body: Q(qs, 2, { fs: lv(L, 18, 16, 12), tight: 1, st: 'white-space:nowrap' }), ans: A(ans) };
  });
  W.add('attn', '依條件圈數字', '易：120 個數、圈出雙數｜中：168 個、圈出 3 的倍數｜難：224 個、圈出比 50 大的單數', (r, L) => {
    const c = lv(L, 10, 12, 14), rw = lv(L, 12, 14, 16), g = rep(rw, () => rep(c, () => r.int(1, lv(L, 50, 99, 99)))), f = lv(L, v => v % 2 === 0, v => v % 3 === 0, v => v > 50 && v % 2 === 1);
    return { tip: `把所有${lv(L, '「雙數」', '「3 的倍數」', '「比 50 大的單數」')}圈起來。`, body: G(g, 172 / c, lv(L, 20, 17, 15), 'nmf', 196 / rw) + `<div class="big">一共圈了 ${B(22)} 個</div>`, ans: `共 ${g.flat().filter(f).length} 個` };
  });
  W.add('attn', '箭頭和字一致', '易：48 格｜中：70 格｜難：96 格', (r, L) => {
    const c = lv(L, 6, 7, 8), rw = lv(L, 8, 10, 12), ar = '↑↓←→', wd = '上下左右'; let cnt = 0;
    const g = rep(rw, () => rep(c, () => { const a = r.int(0, 3), b = r() < .4 ? a : r.int(0, 3); if (a === b) cnt++; return `<span class="aw"><b>${ar[a]}</b>${wd[b]}</span>`; }));
    return { tip: '每一格有一個箭頭和一個字。箭頭方向和字「一樣」的格子，請圈起來。', body: G(g, 172 / c, lv(L, 18, 16, 14), '', 196 / rw) + `<div class="big">一共圈了 ${B(22)} 格</div>`, ans: `共 ${cnt} 格` };
  });
  W.add('attn', '找出重複的數字', '易：14 排、每排 10 個｜中：16 排、12 個｜難：18 排、14 個', (r, L) => {
    const c = lv(L, 10, 12, 14), ans = [];
    const g = rep(lv(L, 14, 16, 18), () => { const s = r.sample(rep(90, i => i + 10), c - 1), d = r.pick(s); ans.push(d); return r.shuf(s.concat(d)); });
    return { tip: '每一排裡有一個數字出現了兩次，把這兩個一樣的數字圈起來。', body: G(g, 172 / c, lv(L, 19, 16, 14), 'nmf nob rowline', 215 / g.length), ans: A(ans) };
  });
})();
