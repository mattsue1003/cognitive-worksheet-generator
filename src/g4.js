'use strict';
/* ===== 生活功能（10） ===== */
(() => {
  W.add('life', '今日定向', '易：8 題｜中：12 題｜難：15 題', (r, L) => {
    const qs = [`今天是民國 ${B(18)} 年 ${B(14)} 月 ${B(14)} 日，星期 ${B(14)}`, '現在的季節是：　☐ 春天　☐ 夏天　☐ 秋天　☐ 冬天', `今天的天氣：　☐ ☀️ 晴天　☐ ⛅ 陰天　☐ 🌧️ 雨天`, `現在大約是 ☐ 早上　☐ 下午　☐ 晚上　${B(14)} 點`,
      `昨天是星期 ${B(14)}，明天是星期 ${B(14)}`, `我現在在 ${B(30)} 縣／市 ${B(30)} 區／鄉／鎮`, `今天早餐吃了 ${B(90)}`, `今天陪我的人是 ${B(60)}`];
    if (L > 1) qs.push(`最近的一個節日是 ${B(50)}`, `昨天晚餐吃了 ${B(90)}`, `我今年 ${B(18)} 歲，生日是 ${B(14)} 月 ${B(14)} 日`, `今天我想做的三件事：${B(32)}、${B(32)}、${B(32)}`);
    if (L > 2) qs.push(`再過 10 天是 ${B(14)} 月 ${B(14)} 日，星期 ${B(14)}`, `上個月是 ${B(14)} 月，下個月是 ${B(14)} 月`, `這個星期我去過的地方：${B(36)}、${B(36)}`);
    return { tip: '想一想、看一看四周（月曆、時鐘、窗外），把今天的資訊填上去。寫完可以唸一遍給旁邊的人聽。', body: Q(qs, 1, { fs: lv(L, 17, 15, 13.5) }) };
  });
  W.add('life', '看月曆回答', '易：8 題｜中：10 題｜難：12 題、要推算', (r, L) => {
    const y = r.int(2026, 2027), m = r.int(0, 11), dim = new Date(y, m + 1, 0).getDate(), first = new Date(y, m, 1).getDay(), wd = '日一二三四五六';
    const rows = [wd.split('').map(t => ({ t, k: 'sum' }))]; let d = 1 - first; while (d <= dim) { rows.push(rep(7, i => { const v = d + i; return v >= 1 && v <= dim ? v : ''; })); d += 7; }
    const day = r.int(8, 22), w = r.int(1, 6), nth = r.int(1, 3), nd = 1 + ((w - first + 7) % 7) + (nth - 1) * 7, add = r.int(3, 6), d2 = r.int(5, 20), da = r.int(2, 10), db = da + r.int(5, 15), day2 = r.int(3, 20), cnt = k => rep(dim, i => i + 1).filter(v => (first + v - 1) % 7 === k).length;
    const all = [['這個月一共有幾天？', dim + ' 天'], [`${day} 號是星期幾？`, '星期' + wd[(first + day - 1) % 7]], ['這個月的 1 號是星期幾？', '星期' + wd[first]], [`這個月有幾個星期日？`, cnt(0) + ' 個'], [`這個月的第 ${nth} 個星期${wd[w]}是幾號？`, nd + ' 號'], ['這個月的最後一天是星期幾？', '星期' + wd[(first + dim - 1) % 7]],
      [`${day2} 號的下一個星期同一天是幾號？`, (day2 + 7) + ' 號'], [`這個月有幾個星期六？`, cnt(6) + ' 個'], [`${d2} 號的 ${add} 天後是幾號？星期幾？`, `${d2 + add} 號，星期${wd[(first + d2 + add - 1) % 7]}`], [`${day} 號的上一個星期同一天是幾號？`, (day - 7) + ' 號'],
      [`從 ${da} 號到 ${db} 號（頭尾都算）一共幾天？`, (db - da + 1) + ' 天'], ['下個月的 1 號是星期幾？', '星期' + wd[(first + dim) % 7]]];
    const qs = all.slice(0, lv(L, 8, 10, 12));
    return { tip: '看月曆，回答下面的問題。', body: `<div class="colx" style="align-items:center;gap:1.5mm"><b style="font-size:17pt">${y} 年 ${m + 1} 月</b>${G(rows, 22, 16, 'nmf', 9.5)}</div>` + Q(qs.map(q => q[0] + ' ' + B(30)), 1, { fs: lv(L, 15.5, 14.5, 13) }), ans: A(qs.map(q => q[1])) };
  });
  W.add('life', '看時鐘寫時間', '易：整點、半點｜中：5 分鐘為單位｜難：任意分鐘（各 12 題）', (r, L) => {
    const qs = rep(12, () => [r.int(1, 12), L === 1 ? r.pick([0, 30]) : L === 2 ? r.int(0, 11) * 5 : r.int(0, 59)]);
    return { tip: '看時鐘，寫出現在是幾點幾分。短針是時針，長針是分針。', body: Q(qs.map(([h, m]) => `<div class="colx" style="align-items:center;gap:1mm">${clock(h, m, true, 40)}<div style="font-size:14pt">${B(13)} 點 ${B(13)} 分</div></div>`), 3, { fs: 11, tight: 1, st: 'justify-items:center' }), ans: A(qs.map(([h, m]) => tstr(h, m))) };
  });
  W.add('life', '步驟排順序', '易：4 件事｜中：5 件事｜難：6 件事', (r, L) => {
    const ts = r.sample(STEPS, lv(L, 4, 5, 6)), ans = [];
    const out = ts.map(([name, st]) => { const sh = r.shuf(rep(st.length, i => i)); ans.push(name + '：' + sh.map(i => i + 1).join('')); return `<div class="colx" style="gap:${lv(L, 2.4, 1.6, 1.4)}mm;width:100%"><b>${name}</b>${sh.map(i => `<div class="row" style="gap:2.5mm">${BX(lv(L, 9.5, 8.5, 8.5), lv(L, 9.5, 8.5, 8.5))}${st[i]}</div>`).join('')}</div>`; });
    return { tip: '下面是做一件事情的步驟，但是順序被打亂了。在框框裡寫上 1、2、3、4、5，排出正確的順序。', body: Q(out, 2, { fs: lv(L, 17, 15.5, 15), nonum: 1, st: 'justify-items:stretch' }), ans: ans.join('；') + '（由上到下各框的數字）' };
  });
  W.add('life', '公車時刻表', '易：4 站 4 班、6 題｜中：5 站 5 班、8 題｜難：6 站 6 班、10 題', (r, L) => {
    const ns = lv(L, 4, 5, 6), nb = lv(L, 4, 5, 6), st = r.sample(['火車站', '市場', '醫院', '公園', '郵局', '圖書館', '國小', '農會', '活動中心'], ns), gap = rep(ns - 1, () => r.pick([5, 8, 10, 12, 15]));
    let t0 = r.int(6, 8) * 60 + r.pick([0, 10, 20, 30]); const tm = rep(nb, () => { const o = t0; t0 += r.pick([30, 40, 45, 60]); let c = o; return [o].concat(gap.map(g => c += g)); }), f = v => tstr(Math.floor(v / 60), v % 60);
    const pr = r.shuf(rep(nb, b => rep(ns - 1, s => [b, s + 1])).flat()).slice(0, 3).map(([b, s]) => [`第 ${b + 1} 班車幾點到「${st[s]}」？`, f(tm[b][s])]);
    const s2 = r.int(1, ns - 1), lim = tm[r.int(1, nb - 1)][s2] + 5, k = r.int(0, nb - 2), [i, j] = r.sample(rep(ns, x => x), 2).sort((a, b) => a - b), w = r.int(1, nb - 1), wt = tm[w][0] - r.int(3, 12);
    const all = [pr[0], [`最早的一班車幾點從「${st[0]}」開出？`, f(tm[0][0])], [`從「${st[0]}」坐到「${st[ns - 1]}」要幾分鐘？`, gap.reduce((a, c) => a + c, 0) + ' 分鐘'], pr[1], [`第 ${k + 1} 班和第 ${k + 2} 班在「${st[0]}」相差幾分鐘？`, (tm[k + 1][0] - tm[k][0]) + ' 分鐘'],
      [`想在 ${f(lim)} 以前到「${st[s2]}」，最晚要搭第幾班？`, '第 ' + (tm.filter(x => x[s2] <= lim).length) + ' 班'], pr[2], [`最後一班車幾點到「${st[ns - 1]}」？`, f(tm[nb - 1][ns - 1])], [`從「${st[i]}」坐到「${st[j]}」要幾分鐘？`, gap.slice(i, j).reduce((a, c) => a + c, 0) + ' 分鐘'], [`${f(wt)} 走到「${st[0]}」等車，最快可以搭到第幾班？`, '第 ' + (w + 1) + ' 班']];
    const qs = all.slice(0, lv(L, 6, 8, 10));
    return { tip: '這是一張公車時刻表（練習用）。看表回答問題。', body: G([[{ t: '站名', k: 'sum' }].concat(rep(nb, i => ({ t: `第 ${i + 1} 班`, k: 'sum' })))].concat(st.map((n, i) => [{ t: n, k: 'sum' }].concat(tm.map(x => f(x[i]))))), 0, lv(L, 17, 15.5, 14), 'wide full nmf slim'), ans: A(qs.map(q => q[1])), after: Q(qs.map(q => q[0] + ' ' + B(28)), 1, { fs: lv(L, 16, 14.5, 13.5) }) };
  });
  W.add('life', '用藥時間表', '易：3 種藥、6 題｜中：4 種藥、8 題｜難：5 種藥、10 題', (r, L) => {
    const n = lv(L, 3, 4, 5), md = r.sample(['血壓藥', '胃藥', '維他命', '血糖藥', '鈣片', '止痛藥'], n), tt = ['早餐後', '午餐後', '晚餐後', '睡前'];
    const g = md.map(() => { const k = r.int(1, 3); const on = r.sample([0, 1, 2, 3], k); return rep(4, i => on.includes(i) ? r.pick([1, 1, 2]) : 0); });
    const [t, t2] = r.sample([0, 1, 2, 3], 2), [i, i2] = r.sample(rep(n, x => x), 2), tot = g.map(x => x.reduce((a, b) => a + b)), mx = Math.max(...tot), which = k => md.filter((_, j) => g[j][k]).join('、') || '不用吃';
    const all = [[`「${md[i]}」一天要吃幾次？`, g[i].filter(v => v).length + ' 次'], [`${tt[0]}要吃哪幾種藥？`, which(0)], [`${tt[t]}一共要吃幾顆藥？`, g.reduce((a, x) => a + x[t], 0) + ' 顆'], ['一整天全部加起來要吃幾顆？', g.flat().reduce((a, b) => a + b, 0) + ' 顆'],
      [`「${md[i2]}」一整天一共要吃幾顆？`, tot[i2] + ' 顆'], [`${tt[3]}要吃哪幾種藥？`, which(3)], [`「${md[i2]}」一天要吃幾次？`, g[i2].filter(v => v).length + ' 次'], [`${tt[t2]}一共要吃幾顆藥？`, g.reduce((a, x) => a + x[t2], 0) + ' 顆'],
      [`哪些時間「不用」吃「${md[i]}」？`, tt.filter((_, k) => !g[i][k]).join('、')], [`一天吃最多顆的是哪一種藥？`, md.filter((_, j) => tot[j] === mx).join('、') + (tot.filter(v => v === mx).length > 1 ? '（一樣多）' : '')]];
    const qs = all.slice(0, lv(L, 6, 8, 10));
    return { tip: '這是一張練習用的用藥時間表，數字代表要吃幾顆。看表回答問題。（實際用藥請照醫師和藥師的指示）', body: G([[{ t: '藥名', k: 'sum' }].concat(tt.map(x => ({ t: x, k: 'sum' })))].concat(md.map((m, j) => [{ t: m, k: 'sum' }].concat(g[j].map(v => v ? v + ' 顆' : '—')))), 0, lv(L, 18, 16.5, 15), 'wide full slim'), after: Q(qs.map(q => q[0] + ' ' + B(36)), 1, { fs: lv(L, 16, 15, 14) }), ans: A(qs.map(q => q[1])) };
  });
  W.add('life', '購物預算', '易：帶 100 元｜中：帶 200 元｜難：帶 500 元、買三樣（各 8 題）', (r, L) => {
    const bud = lv(L, 100, 200, 500), shop = r.sample(PRICE, 6);
    const qs = rep(8, () => { const it = r.sample(shop, lv(L, 2, 2, 3)).map(p => [p, r.int(1, lv(L, 1, 2, 3))]), sum = it.reduce((a, [p, q]) => a + p[2] * q, 0); return [`買 ${it.map(([p, q]) => `${p[1]} ${q} 個`).join('、')}　☐ 夠　☐ 不夠　（剩／差）${B(16)} 元`, sum <= bud ? `夠，剩 ${bud - sum} 元` : `不夠，差 ${sum - bud} 元`]; });
    return { tip: `你的錢包裡有 ${bud} 元。看價目表，判斷每一題的錢夠不夠，並算出會剩多少或差多少。`, body: `<div class="shop">${shop.map(p => `<div>${EM(p[0], 10)}<b>${p[1]}</b><span class="nm">${p[2]} 元</span></div>`).join('')}</div>` + Q(qs.map(q => q[0]), 1, { fs: lv(L, 15, 14, 12.5) }), ans: A(qs.map(q => q[1])) };
  });
  W.add('life', '時間計算', '易：整點半點、加 30 或 60 分｜中：5 分鐘單位｜難：兩段時間（各 8 題）', (r, L) => {
    const f = v => tstr(Math.floor(v / 60) % 24, v % 60), acts = [['出門', '搭車', '到醫院'], ['開始煮飯', '煮了', '煮好'], ['開始散步', '走了', '回到家'], ['電視節目開始', '播了', '結束'], ['上課', '上了', '下課']];
    const qs = rep(8, () => { const a = r.pick(acts), s = r.int(7, 18) * 60 + (L === 1 ? r.pick([0, 30]) : r.int(0, 11) * 5), d = L === 1 ? r.pick([30, 60]) : r.int(2, 18) * 5, d2 = r.int(2, 9) * 5;
      if (L === 3) return [`${f(s)} ${a[0]}，${a[1]} ${d} 分鐘，中間又休息 ${d2} 分鐘，幾點${a[2]}？`, f(s + d + d2)];
      return r() < .7 ? [`${f(s)} ${a[0]}，${a[1]} ${d} 分鐘，幾點${a[2]}？`, f(s + d)] : [`${f(s)} ${a[0]}，${f(s + d)} ${a[2]}，一共花了幾分鐘？`, d + ' 分鐘']; });
    return { tip: '算一算時間。可以在旁邊畫時鐘幫忙想。', body: Q(qs.map(q => `<div class="colx" style="gap:2mm"><div>${q[0]}</div><div>答：${B(40)}</div></div>`), 1, { fs: lv(L, 16.5, 15.5, 14.5) }), ans: A(qs.map(q => q[1])) };
  });
  W.add('life', '看收據回答', '易：4 樣、6 題｜中：5 樣、8 題｜難：6 樣、9 題、合計要自己算', (r, L) => {
    const it = r.sample(PRICE, lv(L, 4, 5, 6)).map(p => [p, r.int(1, 3)]), sub = it.map(([p, q]) => p[2] * q), sum = sub.reduce((a, b) => a + b, 0), pay = [100, 200, 500, 1000].find(v => v >= sum) || 1000, mx = Math.max(...sub), mn = Math.min(...sub), nm = v => it.filter((_, k) => sub[k] === v).map(x => x[0][1]).join('、'), k = r.int(1, it.length - 1), m = it.findIndex(x => x[1] > 1), u = m < 0 ? 0 : m;
    const rc = `<div class="receipt" style="font-size:13pt"><b>幸福商店（練習用收據）</b><div class="rl"><span>品名</span><span>數量</span><span>小計</span></div>${it.map(([p, q]) => `<div class="rl"><span>${p[1]}</span><span class="nm">${q}</span><span class="nm">${p[2] * q}</span></div>`).join('')}<div class="rl rt"><span>合計</span><span></span><span class="nm">${L === 3 ? '？' : sum}</span></div><div class="rl"><span>收您</span><span></span><span class="nm">${pay}</span></div><div class="rl"><span>找零</span><span></span><span class="nm">${L === 1 ? pay - sum : '？'}</span></div></div>`;
    const all = [['一共買了幾種東西？', it.length + ' 種'], ['哪一樣東西的小計最多？', nm(mx)], [`${it[0][0][1]}買了幾個？`, it[0][1] + ' 個'], ['全部東西的數量加起來是幾個？', it.reduce((a, x) => a + x[1], 0) + ' 個'], [`${it[k][0][1]}的小計是多少錢？`, sub[k] + ' 元'], [`${it[u][0][1]}一個多少錢？（小計 ÷ 數量）`, it[u][0][2] + ' 元'],
      ['應該找回多少錢？', (pay - sum) + ' 元'], ['哪一樣東西的小計最少？', nm(mn)], ['合計是多少錢？', sum + ' 元']];
    const qs = all.slice(0, lv(L, 6, 8, 9));
    return { tip: '看這張收據，回答下面的問題。', body: rc, after: Q(qs.map(q => q[0] + ' ' + B(32)), 1, { fs: lv(L, 16, 15, 14.5) }), ans: A(qs.map(q => q[1])) };
  });
  W.add('life', '通訊錄查找', '易：8 筆、8 題｜中：10 筆、10 題｜難：12 筆、10 題', (r, L) => {
    const n = lv(L, 8, 10, 12), rel = r.sample(['兒子', '女兒', '家庭醫師', '鄰居', '里長', '藥局', '孫子', '老同學', '計程車行', '水電行', '妹妹', '社區據點'], n), d = k => rep(k, () => r.int(0, 9)).join(''), ph = rep(n, () => `5550-${d(4)}`);
    const o = r.shuf(rep(n, x => x)), [a, b, c, e, g, h, p, q] = o, last = ph[c].slice(-1);
    const all = [[`「${rel[a]}」的電話是幾號？`, ph[a]], [`${ph[b]} 是誰的電話？`, rel[b]], [`「${rel[c]}」排在第幾筆？`, '第 ' + (c + 1) + ' 筆'], [`「${rel[e]}」的電話是幾號？`, ph[e]], [`${ph[g]} 是誰的電話？`, rel[g]], [`第 ${h + 1} 筆是誰？`, rel[h]],
      [`電話最後一碼是 ${last} 的有幾筆？`, ph.filter(x => x.slice(-1) === last).length + ' 筆'], [`「${rel[p]}」的電話是幾號？`, ph[p]], [`${ph[q]} 是誰的電話？`, rel[q]], [`「${rel[b]}」排在第幾筆？`, '第 ' + (b + 1) + ' 筆']];
    const qs = all.slice(0, lv(L, 8, 10, 10));
    return { tip: '這是一份練習用的通訊錄（號碼都是虛構的）。看表回答問題。', body: G([[{ t: '編號', k: 'sum' }, { t: '對象', k: 'sum' }, { t: '電話', k: 'sum' }]].concat(rep(n, x => [x + 1, rel[x], `<span class="nm">${ph[x]}</span>`])), 0, lv(L, 14, 13, 12), 'wide full slim'), after: Q(qs.map(q => q[0] + ' ' + B(36)), 1, { fs: lv(L, 15, 13.5, 13) }), ans: A(qs.map(q => q[1])) };
  });
})();

/* ===== 運筆書寫（7） ===== */
(() => {
  const DASH = 'fill="none" stroke="#999" stroke-width="1.1" stroke-dasharray="3 2.4" stroke-linecap="round" stroke-linejoin="round"';
  const st = (x, y) => `<circle cx="${x}" cy="${y}" r="2.2"/>`;
  W.add('pen', '描直線', '易：22 條、橫線直線｜中：25 條、加上斜線鋸齒線｜難：28 條、間距小', (r, L) => {
    const n = lv(L, 10, 11, 12); let s = '', y = 8; const gap = lv(L, 11, 10, 9);
    for (let i = 0; i < n; i++, y += gap) s += st(8, y) + `<path d="M8 ${y}H172" ${DASH}/>`;
    y += 3; const h = 236 - y - 6, k = lv(L, 12, 14, 16);
    for (let i = 0; i < k; i++) { const x = 12 + i * 156 / (k - 1), t = L === 1 ? 0 : i % 3; s += st(x, y) + (t === 0 ? `<path d="M${x} ${y}V${y + h}" ${DASH}/>` : t === 1 ? `<path d="M${x} ${y}l${156 / (k - 1) * .8} ${h}" ${DASH}/>` : `<path d="M${x} ${y}${rep(6, j => `l${j % 2 ? -4 : 4} ${h / 6}`).join('')}" ${DASH}/>`); }
    return { tip: '從黑點開始，沿著虛線慢慢描，每一條都要描。手腕放鬆，盡量不要超出線。', body: SVG(180, 236, s, 180) };
  });
  W.add('pen', '描曲線', '易：9 條大波浪｜中：11 條小波浪、圓弧｜難：12 條迴圈、螺旋', (r, L) => {
    let s = ''; const n = lv(L, 9, 11, 12), gap = 236 / n;
    for (let i = 0; i < n; i++) { const y = gap * (i + .5), amp = Math.min(gap * .36, lv(L, 14, 9, 8)), per = lv(L, 54, 36, 26), t = L === 3 ? i % 3 : L === 2 ? i % 2 : 0; let d = `M8 ${y}`;
      if (t === 0) for (let x = 8; x < 168; x += per) d += `q${per / 4} ${-amp * 2} ${per / 2} 0t${per / 2} 0`;
      else if (t === 1) for (let x = 8; x < 160; x += per / 1.5) d += `a${per / 3} ${amp * 1.2} 0 0 1 ${per / 1.5} 0`;
      else for (let x = 8; x < 150; x += 20) d += `c14 ${-amp * 2.4} 2 ${-amp * 2.4} 8 0s6 ${amp} 12 0`;
      s += st(8, y) + `<path d="${d}" ${DASH}/>`; }
    return { tip: '從黑點開始，沿著虛線一筆描到底，每一條都要描。不用快，穩穩地畫。', body: SVG(200, 236, s, 180) };
  });
  W.add('pen', '描圖形', '易：12 個大圖形｜中：20 個｜難：30 個小圖形', (r, L) => {
    const c = lv(L, 3, 4, 5), rw = lv(L, 4, 5, 6), mm = lv(L, 48, 38, 31);
    return { tip: '沿著虛線把每個圖形描一遍。描完可以在圖形裡面塗上顏色。', body: Q(rep(c * rw, i => `<svg viewBox="-12 -12 24 24" style="width:${mm}mm;height:${mm}mm">${shp((i + r.int(0, 7)) % 8, 0, 0, 9, 'none', 1.2).replace('stroke="#111"', 'stroke="#999" stroke-dasharray="4 3"')}</svg>`), c, { nonum: 1, st: 'justify-items:center' }) };
  });
  W.add('pen', '描寫數字國字', '易：數字 0–9｜中：10 個筆畫少的國字｜難：9 個筆畫較多的國字', (r, L) => {
    const cs = L === 1 ? rep(10, i => String(i)) : r.sample((L === 2 ? '一二三十大小人口山水上下中木日月' : '花草樹魚鳥馬家朋友學書開愛國電話').split(''), lv(L, 0, 10, 9)), s = lv(L, 18, 19, 22), k = Math.floor(172 / s) - 1;
    return { tip: '先描灰色的字，再在後面的空格自己寫，每一格都要寫滿。一筆一畫慢慢來。', body: cs.map(c => G([[{ t: c, k: 'solid' }].concat(rep(Math.ceil(k / 2), () => ({ t: c, k: 'ghost' }))).concat(rep(Math.floor(k / 2), () => ''))], s, s * 2.1, L === 1 ? 'nmf tian' : 'tian')).join('') };
  });
  W.add('pen', '連點成畫', '易：6 張圖、各 8–12 點｜中：6 張圖、各 12–18 點｜難：4 張圖、各 24–32 點', (r, L) => {
    const one = () => { const n = lv(L, r.int(8, 12), r.int(12, 18), r.int(24, 32)), spike = L > 1 || r() < .5; const pts = rep(n, i => { const t = Math.PI * 2 * i / n - Math.PI / 2, R = spike ? (i % 2 ? r.int(18, 26) : r.int(36, 44)) : r.int(30, 44); return [50 + R * Math.cos(t), 50 + R * Math.sin(t)]; });
      return SVG(100, 100, pts.map((p, i) => { const t = Math.PI * 2 * i / n - Math.PI / 2; return `<circle cx="${p[0]}" cy="${p[1]}" r="1.2"/><text x="${p[0] + 4.5 * Math.cos(t)}" y="${p[1] + 4.5 * Math.sin(t) + 1.6}" font-size="${lv(L, 5.5, 4.8, 3.9)}" font-weight="700" text-anchor="middle" font-family="Helvetica,Arial">${i + 1}</text>`; }).join(''), lv(L, 70, 70, 86)); };
    return { tip: '從 1 開始，照數字順序用直線把點連起來，最後一點再連回 1。每一張圖都要連完，看看會出現什麼形狀。', body: Q(rep(lv(L, 6, 6, 4), one), 2, { nonum: 1, st: 'justify-items:center' }) };
  });
  W.add('pen', '走道不碰邊', '易：7 條、寬 9 mm｜中：8 條、寬 6.5 mm｜難：9 條、寬 4.5 mm、彎多', (r, L) => {
    const w = lv(L, 9, 6.5, 4.5), n = lv(L, 7, 8, 9), gap = 236 / n; let s = '';
    for (let i = 0; i < n; i++) { const y = gap * (i + .5), amp = gap * .26, per = lv(L, 60, 44, 32); let d = `M12 ${y}`; const t = i % 3;
      if (t === 0) for (let x = 12; x < 160; x += per) d += `q${per / 4} ${-amp * 2} ${per / 2} 0t${per / 2} 0`;
      else if (t === 1) for (let x = 12, j = 0; x < 160; x += per / 2, j++) d += `l${per / 4} ${j % 2 ? amp : -amp}l${per / 4} ${j % 2 ? -amp : amp}`;
      else for (let x = 12, j = 0; x < 150; x += per / 2, j++) d += `v${j % 2 ? amp : -amp}h${per / 2}v${j % 2 ? -amp : amp}`;
      s += `<path d="${d}" fill="none" stroke="#111" stroke-width="${w + 1.2}" stroke-linejoin="round" stroke-linecap="butt"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="square"/>` + st(12, y); }
    return { tip: '從黑點出發，在兩條線中間的走道裡畫線走到另一頭，每一條都要走。盡量不要碰到兩邊的線。', body: SVG(200, 236, s, 180) };
  });
  W.add('pen', '看數字塗格子', '易：4 張圖、把 1 塗黑｜中：4 張圖、1 塗黑 2 畫斜線｜難：2 張圖、答案是雙數的塗黑', (r, L) => {
    const IC = ['01100110|11111111|11111111|11111111|01111110|00111100|00011000|00000000', '00011000|00111100|01111110|11111111|01100110|01100110|01111110|01111110', '00111100|01000010|10100101|10000001|10100101|10011001|01000010|00111100',
      '00011000|00111100|01111110|11111111|00011000|00011000|00011000|00011000', '00011000|00111100|01111110|11111111|01111110|00111100|00011000|00011000', '11111110|10000011|10000011|10000011|10000010|11111110|01111100|00000000'];
    const ps = r.sample(IC, lv(L, 4, 4, 2)).map(x => x.split('|').map(y => y.split('').map(Number)));
    const gs = ps.map(p => p.map(row => row.map(v => { if (L === 1) return v ? 1 : r.pick([2, 3]); if (L === 2) return v ? r.pick([1, 1, 2]) : r.pick([3, 4]); const a = r.int(1, 9); let b = r.int(1, 9); if (((a + b) % 2 === 0) !== !!v) b += b < 9 ? 1 : -1; return `${a}+${b}`; })));
    return { tip: lv(L, '把寫著「1」的格子全部塗黑，其他格子不要塗。四張圖都要塗，看看會出現什麼圖案。', '寫「1」的格子塗黑，寫「2」的格子畫斜線，其他不要塗。四張圖都要塗，看看會出現什麼圖案。', '先算出每一格的答案，答案是「雙數」的格子塗黑。兩張圖都要做，看看會出現什麼圖案。'), body: Q(gs.map(g => G(g, lv(L, 10.5, 10.5, 12.5), lv(L, 16, 16, 11), 'nmf')), lv(L, 2, 2, 1), { nonum: 1, st: 'justify-items:center' }), ans: '塗黑後的圖案：' + ps.map(p => `<span class="ansg">${mini(p, 3)}</span>`).join('') };
  });
})();
