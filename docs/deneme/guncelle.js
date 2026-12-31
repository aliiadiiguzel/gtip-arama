// Otomatik cetvel güncellemesi. Kaynak: github.com/adincer/gtip-data (resmî değildir).
// Yeni cetvel denetimden geçmezse kullanılmaz, eldeki korunur.
const GK={kok:'https://raw.githubusercontent.com/adincer/gtip-data/main/',taban:'5f8282ff789bba1a2f1ef45cea5acd86765a6bad4760457dde3c87e3b26afe69'};
const gFetch=window.fetch.bind(window);
const gdb=f=>new Promise((ok,no)=>{const a=indexedDB.open('gtip',1);a.onupgradeneeded=()=>a.result.createObjectStore('v');a.onerror=()=>no(a.error);a.onsuccess=()=>{const t=a.result.transaction('v','readwrite'),q=f(t.objectStore('v'));t.oncomplete=()=>{a.result.close();ok(q&&q.result)};t.onerror=t.onabort=()=>no(t.error)}});
const gOku=k=>gdb(s=>s.get(k)).catch(()=>null);
function csvOku(t){const R=[];let r=[],h='',q=false;for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c=='"'){if(t[i+1]=='"'){h+='"';i++}else q=false}else h+=c}
  else if(c=='"')q=true;else if(c==','){r.push(h);h=''}else if(c=='\n'){r.push(h);R.push(r);r=[];h=''}else if(c!='\r')h+=c}
  if(h||r.length){r.push(h);R.push(r)}return R}
function surumler(t){const L=[];let s=null;for(const l of t.split(/\r?\n/)){const m=/^\[+editions\.(\d{4})(\.amendments)?\]+\s*$/.exec(l);
    if(m){s={yil:m[1],ek:!!m[2]};L.push(s);continue}const v=/^(decision|valid_from|gazette_date)\s*=\s*"?([\d-]+)"?/.exec(l);if(v&&s)s[v[1]]=v[2]}
  return L}
function cevir(csv,karar){const[b,...R]=csvOku(csv),k=n=>{const i=b.indexOf(n);if(i<0)throw Error('sütun yok: '+n);return i},K=['id','code','depth','parent_id','unit','description','decision'].map(k),ix=new Map(R.map((r,i)=>[r[K[0]],i]));
  return R.map(r=>[r[K[1]],+r[K[2]],r[K[3]]?ix.get(r[K[3]])??-2:-1,r[K[4]],r[K[5]],r[K[6]]==karar?0:r[K[6]]=='11507'?1:r[K[6]]])}
function denetle(Y,E0){const hata=m=>{throw Error(m)};if(Y.length<2e4||Y.length>6e4)hata('satır sayısı');const g=new Set;
  Y.forEach((r,i)=>{if(!/^(\d\d|\d{4}|\d{6}|\d{8}|\d{10}|\d{12})?$/.test(r[0])||!Number.isInteger(r[1])||r[2]>=i||r[2]<-1||(r[1]>=0)!=(r[2]>=0)||!r[4])hata('bozuk satır '+i);if(r[0]&&r[0].length==12){if(g.has(r[0]))hata('çift kod');g.add(r[0])}});
  const e=E0.filter(r=>r[0].length==12),o=e.filter(r=>g.has(r[0])).length;if(g.size<14000||o<e.length*.8)hata('kodlar uyuşmuyor');
  return{yeni:g.size-o,kalkan:e.filter(r=>!g.has(r[0]))}}
// Yeni BTB kararları: Ticaret Bakanlığının herkese açık BTB listesi (yalnızca telefon uygulamasında)
const btbBirles=(y,e)=>{const n=new Set(y.map(x=>x[1]));return[...y,...e.filter(x=>!n.has(x[1]))].sort((a,b)=>a[2]<b[2]?1:a[2]>b[2]?-1:0)};
if(window.Telefon&&Telefon.btb){const bek={},GRID='ctl00_ContentPlaceHolder1_GridView1',uyu=ms=>new Promise(r=>setTimeout(r,ms));let no=0,cal=false;
 window.btbGeldi=(id,t)=>{const f=bek[id];delete bek[id];f&&f(t)};
 const iste=v=>new Promise((ok,hata)=>{const id=String(++no);bek[id]=t=>t?ok(new DOMParser().parseFromString(t,'text/html')):hata(Error('sayfaya ulaşılamadı'));setTimeout(()=>{if(bek[id]){delete bek[id];hata(Error('yanıt gelmedi'))}},45000);Telefon.btb(id,v?new URLSearchParams(v).toString():'')});
 const gizli=d=>Object.fromEntries([...d.querySelectorAll('input[type=hidden][name]')].map(e=>[e.name,e.value])),
  gonder=(d,hedef,arg)=>iste({...gizli(d),__EVENTTARGET:hedef,__EVENTARGUMENT:arg||''}),
  satirlar=d=>{const g=d.getElementById(GRID)||d.querySelector('table[id*=Grid i]');return g?[...g.querySelectorAll('tr')].map(r=>{const h=[...r.children].filter(x=>x.tagName=='TD').map(x=>x.textContent.replace(/\s+/g,' ').trim()),m=/__doPostBack\('([^']+)'/.exec(r.querySelector('a[href]')?.getAttribute('href')||''),t=/^(\d\d)[./](\d\d)[./](\d{4})/.exec(h[3]||''),c=(h[1]||'').replace(/\D/g,'');
    return/^[A-Z]{2}\d{8,}$/.test(h[0]||'')&&t&&c.length>=4&&c.length<=12?{k:[c,h[0],`${t[3]}-${t[2]}-${t[1]}`,h[2].replace(/\s*\.\.\.$/,'…'),1],m:m&&m[1]}:null}).filter(Boolean):[]};
 const durum=t=>{window.btbDurum=t;const e=document.getElementById('b-dur');if(e)e.textContent=t};
 window.btbDenetle=async elle=>{if(cal)return;const b=(d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-'))(new Date);if(!elle&&await gOku('btbgun')==b)return;cal=true;durum('Bakanlık sayfası denetleniyor…');
  try{const taban=await(await gFetch('btb.json')).json(),kayit=await gOku('btb')||[],var_=new Set([...taban,...kayit].map(x=>x[1])),yeni=[],eksik=new Set([...taban,...kayit].filter(x=>x[3].endsWith('…')).map(x=>x[1]));
   let d=await iste(),s=1,ay=0;for(;;){const L=satirlar(d);if(!L.length&&s==1)throw Error('sayfanın yapısı değişmiş olabilir');let t=0;
     for(const x of L){const y=!var_.has(x.k[1]);if(!y&&!eksik.has(x.k[1]))continue;if(y)t++;let tam=!x.k[3].endsWith('…');
       if(!tam&&x.m&&ay<40){ay++;try{await uyu(300);const a=(await gonder(d,x.m)).getElementById('ctl00_ContentPlaceHolder1_lblEstanim')?.textContent.replace(/\s+/g,' ').trim();if(a){x.k[3]=a;tam=true}}catch{}}
       if(y||tam){yeni.push(x.k);var_.add(x.k[1]);eksik.delete(x.k[1])}durum(`Denetleniyor… ${yeni.length} karar alındı`)}
     if(!t&&s>1||!L.length||s>=10)break;s++;await uyu(400);d=await gonder(d,GRID.replaceAll('_','$'),'Page$'+s)}
   if(yeni.length){const n=new Set(yeni.map(x=>x[1])),h=[...yeni,...kayit.filter(x=>!n.has(x[1])).map(x=>x.slice(0,4))];await gdb(q=>q.put(h,'btb'));window.btbYenile&&window.btbYenile(btbBirles(h,taban))}
   await gdb(q=>q.put(b,'btbgun'));durum(`Son denetim: ${tr(b)}. ${yeni.length?yeni.length+' karar alındı veya tamamlandı.':'Yeni karar yok.'}`)}
  catch(e){durum('Yeni kararlar alınamadı: '+e.message+'. Eldeki kararlar gösteriliyor.')}finally{cal=false}};
 setTimeout(()=>window.btbDenetle(false),9000)}
const tr=d=>d.split('-').reverse().join('.');
window.fetch=async(f,o)=>{ // açılışta indirilen cetvel varsa onu ver
  if(f=='tarife.json'){const v=await gOku('cetvel');if(v&&v.taban==GK.taban)return new Response(JSON.stringify(v.satir));}
  if(f=='btb.json'){const r=await gFetch(f,o),v=await gOku('btb');if(!v||!v.length)return r;return new Response(JSON.stringify(btbBirles(v,await r.json())))}
  if(f=='eski.json'){const v=await gOku('cetvel'),r=await gFetch(f,o);if(v&&v.taban==GK.taban&&v.eski.length){const a=await r.json(),y=new Set(v.satir.map(r=>r[0]));return new Response(JSON.stringify([...a.filter(x=>!y.has(x[0])),...v.eski]))}return r}
  return gFetch(f,o)};
{let calisiyor=false;const el=document.createElement('div');el.innerHTML='<p id="g-dur" role="status"></p><p><button class="b" id="g-btn">Güncellemeyi denetle</button> <button class="b ana" id="g-yen" hidden>Yeni cetveli aç</button></p>';
document.getElementById('surum').after(el);const D=t=>document.getElementById('g-dur').textContent=t;
const bugun=()=>{const d=new Date;return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
async function goster(){const v=await gOku('cetvel'),s=await gOku('son');if(v&&v.taban==GK.taban)document.getElementById('surum').innerHTML='<b>Cetvel sürümü:</b> ';
  if(v&&v.taban==GK.taban)document.getElementById('surum').append(`${v.yil} cetveli${v.karar?' (son karar: '+v.karar+')':''}. ${tr(v.gun)} tarihinde otomatik indirildi. Yasak, izin ve vergi bilgileri bu güncellemeye dahil değildir.`);
  D((s?`Son denetim: ${tr(s.gun)}. ${s.ne||''}`:'Yeni cetvel internet varken günde bir kez otomatik denetlenir.')+' Kaynak resmî değildir.')}
window.guncelle=async function(elle){if(calisiyor)return;calisiyor=true;try{const son=await gOku('son');if(!elle&&son&&son.gun==bugun())return;if(elle)D('Denetleniyor…');
  const al=async u=>{const r=await gFetch(GK.kok+u,{cache:'no-cache'});if(!r.ok)throw Error(u+' '+r.status);return r.text()};
  const S=surumler(await al('sources.toml')),B=S.filter(x=>!x.ek&&x.valid_from),v=B.filter(x=>x.valid_from<=bugun()).sort((a,b)=>b.valid_from<a.valid_from?-1:1)[0];if(!v)throw Error('sürüm listesi okunamadı');
  const ger=B.find(x=>x.valid_from>bugun()),not=ger?` ${ger.yil} cetveli yayımlandı, ${tr(ger.valid_from)} tarihinde kendiliğinden devreye girecek.`:'';
  const csv=await al(`data/${v.yil}/gtip.csv`),oz=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(csv)))].map(x=>x.toString(16).padStart(2,'0')).join('');
  const k=await gOku('cetvel'),simdi=k&&k.taban==GK.taban?k.oz:GK.taban;
  if(oz==simdi){await gdb(s=>s.put({gun:bugun(),ne:'Cetvel güncel.'+not},'son'));await goster();return}
  const E0=await(await window.fetch('tarife.json')).json(),Y=cevir(csv,v.decision),d=denetle(Y,E0),ad=new Map(E0.map((r,i)=>[r[0],i])),g=bugun(),yol=r=>{const a=[r[4]];for(let j=r[2];j>=0&&E0[j][1]>=0;j=E0[j][2])a.unshift(E0[j][4]);return a.join(' > ')};
  const once=k&&k.taban==GK.taban?k.eski:[],yk=new Set(Y.map(r=>r[0])),eski=[...once.filter(x=>!yk.has(x[0])),...d.kalkan.map(r=>[r[0],tr(g),yol(r)])],ek=S.filter(x=>x.ek&&x.yil==v.yil&&x.valid_from<=g).sort((a,b)=>a.valid_from<b.valid_from?-1:1).pop();
  await gdb(s=>{s.put({taban:GK.taban,oz,yil:v.yil,karar:(ek||v).decision,gun:g,satir:Y,eski},'cetvel');return s.put({gun:g,ne:`Yeni cetvel indirildi: ${d.yeni} yeni kod, ${d.kalkan.length} kalkan kod.`+not},'son')});
  document.getElementById('g-yen').hidden=false;const n=document.createElement('button');n.className='b ana';n.style.cssText='display:block;width:100%;border-radius:0';n.textContent=`Tarife güncellendi: ${d.yeni} yeni, ${d.kalkan.length} kalkan kod. Açmak için dokunun`;n.onclick=()=>location.reload();document.body.prepend(n)
 }catch(e){if(elle){calisiyor=false;D('Denetlenemedi: '+(navigator.onLine?e.message:'internet yok')+'. Eldeki cetvel kullanılmaya devam ediyor.');return}}
 finally{calisiyor=false}
 await goster()};
document.getElementById('g-btn').onclick=()=>window.guncelle(true);document.getElementById('g-yen').onclick=()=>location.reload();
goster();setTimeout(()=>window.guncelle(false),4000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.guncelle(false)})}
