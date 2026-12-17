// 全題型測試：100 種 × 3 難度 × 多組亂數
const fs=require('fs'),vm=require('vm');
const src=['core','g1','g2','g3','g4'].map(f=>fs.readFileSync(__dirname+'/src/'+f+'.js','utf8')).join('\n')+'\n;globalThis.W=W;globalThis.RNG=RNG;';
vm.runInThisContext(src);
const N=+process.argv[2]||8;let bad=0,slow=[];
const cnt={};W.types.forEach(t=>cnt[t.cat]=(cnt[t.cat]||0)+1);
console.log('題型數',W.types.length,JSON.stringify(cnt));
const names=new Set(W.types.map(t=>t.name));if(names.size!==W.types.length)console.log('名稱重複!');
for(const t of W.types)for(let L=1;L<=3;L++)for(let s=1;s<=N;s++){const t0=Date.now();try{const o=t.gen(RNG(s*977+t.id*31+L),L);const h=(o.tip||'')+o.body+(o.after||'')+(o.ans||'');
 if(!o.body||/undefined|NaN|\[object/.test(h)){bad++;console.log('BAD',t.id,t.name,L,s,(h.match(/.{30}(undefined|NaN|\[object).{30}/)||[''])[0]);}}
 catch(e){bad++;console.log('ERR',t.id,t.name,L,s,e.message);}
 const d=Date.now()-t0;if(d>300)slow.push([t.name,L,d]);}
console.log('bad',bad,'slow',JSON.stringify(slow.slice(0,10)));
