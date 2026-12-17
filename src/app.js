'use strict';
/* 介面：篩選、A4 預覽、教案清單、列印 */
(() => {
  const $ = (s, e = document) => e.querySelector(s), LN = ['易', '中', '難'];
  const catOf = id => W.cats.find(c => c[0] === id);
  const S = { L: 2, cat: 'all', q: '', cart: [], seed: Date.now() % 1e6, name: true, ans: true, org: '' };
  try { Object.assign(S, JSON.parse(localStorage.getItem('cws') || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem('cws', JSON.stringify({ cart: S.cart, name: S.name, ans: S.ans, org: S.org, L: S.L })); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function sheet(t, L, seed, foot = '') {
    let o; try { o = t.gen(RNG(seed), L); } catch (e) { o = { tip: '', body: '<p>這一題產生失敗，請按「換一題」。</p>' }; console.error(t.name, e); }
    const html = `<div class="sheet"><div class="sh-h"><h2>${t.name}<small>${catOf(t.cat)[1]}・${LN[L - 1]}</small></h2><div class="sh-w">${S.name ? '姓名：＿＿＿＿＿　日期：＿＿＿＿　用時：＿＿ 分' : ''}</div></div>` +
      `<div class="sh-t">${o.tip || ''}</div><div class="sh-b">${o.body}${o.after || ''}</div><div class="sh-f"><span>${esc(S.org)}</span><span>${foot}</span></div></div>`;
    return { html, ans: o.ans };
  }
  const fit = el => { const w = el.clientWidth; if (w) el.style.setProperty('--s', w / (210 * 96 / 25.4)); };
  const refit = () => document.querySelectorAll('.thumb,.mview').forEach(fit);
  addEventListener('resize', refit);

  /* ---------- 題型牆 ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target, t = W.types[el.dataset.id - 1]; if (el.dataset.done !== String(S.L)) { el.innerHTML = sheet(t, S.L, t.id * 131 + S.L).html; el.dataset.done = S.L; fit(el); } } }), { rootMargin: '300px' });
  function gallery() {
    const q = S.q.trim(), list = W.types.filter(t => (S.cat === 'all' || t.cat === S.cat) && (!q || (t.name + t.skill + catOf(t.cat)[1]).includes(q)));
    $('#gal').innerHTML = list.map(t => { const c = catOf(t.cat), inC = S.cart.some(x => x.id === t.id);
      return `<div class="tc${inC ? ' in' : ''}" data-id="${t.id}"><div class="thumb" data-id="${t.id}"></div><div class="inf"><div class="nm1"><em>${String(t.id).padStart(3, '0')}</em><b>${t.name}</b></div><span class="tag" style="--c:${c[2]}">${c[1]}</span><div class="sk">${t.skill.split('｜').join('<br>')}</div>` +
        `<div class="acts"><button class="btn ghost" data-pv="${t.id}">放大預覽</button><button class="btn pri" data-add="${t.id}">${inC ? '再加 1 張' : '加入教案'}</button></div></div></div>`; }).join('') || '<p class="empty">找不到符合的題型，換個關鍵字試試。</p>';
    document.querySelectorAll('#gal .thumb').forEach(el => io.observe(el));
    $('#cnt').textContent = list.length;
  }
  function chips() {
    $('#chips').innerHTML = `<button class="chip-b${S.cat === 'all' ? ' on' : ''}" data-cat="all">全部 <small>${W.types.length}</small></button>` + W.cats.map(c => `<button class="chip-b${S.cat === c[0] ? ' on' : ''}" data-cat="${c[0]}" style="--c:${c[2]}"><i></i>${c[1]} <small>${W.types.filter(t => t.cat === c[0]).length}</small></button>`).join('');
    document.querySelectorAll('#lv button').forEach(b => b.classList.toggle('on', +b.dataset.l === S.L));
  }

  /* ---------- 教案清單 ---------- */
  const total = () => S.cart.reduce((a, x) => a + x.n, 0);
  function cart() {
    $('#items').innerHTML = S.cart.map((x, i) => { const t = W.types[x.id - 1];
      return `<div class="it"><b>${t.name}</b><button class="x" data-rm="${i}" title="移除">×</button><div class="ctl"><select data-lv="${i}">${LN.map((n, k) => `<option value="${k + 1}"${x.L === k + 1 ? ' selected' : ''}>${n}</option>`).join('')}</select><span class="stp"><button data-dec="${i}">−</button><span>${x.n} 張</span><button data-inc="${i}">＋</button></span><span style="color:var(--mute);font-size:12px">${catOf(t.cat)[1]}</span></div></div>`; }).join('') || '<div class="empty">還沒有選題型。<br>在左邊按「加入教案」，或用上面的快速組合。</div>';
    $('#tot').textContent = total(); $('#tsub').textContent = S.cart.length + ' 種題型';
    document.querySelectorAll('.go button').forEach(b => b.disabled = !S.cart.length);
    save();
  }
  function add(id, n = 1, L = S.L) { const e = S.cart.find(x => x.id === id && x.L === L); if (e) e.n = Math.min(50, e.n + n); else S.cart.push({ id, L, n }); cart(); document.querySelector(`.tc[data-id="${id}"]`)?.classList.add('in'); const b = document.querySelector(`[data-add="${id}"]`); if (b) b.textContent = '再加 1 張'; }
  function pages() {
    const out = [], ans = []; let k = 0; const tot = total();
    S.cart.forEach(x => { const t = W.types[x.id - 1]; for (let i = 0; i < x.n; i++) { k++; const s = sheet(t, x.L, S.seed + k * 7919 + t.id * 101, `第 ${k} / ${tot} 張`); out.push(s.html); if (s.ans) ans.push([k, t.name, s.ans]); } });
    if (S.ans && ans.length) { let cur = [], wt = 0; const flush = () => { if (cur.length) out.push(`<div class="sheet ans"><div class="sh-h"><h2>解答<small>給帶領者核對用</small></h2><div class="sh-w"></div></div><div class="sh-t"></div><div class="sh-b">${cur.join('')}</div><div class="sh-f"><span>${esc(S.org)}</span><span>解答</span></div></div>`); cur = []; wt = 0; };
      ans.forEach(([n, name, a]) => { const w = a.includes('ansg') ? (a.length > 9000 ? 11 : a.length > 5000 ? 14 : 8) : 3 + Math.floor(a.length / 200); if (wt + w > 48) flush(); cur.push(`<div class="ai"><b>第 ${n} 張　${name}</b>${a}</div>`); wt += w; }); flush(); }
    return out;
  }
  function doPrint() { $('#print').innerHTML = pages().join(''); setTimeout(() => window.print(), 80); }
  /* ---------- 直接下載 PDF／PPT（每頁轉成 A4 圖片） ---------- */
  const libs = {};
  const lib = f => libs[f] || (libs[f] = new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'lib/' + f; sc.onload = ok; sc.onerror = () => { delete libs[f]; no(new Error('lib')); }; document.head.appendChild(sc); }));
  let busy = false;
  async function download(kind) {
    if (busy || !S.cart.length) return; busy = true;
    const ov = $('#exov'), msg = $('#exmsg'), say = t => msg.textContent = t;
    ov.classList.add('on'); say('準備中…');
    try {
      await Promise.all([lib('modern-screenshot.js'), lib(kind === 'pdf' ? 'jspdf.umd.min.js' : 'pptxgen.bundle.js')]);
      const list = pages(), box = $('#exbox'), shots = [];
      await document.fonts.ready;
      for (let i = 0; i < list.length; i++) {
        say(`正在轉換第 ${i + 1} / ${list.length} 頁…`);
        box.innerHTML = list[i]; const el = box.firstElementChild;
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        shots.push(await modernScreenshot.domToJpeg(el, { scale: 2, quality: .9, backgroundColor: '#fff' }));
      }
      box.innerHTML = ''; say('正在打包檔案…');
      const d = new Date(), name = `認知紙本_${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}_${list.length}頁`;
      if (kind === 'pdf') { const doc = new jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true });
        shots.forEach((u, i) => { if (i) doc.addPage('a4', 'portrait'); doc.addImage(u, 'JPEG', 0, 0, 210, 297, undefined, 'FAST'); });
        doc.save(name + '.pdf'); }
      else { const ppt = new PptxGenJS(); ppt.defineLayout({ name: 'A4P', width: 8.27, height: 11.69 }); ppt.layout = 'A4P'; ppt.title = '認知紙本教案';
        shots.forEach(u => ppt.addSlide().addImage({ data: u, x: 0, y: 0, w: 8.27, h: 11.69 }));
        await ppt.writeFile({ fileName: name + '.pptx' }); }
      ov.classList.remove('on');
    } catch (err) { console.error(err); say('下載失敗：請重新整理後再試，或改用「列印／存成 PDF」。'); setTimeout(() => ov.classList.remove('on'), 4000); }
    finally { busy = false; $('#exbox').innerHTML = ''; }
  }
  function showAll() { const p = pages(); $('#allpg').innerHTML = p.map(h => `<div class="thumb">${h}</div>`).join(''); $('#allt').textContent = `成品預覽　共 ${p.length} 頁（含解答）`; $('#all').classList.add('on'); refit(); }

  /* ---------- 放大預覽 ---------- */
  const M = { id: 1, L: 2, seed: 1, n: 1 };
  function modal() { const t = W.types[M.id - 1], c = catOf(t.cat);
    $('#mview').innerHTML = sheet(t, M.L, M.seed).html; fit($('#mview'));
    $('#mside').innerHTML = `<span class="tag" style="--c:${c[2]}">${c[1]}</span><h3>${t.name}</h3><div class="sk">${t.skill.split('｜').join('<br>')}</div><div class="seg">${LN.map((n, k) => `<button data-ml="${k + 1}" class="${M.L === k + 1 ? 'on' : ''}">${n}</button>`).join('')}</div><button class="btn" data-re="1">換一題</button>` +
      `<div style="display:flex;gap:8px;align-items:center"><span class="stp"><button data-mn="-1">−</button><span>${M.n} 張</span><button data-mn="1">＋</button></span><button class="btn pri" data-madd="1" style="flex:1">加入教案</button></div><button class="btn ghost" data-close="1">關閉</button><div class="note">每一張都會重新出題，題目不會重複。加入後在右邊清單可以再調整難度和張數。</div>`; }

  document.addEventListener('click', e => {
    const d = e.target.closest('button,[data-id].thumb')?.dataset; if (!d) { if (e.target.id === 'modal') $('#modal').classList.remove('on'); return; }
    if (d.cat) { S.cat = d.cat; chips(); gallery(); }
    else if (d.l) { S.L = +d.l; chips(); document.querySelectorAll('#gal .thumb').forEach(el => { io.unobserve(el); io.observe(el); }); save(); }
    else if (d.add) add(+d.add);
    else if (d.pv || (d.id && e.target.closest('.thumb') && e.target.closest('#gal'))) { M.id = +(d.pv || d.id); M.L = S.L; M.seed = M.id * 131 + M.L; M.n = 1; $('#modal').classList.add('on'); modal(); }
    else if (d.ml) { M.L = +d.ml; modal(); }
    else if (d.re) { M.seed = Math.floor(Math.random() * 1e9); modal(); }
    else if (d.mn) { M.n = Math.max(1, Math.min(50, M.n + +d.mn)); modal(); }
    else if (d.madd) { add(M.id, M.n, M.L); $('#modal').classList.remove('on'); }
    else if (d.close) { $('#modal').classList.remove('on'); $('#all').classList.remove('on'); }
    else if (d.rm) { S.cart.splice(+d.rm, 1); cart(); gallery(); }
    else if (d.inc) { S.cart[+d.inc].n = Math.min(50, S.cart[+d.inc].n + 1); cart(); }
    else if (d.dec) { S.cart[+d.dec].n = Math.max(1, S.cart[+d.dec].n - 1); cart(); }
    else if (d.act === 'print') doPrint();
    else if (d.act === 'pdf' || d.act === 'ppt') download(d.act);
    else if (d.act === 'all') showAll();
    else if (d.act === 'reseed') { S.seed = Math.floor(Math.random() * 1e6); showAll(); }
    else if (d.act === 'clear') { S.cart = []; cart(); gallery(); }
    else if (d.pack) { const pool = d.pack === 'mix' ? W.cats.map(c => { const l = W.types.filter(t => t.cat === c[0]); return l[Math.floor(Math.random() * l.length)]; }) : W.types.filter(t => t.cat === d.pack).sort(() => Math.random() - .5).slice(0, 6); pool.forEach(t => add(t.id, 1)); gallery(); }
  });
  document.addEventListener('change', e => { const d = e.target.dataset;
    if (d.lv) { S.cart[+d.lv].L = +e.target.value; cart(); }
    else if (e.target.id === 'oName') { S.name = e.target.checked; save(); gallery(); }
    else if (e.target.id === 'oAns') { S.ans = e.target.checked; save(); }
  });
  $('#q').addEventListener('input', e => { S.q = e.target.value; gallery(); });
  $('#oOrg').addEventListener('input', e => { S.org = e.target.value; save(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { $('#modal').classList.remove('on'); $('#all').classList.remove('on'); } });

  S.cart = S.cart.filter(x => W.types[x.id - 1]);
  $('#oName').checked = S.name; $('#oAns').checked = S.ans; $('#oOrg').value = S.org; $('#nT').textContent = W.types.length;
  $('#packs').innerHTML = `<button class="btn ghost" data-pack="mix">八大類各 1 張</button>` + W.cats.map(c => `<button class="btn ghost" data-pack="${c[0]}">${c[1]} 6 張</button>`).join('');
  chips(); gallery(); cart();
  window.CWS = { sheet, pages, S };
})();
