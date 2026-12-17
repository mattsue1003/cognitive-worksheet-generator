'use strict';
/* 認知紙本教案生成器：核心工具與題庫資料（不碰 DOM，全部回傳 HTML 字串） */
const W = {
  types: [],
  cats: [['calc', '計算', '#3b64a0'], ['attn', '注意力', '#b9545f'], ['mem', '記憶', '#6e4f9e'], ['logic', '邏輯推理', '#9c7720'],
         ['vis', '視覺空間', '#2f7f86'], ['lang', '語言', '#a0522d'], ['life', '生活功能', '#4a5a7a'], ['pen', '運筆書寫', '#7a4a6a']],
  add(cat, name, skill, gen) { W.types.push({ id: W.types.length + 1, cat, name, skill, gen }); }
};

function RNG(seed) {
  let a = seed >>> 0;
  const f = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
  f.pick = arr => arr[Math.floor(f() * arr.length)];
  f.shuf = arr => { arr = arr.slice(); for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  f.sample = (arr, n) => f.shuf(arr).slice(0, n);
  f.until = (make, ok, max = 500) => { let v; for (let i = 0; i < max; i++) { v = make(); if (ok(v)) return v; } return v; };
  return f;
}

const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const lv = (L, a, b, c) => [a, b, c][L - 1];
const Q = (items, c = 2, o = {}) => `<div class="qs${o.tight ? ' tight' : ''}" style="grid-template-columns:repeat(${c},1fr);font-size:${o.fs || 18}pt;${o.st || ''}">` +
  items.map((x, i) => `<div class="q">${o.nonum ? '' : `<i>(${i + 1})</i>`}<div class="qc">${x}</div></div>`).join('') + '</div>';
const B = (w = 18) => `<span class="bl" style="width:${w}mm"></span>`;
const BX = (w = 14, h = w, t = '') => `<span class="bx" style="width:${w}mm;height:${h}mm">${t}</span>`;
const N = t => `<span class="nm">${t}</span>`;
const A = l => l.map((x, i) => `(${i + 1}) ${x}`).join('　');
const G = (rows, s = 10, fs = 14, cls = '', hh) => `<table class="g ${cls}" style="font-size:${fs}pt">` + rows.map(r => '<tr>' + r.map(c => {
  const o = (typeof c === 'object' && c !== null) ? c : { t: c };
  return `<td class="${o.k || ''}" style="width:${s}mm;height:${hh || s}mm">${o.t ?? ''}</td>`;
}).join('') + '</tr>').join('') + '</table>';
const SVG = (w, h, inner, mmw) => `<svg viewBox="0 0 ${w} ${h}" style="width:${mmw || w}mm;height:${(mmw || w) * h / w}mm;display:block">${inner}</svg>`;
const ROW = (items, gap = 4, st = '') => `<div class="row" style="gap:${gap}mm;${st}">${items.join('')}</div>`;
const COL = (items, st = '') => `<div class="colx" style="${st}">${items.join('')}</div>`;

/* ---------- 圖形 ---------- */
const SH = ['c', 's', 't', 'd', 'star', 'plus', 'hex', 'heart'];
const SHN = ['圓形', '正方形', '三角形', '菱形', '星形', '十字形', '六邊形', '愛心'];
function shp(k, x = 0, y = 0, r = 9, fill = 'none', sw = 1.3) {
  const a = `fill="${fill}" stroke="#111" stroke-width="${sw}" stroke-linejoin="round" vector-effect="non-scaling-stroke" transform="translate(${x} ${y}) scale(${r / 9})"/>`;
  const pg = n => rep(n, i => { const t = Math.PI * 2 * i / n - Math.PI / 2; return (9 * Math.cos(t)).toFixed(2) + ',' + (9 * Math.sin(t)).toFixed(2); }).join(' ');
  switch (SH[k]) {
    case 'c': return `<circle r="8.5" ${a}`;
    case 's': return `<rect x="-8" y="-8" width="16" height="16" ${a}`;
    case 't': return `<polygon points="0,-9 9.5,7.5 -9.5,7.5" ${a}`;
    case 'd': return `<polygon points="0,-10 7.5,0 0,10 -7.5,0" ${a}`;
    case 'star': return `<polygon points="${rep(10, i => { const t = Math.PI * i / 5 - Math.PI / 2, R = i % 2 ? 4.2 : 10; return (R * Math.cos(t)).toFixed(2) + ',' + (R * Math.sin(t)).toFixed(2); }).join(' ')}" ${a}`;
    case 'plus': return `<polygon points="-3,-9 3,-9 3,-3 9,-3 9,3 3,3 3,9 -3,9 -3,3 -9,3 -9,-3 -3,-3" ${a}`;
    case 'hex': return `<polygon points="${pg(6)}" ${a}`;
    default: return `<path d="M0 8.5 C-13 -1 -7 -11 0 -4 C7 -11 13 -1 0 8.5Z" ${a}`;
  }
}
const FILLS = ['none', '#222', '#aaa'];
const shs = (k, mm = 10, fill = 'none') => `<svg viewBox="-12 -12 24 24" style="width:${mm}mm;height:${mm}mm;vertical-align:middle">${shp(k, 0, 0, 9, fill)}</svg>`;
const EM = (e, mm = 10, sil = false) => `<span class="em${sil ? ' sil' : ''}" style="font-size:${mm}mm">${e}</span>`;

/* ---------- 小格子圖樣 ---------- */
const pat = (r, n, d = 0.45) => r.until(() => rep(n, () => rep(n, () => r() < d ? 1 : 0)), p => { const c = p.flat().reduce((a, b) => a + b, 0); return c >= n && c <= n * n - n; });
const rot = p => p[0].map((_, c) => p.map(row => row[c]).reverse());
const flip = p => p.map(row => row.slice().reverse());
const pkey = p => p.map(row => row.join('')).join('|');
const mini = (p, s = 6, cls = '') => G(p.map(row => row.map(v => ({ t: '', k: v ? 'on' : '' }))), s, 8, 'mini ' + cls);
const tweak = (r, p, k = 1) => { const q = p.map(row => row.slice()); for (let i = 0; i < k; i++) { const a = r.int(0, q.length - 1), b = r.int(0, q[0].length - 1); q[a][b] ^= 1; } return q; };

/* ---------- 直式、時鐘、連連看、記憶版面 ---------- */
function vert(a, b, op, ans) {
  const row = (vals, cls = '') => `<div class="vr ${cls}">` + vals.map(v => `<span>${v}</span>`).join('') + '</div>';
  const w = Math.max(String(a).length, String(b).length) + 1;
  const pad = (s, sym = '') => { const d = String(s).split(''); while (d.length < w - 1) d.unshift(''); return [sym].concat(d); };
  const sym = { '+': '＋', '-': '－', '*': '×' }[op];
  return `<div class="v" style="--w:${w}">${row(pad(a))}${row(pad(b, sym), 'b')}${row(rep(w, () => ''), 'a')}</div>`;
}
function clock(h, m, hands = true, mm = 42) {
  let s = '<circle cx="50" cy="50" r="47" fill="#fff" stroke="#111" stroke-width="2"/>';
  for (let i = 0; i < 60; i++) { const t = Math.PI * 2 * i / 60, big = i % 5 === 0, r1 = big ? 41 : 44; s += `<line x1="${50 + r1 * Math.sin(t)}" y1="${50 - r1 * Math.cos(t)}" x2="${50 + 47 * Math.sin(t)}" y2="${50 - 47 * Math.cos(t)}" stroke="#111" stroke-width="${big ? 1.6 : .6}"/>`; }
  for (let i = 1; i <= 12; i++) { const t = Math.PI * 2 * i / 12; s += `<text x="${50 + 34 * Math.sin(t)}" y="${50 - 34 * Math.cos(t) + 3.6}" font-size="10" font-weight="700" text-anchor="middle" font-family="Helvetica,Arial">${i}</text>`; }
  if (hands) {
    const tm = Math.PI * 2 * m / 60, th = Math.PI * 2 * ((h % 12) + m / 60) / 12;
    s += `<line x1="50" y1="50" x2="${50 + 20 * Math.sin(th)}" y2="${50 - 20 * Math.cos(th)}" stroke="#111" stroke-width="3.4" stroke-linecap="round"/>`;
    s += `<line x1="50" y1="50" x2="${50 + 31 * Math.sin(tm)}" y2="${50 - 31 * Math.cos(tm)}" stroke="#111" stroke-width="1.8" stroke-linecap="round"/>`;
  }
  return SVG(100, 100, s + '<circle cx="50" cy="50" r="2.2"/>', mm);
}
const tstr = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const match = (left, right, fs = 18) => `<div class="mt" style="font-size:${fs}pt">` + left.map((l, i) =>
  `<div class="mr"><span class="ml">${l}</span><b></b><span class="msp"></span><b></b><span class="mrr">${right[i]}</span></div>`).join('') + '</div>';
const memo = (top, bottom, hint = '看 1 分鐘') => `<div class="memo"><div class="mtop"><div class="mlab">記住這些（${hint}）</div>${top}</div>` +
  `<div class="fold"><span>沿這條虛線往後摺，蓋住上面再作答</span></div><!--D--><div class="mbot">${bottom}</div></div>`;

/* ---------- 數獨 ---------- */
function sudoku(r, n, br, bc, givens) {
  const ok = (g, R, C, v) => { for (let k = 0; k < n; k++) if (g[R][k] === v || g[k][C] === v) return false; const r0 = R - R % br, c0 = C - C % bc; for (let i = 0; i < br; i++) for (let j = 0; j < bc; j++) if (g[r0 + i][c0 + j] === v) return false; return true; };
  const cnt = (g, lim) => {
    let best = null;
    for (let R = 0; R < n; R++) for (let C = 0; C < n; C++) if (!g[R][C]) { const cd = []; for (let v = 1; v <= n; v++) if (ok(g, R, C, v)) cd.push(v); if (!best || cd.length < best[2].length) best = [R, C, cd]; if (!cd.length) return 0; }
    if (!best) return 1; let t = 0;
    for (const v of best[2]) { g[best[0]][best[1]] = v; t += cnt(g, lim - t); g[best[0]][best[1]] = 0; if (t >= lim) break; }
    return t;
  };
  const s = rep(n, () => rep(n, () => 0));
  const fill = i => { if (i === n * n) return true; const R = Math.floor(i / n), C = i % n; for (const v of r.shuf(rep(n, k => k + 1))) if (ok(s, R, C, v)) { s[R][C] = v; if (fill(i + 1)) return true; s[R][C] = 0; } return false; };
  fill(0);
  const p = s.map(row => row.slice()); let left = n * n;
  for (const [R, C] of r.shuf(rep(n * n, i => [Math.floor(i / n), i % n]))) { if (left <= givens) break; const v = p[R][C]; p[R][C] = 0; if (cnt(p.map(x => x.slice()), 2) === 1) left--; else p[R][C] = v; }
  return { p, s };
}
const sudG = (g, n, br, bc, s, fs, f = v => v || '', given) => G(g.map((row, R) => row.map((v, C) => ({
  t: f(v), k: (R % br === 0 ? 'kt ' : '') + (C % bc === 0 ? 'kl ' : '') + (R === n - 1 ? 'kb ' : '') + (C === n - 1 ? 'kr ' : '') + (given && !given[R][C] ? 'an' : '')
}))), s, fs, 'sud nmf');

/* ---------- 迷宮 ---------- */
function maze(r, w, h, mmw) {
  const vis = rep(h, () => rep(w, () => 0)), E = rep(h, () => rep(w, () => 1)), S = rep(h, () => rep(w, () => 1));
  const st = [[0, 0]]; vis[0][0] = 1;
  while (st.length) {
    const [x, y] = st[st.length - 1];
    const nb = r.shuf([[1, 0], [-1, 0], [0, 1], [0, -1]]).filter(([dx, dy]) => x + dx >= 0 && x + dx < w && y + dy >= 0 && y + dy < h && !vis[y + dy][x + dx]);
    if (!nb.length) { st.pop(); continue; }
    const [dx, dy] = nb[0];
    if (dx === 1) E[y][x] = 0; if (dx === -1) E[y][x - 1] = 0; if (dy === 1) S[y][x] = 0; if (dy === -1) S[y - 1][x] = 0;
    vis[y + dy][x + dx] = 1; st.push([x + dx, y + dy]);
  }
  const c = 10; let d = `M${c} 0H${w * c}V${(h - 1) * c}M${(w - 1) * c} ${h * c}H0V${c}`;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (E[y][x] && x < w - 1) d += `M${(x + 1) * c} ${y * c}v${c}`; if (S[y][x] && y < h - 1) d += `M${x * c} ${(y + 1) * c}h${c}`; }
  return SVG(w * c + 4, h * c + 4, `<g transform="translate(2 2)"><path d="${d}" fill="none" stroke="#111" stroke-width="1.1" stroke-linecap="square"/>` +
    `<text x="${c / 2}" y="${c * .68}" font-size="5" text-anchor="middle">起</text><text x="${(w - .5) * c}" y="${(h - .32) * c}" font-size="5" text-anchor="middle">終</text></g>`, mmw);
}

/* ---------- 題庫資料 ---------- */
const ITEMS = [
  ['🍎', '蘋果', '水果'], ['🍌', '香蕉', '水果'], ['🍇', '葡萄', '水果'], ['🍉', '西瓜', '水果'], ['🍓', '草莓', '水果'], ['🍊', '橘子', '水果'], ['🍍', '鳳梨', '水果'], ['🍑', '水蜜桃', '水果'],
  ['🐶', '狗', '動物'], ['🐱', '貓', '動物'], ['🐷', '豬', '動物'], ['🐮', '牛', '動物'], ['🐔', '雞', '動物'], ['🐟', '魚', '動物'], ['🐰', '兔子', '動物'], ['🐘', '大象', '動物'], ['🐴', '馬', '動物'], ['🐑', '羊', '動物'],
  ['🚗', '汽車', '交通工具'], ['🚌', '公車', '交通工具'], ['🚲', '腳踏車', '交通工具'], ['✈️', '飛機', '交通工具'], ['🚂', '火車', '交通工具'], ['🚢', '輪船', '交通工具'], ['🚑', '救護車', '交通工具'],
  ['☂️', '雨傘', '用品'], ['👓', '眼鏡', '用品'], ['🔑', '鑰匙', '用品'], ['⌚', '手錶', '用品'], ['📱', '手機', '用品'], ['👟', '鞋子', '用品'], ['✂️', '剪刀', '用品'], ['📖', '書', '用品'], ['🪑', '椅子', '用品'], ['🧦', '襪子', '用品'],
  ['🍚', '白飯', '食物'], ['🍜', '麵', '食物'], ['🥚', '雞蛋', '食物'], ['🍞', '麵包', '食物'], ['🥛', '牛奶', '食物'], ['🥕', '紅蘿蔔', '食物'], ['🌽', '玉米', '食物'], ['🍆', '茄子', '食物'], ['🍅', '番茄', '食物']
].map(([e, n, c]) => ({ e, n, c }));
const byCat = c => ITEMS.filter(x => x.c === c);
const ICATS = ['水果', '動物', '交通工具', '用品', '食物'];
const IDIOMS = '一心一意 三心二意 五花八門 七上八下 九牛一毛 十全十美 百發百中 千軍萬馬 萬紫千紅 馬到成功 龍飛鳳舞 虎頭蛇尾 畫蛇添足 守株待兔 對牛彈琴 井底之蛙 亡羊補牢 鶴立雞群 如魚得水 一石二鳥 半途而廢 自言自語 人山人海 風和日麗 春暖花開 鳥語花香 山明水秀 心想事成 年年有餘 花好月圓 身體健康 笑口常開 一帆風順 步步高升 大吉大利 金玉滿堂 福如東海 壽比南山 平安喜樂 萬事如意'.split(' ');
const OPP = '大小 高矮 胖瘦 長短 快慢 冷熱 黑白 上下 左右 前後 開關 多少 新舊 輕重 早晚 深淺 遠近 哭笑 買賣 進出 粗細 乾濕 明暗 甜苦 來去 真假 軟硬 寬窄'.split(' ');
const MEAS = '隻狗 本書 張紙 輛車 雙鞋子 件衣服 杯茶 碗飯 朵花 棵樹 條魚 把雨傘 頂帽子 顆蘋果 間房子 頭牛 匹馬 支筆 台電視 瓶醬油 封信 首歌 架飛機 艘船 塊蛋糕 串葡萄 副眼鏡 片葉子'.split(' ').map(s => [s[0], s.slice(1)]);
const SPLIT = '日月明 木木林 女子好 人木休 口鳥鳴 小大尖 田力男 禾火秋 日生星 山石岩 火火炎 門口問 言舌話 立日音 田心思 人言信 雨田雷 米分粉 女馬媽 木目相 口十古 日十早 人門閃 口門問 木寸村 水青清 言青請 日青晴 口乞吃 土也地'.split(' ').filter((s, i, a) => a.findIndex(x => x[2] === s[2]) === i);
const PROV = '一分耕耘|一分收穫 路遙知馬力|日久見人心 三個臭皮匠|勝過一個諸葛亮 有志者|事竟成 活到老|學到老 種瓜得瓜|種豆得豆 吃得苦中苦|方為人上人 近朱者赤|近墨者黑 知己知彼|百戰百勝 飯後百步走|活到九十九 少壯不努力|老大徒傷悲 千里之行|始於足下 留得青山在|不怕沒柴燒 家和|萬事興 天下無難事|只怕有心人 在家靠父母|出外靠朋友 吃果子|拜樹頭 一枝草|一點露 一日之計|在於晨 天公|疼憨人'.split(' ').map(s => s.split('|'));
const RIDD = [['千條線，萬條線，掉到水裡看不見', '雨'], ['紅公雞，綠尾巴，身體鑽到地底下', '紅蘿蔔'], ['有面沒有口，有腳沒有手', '桌子'], ['身穿綠衣裳，肚裡水汪汪，生的孩子多，個個黑臉龐', '西瓜'],
  ['小小一間房，只有一扇窗，唱歌又演戲，天天換花樣', '電視'], ['兄弟七八個，圍著柱子坐，大家一分手，衣服都扯破', '大蒜'], ['麻屋子，紅帳子，裡面住個白胖子', '花生'], ['兩個小口袋，天天隨身帶，要是少一個，就把人笑壞', '襪子'],
  ['上邊毛，下邊毛，中間一顆黑葡萄', '眼睛'], ['左一片，右一片，隔座山頭不見面', '耳朵'], ['有風就不動，一動就有風', '扇子'], ['小時四條腿，長大兩條腿，老了三條腿', '人'],
  ['身穿三百多件衣，每天脫一件，年底剩張皮', '日曆'], ['頭戴紅帽子，身穿白袍子，走路搖搖擺，說話高嗓子', '鵝'], ['一個老公公，天亮就上工，哪天不上工，不是下雨就颳風', '太陽'], ['白白一片像雪花，放進湯裡就不見，少了它菜沒味道', '鹽']];
const ANALOGY = [['鳥', '飛', '魚', '游'], ['白天', '太陽', '晚上', '月亮'], ['手', '手套', '腳', '襪子'], ['醫生', '醫院', '老師', '學校'], ['筆', '寫字', '剪刀', '剪紙'], ['冬天', '冷', '夏天', '熱'], ['稻米', '白飯', '麵粉', '麵包'],
  ['眼睛', '看', '耳朵', '聽'], ['鑰匙', '門', '遙控器', '電視'], ['牛', '牛奶', '雞', '雞蛋'], ['口渴', '喝水', '肚子餓', '吃飯'], ['下雨', '雨傘', '出太陽', '帽子'], ['書', '讀', '歌', '唱'], ['汽車', '馬路', '輪船', '大海'], ['蜜蜂', '蜂蜜', '蠶', '蠶絲'], ['早上', '早餐', '晚上', '晚餐']];
const SENT = [['我', '每天早上', '去公園', '散步'], ['媽媽', '在廚房', '煮', '晚餐'], ['阿公', '喜歡', '在院子裡', '種花'], ['下雨天', '出門', '要記得', '帶雨傘'], ['我', '把鑰匙', '放在', '桌子上'], ['孫子', '放學後', '來家裡', '看我'],
  ['吃飯前', '要記得', '把手', '洗乾淨'], ['每個星期三', '我', '去市場', '買菜'], ['今天', '天氣很好', '我們', '一起', '去爬山'], ['睡覺前', '記得', '關燈', '和', '關瓦斯'], ['過年的時候', '全家人', '一起', '吃', '年夜飯'], ['醫生', '提醒我', '每天', '要', '多喝水'],
  ['昨天下午', '鄰居', '送給我', '一袋', '自己種的', '青菜'], ['我', '和老朋友', '約好', '星期六', '在車站', '見面']];
const TYPO = [['今天天氣很好', '氣', '汽'], ['我喜歡喝牛奶', '牛', '午'], ['太陽從東邊升起', '太', '大'], ['明天要去看醫生', '天', '夫'], ['請把門關起來', '門', '們'], ['他是我的好朋友', '朋', '明'], ['公園裡有很多人', '人', '入'], ['晚上八點睡覺', '睡', '誰'],
  ['記得帶鑰匙出門', '帶', '代'], ['這些水果很新鮮', '新', '親'], ['我已經吃飽了', '已', '己'], ['買一斤白米回家', '白', '自'], ['用刀子切菜', '刀', '力'], ['土地公廟很熱鬧', '土', '士'], ['小鳥在樹上唱歌', '鳥', '烏'], ['今天是星期日', '日', '目'], ['我住在台灣', '住', '往'], ['洗手要用肥皂', '手', '毛']];
const HEADS = '花水火山大小天電手車心人風雨日月飯茶書家'.split('');
const CHAIN0 = '天空 花園 水果 火車 電話 朋友 太陽 月亮 老師 早安 快樂 健康 公園 學校 開心 平安'.split(' ');
const NAMECATS = ['水果', '動物', '蔬菜', '交通工具', '家電', '顏色', '職業', '台灣的縣市', '節日', '運動', '飲料', '花', '身體部位', '廚房用品', '小吃', '樂器'];
const SIMCH = '大太 日目 人入 土士 己已 未末 鳥烏 干千 王玉 白自 刀力 天夫 木本 田由 石右 見貝 午牛 今令'.split(' ');
const PEOPLE = ['王先生', '李太太', '陳阿姨', '林伯伯', '張老師', '黃小姐', '吳爺爺', '劉奶奶'];
const JOBS = ['醫生', '老師', '廚師', '司機', '農夫', '警察', '護理師', '郵差'];
const HOBBY = ['釣魚', '唱歌', '下棋', '種花', '爬山', '跳舞', '畫畫', '游泳'];
const STEPS = [['泡茶', ['燒開水', '把茶葉放進茶壺', '倒入熱水', '等三分鐘', '把茶倒進杯子']], ['洗衣服', ['把衣服放進洗衣機', '加入洗衣精', '按下開始鍵', '洗好後拿出來', '把衣服晾起來']],
  ['刷牙', ['拿起牙刷', '擠上牙膏', '刷牙兩分鐘', '用水漱口', '把牙刷洗乾淨放好']], ['煮飯', ['用量杯量米', '把米洗乾淨', '加入適量的水', '按下電鍋開關', '飯煮好後盛飯']],
  ['寄信', ['把信寫好', '把信放進信封', '寫上收件地址', '貼上郵票', '投進郵筒']], ['看醫生', ['帶健保卡出門', '到櫃台掛號', '在候診區等叫號', '進診間看醫生', '到藥局領藥']],
  ['搭公車', ['走到公車站', '等公車進站', '上車刷卡', '到站前按下車鈴', '下車']], ['煎荷包蛋', ['開火把鍋子燒熱', '倒一點油', '把蛋打進鍋裡', '煎到兩面都熟', '關火盛到盤子裡']]];
const FILLCH = '的一是不了人我在有他這中大來上國個到說們為子和你地出道也時年得就那要下以生會自著去之過家學對可她裡後小麼心多天而能好都然沒日於起還發成事只作當想看文無開手十用主行方又如前所本見經頭面公同三已老從動兩長';
const PRICE = [['🍎', '蘋果', 25], ['🍌', '香蕉', 15], ['🍞', '麵包', 35], ['🥛', '牛奶', 30], ['🥚', '雞蛋', 10], ['🍚', '便當', 80], ['🍜', '湯麵', 60], ['🍉', '西瓜', 90], ['🧦', '襪子', 50], ['☂️', '雨傘', 120], ['📖', '筆記本', 45], ['🍅', '番茄', 20]];


/* ---------- 題庫補充 ---------- */
SENT.push(['弟弟', '在公園', '放', '風箏'], ['我', '用手機', '打電話', '給女兒'], ['爸爸', '每天', '騎車', '去上班'], ['小狗', '在門口', '等', '主人回家'],
  ['早上起床後', '我', '先喝', '一杯', '溫開水'], ['吃完晚飯', '我們', '到巷口', '散步', '半小時'], ['星期天', '兒子', '開車', '載我們', '去海邊'], ['出門前', '要檢查', '門窗', '有沒有', '關好'], ['阿嬤', '每天下午', '在客廳', '看', '歌仔戲'],
  ['天氣變冷了', '出門', '記得', '多穿', '一件', '外套'], ['里長', '通知大家', '明天早上', '在活動中心', '量', '血壓'], ['我', '把藥', '放在', '餐桌上', '才不會', '忘記吃'], ['老師', '教我們', '用手機', '拍照', '和', '傳訊息'], ['吃飽飯後', '我', '喜歡', '泡一壺茶', '和鄰居', '聊天']);
ANALOGY.push(['春天', '播種', '秋天', '收成'], ['鞋子', '腳', '帽子', '頭'], ['飛機', '機場', '火車', '車站'], ['魚', '水裡', '鳥', '天空'], ['杯子', '喝水', '筷子', '夾菜'], ['哥哥', '弟弟', '姊姊', '妹妹'], ['稻米', '米飯', '黃豆', '豆漿'], ['理髮師', '剪頭髮', '廚師', '煮菜'], ['鼻子', '聞', '嘴巴', '吃'], ['冰箱', '冰', '烤箱', '烤'], ['星期一', '星期二', '一月', '二月'], ['樹', '森林', '水滴', '大海']);
RIDD.push(['一個小姑娘，生在水中央，身穿粉紅衫，坐在綠船上', '荷花'], ['屋子方方，有門沒窗，屋外熱烘，屋裡結霜', '冰箱'], ['有頭沒有頸，身上冷冰冰，有翅不能飛，無腳也能行', '魚'], ['臉上亮光光，站在桌子上，你若把它看，它就照你樣', '鏡子'],
  ['一物生得巧，地位比人高，戴上御風寒，脫下有禮貌', '帽子'], ['小小諸葛亮，獨坐中軍帳，擺下八卦陣，專捉飛來將', '蜘蛛'], ['紅口袋，綠口袋，有人怕，有人愛', '辣椒'], ['耳朵長，尾巴短，只吃菜，不吃飯', '兔子'], ['生在山上，賣到山下，一到水裡，就會開花', '茶葉'], ['獨木造高樓，沒瓦沒磚頭，人在水下走，水在人上流', '雨傘']);
STEPS.push(['泡麵', ['燒開水', '打開泡麵的蓋子', '放入調味包', '倒入熱水蓋上蓋子', '等三分鐘後開動']], ['量血壓', ['坐下來休息五分鐘', '把壓脈帶套在手臂上', '按下開始鍵', '等機器量完', '把數字記在本子上']],
  ['提款', ['把提款卡插進提款機', '輸入密碼', '選擇提款金額', '拿取現金', '取回提款卡']], ['洗碗', ['把剩菜倒掉', '用水沖一下碗盤', '用菜瓜布沾洗碗精刷洗', '用清水沖乾淨', '放到架子上晾乾']]);

if (typeof module !== 'undefined') module.exports = { W, RNG };
