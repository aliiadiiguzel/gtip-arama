// GTİP arama çekirdeği: tarayıcıda ve Node'da aynı dosya çalışır.
const MAP={'ı':'i','ş':'s','ğ':'g','ü':'u','ö':'o','ç':'c','â':'a','î':'i','û':'u'};
// Uzunluğu korur: böylece eşleşme yeri özgün metinde de aynıdır.
const fold=s=>s.replace(/[İI]/g,'i').toLowerCase().replace(/[ışğüöçâîû]/g,c=>MAP[c]).replace(/[^a-z0-9%]/g,' ').replace(/makine/g,'makina');
const EXC=/\((?:[^()]|\([^()]*\))*hariç(?:[^()]|\([^()]*\))*\)/g;
// Günlük ad -> cetveldeki karşılığı
const ES=`bilgisayar=@8471
laptop=@847130
notebook=@847130
dizustu=@847130
tablet=@847130
cep telefonu=@851713|@851714
akilli saat=@85176200|@9102
tshirt=tisort
t shirt=tisort
buzdolabi=buzdolap
derin dondurucu=@841830|@841840
elektrikli supurge=@8508
robot supurge=@8508
kahve makinesi=@851671
cay makinesi=@851671
tost makinesi=@851672
airfryer=@851660
fritoz=@851660
su isiticisi=@851610
sac duzlestirici=@851632
mikser=@850940
blender=@850940
vantilator=@8414
klima=@8415
oto lastigi=@401110
araba lastigi=@401110
kamyon lastigi=@401120
araba=@8703
otomobil=@8703
elektrikli araba=@870380
kamyon=@8704
powerbank=@850760
lityum pil=@850760|@850650
drone=@8806
elektrikli scooter=@871160
scooter=@871120|@871160
elektrikli bisiklet=@871160
trafo=@8504
inverter=@850440
gunes paneli=@854143
solar panel=@854143
sarj aleti=@850440
sarj cihazi=@850440
adaptor=@850440
guc kaynagi=@850440
modem=@851762
router=@851762
switch=@851762
ic camasiri=@6107|@6108|@6207|@6208
sutyen=@621210
kot pantolon=@62034231|@62046231|@62034233|@62046233
koltuk=@940161|@940171
spor ayakkabi=@640411|@640219|@640319
ayakkabi=@6402|@6403|@6404|@6405
kot=denim
tencere=@7323|@7615|@7418
tava=@7323|@7615|@7418
aluminyum folyo=@7607
matkap=@846721|@820750
sac kurutma makinesi=@851631
televizyon=@852872
projektor=@852862|@852869
mouse=@84716070
flash bellek=@852351
usb bellek=@852351
hafiza karti=@852351
ssd=@852351|@847170
hard disk=@847170
harddisk=@847170
islemci=@854231
cip=@8542
entegre devre=@8542
devre karti=@8534
kredi karti=@852352
conta=@401693|@8484
karton kutu=@481910
koli=@481910
poset=@392321|@392329
naylon poset=@392321
plastik sise=@392330
pet sise=@392330
cam sise=@7010
fayans=@6907
karo=@6907
laminat parke=@4411
mdf=@441112|@441113|@441114
sunta=@4410
kontrplak=@4412
insaat demiri=@7213|@7214
somun=@731816
civata=@731815
vida=@731812|@731814|@731815
salca=@200290
aycicek yagi=@1512
zeytinyagi=@1509
tavuk eti=@0207
dana eti=@0201|@0202
kuru uzum=@080620
kuru kayisi=@081310
kuru incir=@080420
bebek arabasi=@871500
puset=@871500
cocuk oto koltugu=@940180|@940171|@940179
oyun konsolu=@950450
playstation=@950450
kombi=@8403
fren balatasi=@870830|@681381
silecek=@851240
elektrik kablosu=@8544
kablo=@8544
sut tozu=@0402
laptop cantasi=@420212|@420292
kulaklik=@851830
bluetooth=kablosuz
hoparlor=@851821|@851822|@851829
guvenlik kamerasi=@852589
kamera=@8525
kol saati=@9101|@9102
canta=@4202
el cantasi=@420221|@420222|@420229
sirt cantasi=@420292
cuzdan=@420231|@420232|@420239
telefon kilifi=@420232|@420239|@392690
kolonya=@3303
yuz kremi=@330499
el kremi=@330499
ruj=@330410
oje=@330430
dis macunu=@330610
dis fircasi=@960321
islak mendil=@340130|@330790|@560311|@560312
bebek bezi=@9619
pecete=@481830
tuvalet kagidi=@481810
siringa=@901831
gida takviyesi=@210690
takviye edici gida=@210690
enerji icecegi=@220299
gazoz=@220210
kola=@220210
esofman=@6112|@6211
mont=@6101|@6102|@6201|@6202
battaniye=@6301
nevresim=@6302
havlu=@6302
kanepe=@940141|@940149|@940161|@940171
koltuk takimi=@940161|@940171
sandalye=@940161|@940169|@940171|@940179|@940180|@940131|@940139
ofis koltugu=@940131|@940139
masa=@9403
dolap=@9403
gardirop=@9403
yatak=@940421|@940429
yazici=@844331|@844332
toner=@370790|@844399
kartus=@844399|@321511|@321519
jenerator=@8502|@8501
kaynak makinesi=@8515
cnc=sayisal kontrollu|@8457
vana=@8481
musluk=@8481
led ampul=@853952
ampul=@8539
avize=@940511|@940519
elektronik sigara=@854340|@240412
eldiven=@4015|@6116|@4203|@6216|@392620`.split('\n').map(l=>{const[a,b]=l.split('=');return[fold(a).trim(),b.split('|').map(x=>x[0]=='@'?x:fold(x).trim())]}).sort((a,b)=>b[0].length-a[0].length);

const fmt=c=>c.length<=4?(c.length==4?c.slice(0,2)+'.'+c.slice(2):c):c.slice(0,4)+(c.slice(4).match(/../g)||[]).map(x=>'.'+x).join('')+(c.length%2?c.slice(-1):'');

function engine(rows){
  const n=rows.length,byCode=new Map,kids=rows.map(()=>[]),main=[],exc=[],head=new Int32Array(n).fill(-1),chap=new Int32Array(n),leaves=[];
  rows.forEach((r,i)=>{
    if(r[0])byCode.set(r[0],i);if(r[2]>=0)kids[r[2]].push(i);
    chap[i]=r[1]<0?i:chap[r[2]];
    head[i]=r[1]<=0?(r[1]<0?-1:i):head[r[2]];
    let ex='';main.push(' '+fold(r[4].replace(EXC,m=>{ex+=' '+m;return ' '.repeat(m.length)}))+' ');exc.push(ex?fold(ex)+' ':'');
    if(r[0].length==12)leaves.push(i)});
  const heads=rows.map((r,i)=>i).filter(i=>rows[i][1]==0);
  let en=null,btb=null,cache=new Map;
  const hit=(t,a)=>{let p=-1,b=0,k=0;const s=' '+a;while((p=t.indexOf(s,p+1))>=0&&k++<4){const m=/^[a-z0-9]*/.exec(t.slice(p+s.length,p+s.length+14))[0];const v=(!m?1:/^s[iu]z/.test(m)?.2:/^l[ae]r[ia]?$/.test(m)?.97:/^(i|u|si|su|dan|den|tan|ten)$/.test(m)?.9:a.length<4||(a.length<5&&m.length>3)?.35:.72)*(1-.3*p/t.length);if(v>b)b=v}return b};
  // Çok sözcüklü karşılık: tüm sözcükler aynı satırda geçmeli
  const hitAll=(t,a)=>{const w=a.split(' ');let v=1;for(const x of w){const h=hit(t,x);if(!h)return 0;v=Math.min(v,h)}return v};
  function own(alts){
    const key=alts.join('|');if(cache.has(key))return cache.get(key);
    const S=new Float32Array(n);
    for(let i=0;i<n;i++){let v=0;
      for(const[a,w]of alts){if(a[0]=='@'){if(rows[i][0].startsWith(a.slice(1)))v=Math.max(v,w*1.3);continue}v=Math.max(v,hitAll(main[i],a)*w);if(!v&&exc[i]&&hitAll(exc[i],a))v=.04}
      if(en&&v<.6){const c=rows[i][0],e=c.length>=6?en.get(c.slice(0,6)):c.length==4?en.get(c):0;if(e)for(const[a]of alts)if(a[0]!='@')v=Math.max(v,hitAll(e,a)*.6)}
      const p=rows[i][2];
      if(rows[i][1]<0)v*=.35;else if(p>=0)v=Math.max(v,S[p]*.93);
      S[i]=v}
    if(cache.size>60)cache.clear();cache.set(key,S);return S}
  const any=S=>{for(let i=0;i<n;i++)if(S[i]>.05)return true;return false};
  function terms(q){
    let f=' '+fold(q).replace(/\s+/g,' ').trim()+' ',T=[];
    for(const[k,v]of ES){const s=' '+k;const p=f.indexOf(s);if(p<0)continue;const m=/^[a-z]*/.exec(f.slice(p+s.length))[0];if(m.length>4||(m&&!/^(l[ae]r[iı]?|[iu]|s[iu]|n[iu])$/.test(m)))continue;
      T.push([p,[[k,1],...v.filter(x=>x!=k).map(x=>[x,.96])]]);f=f.slice(0,p)+' '.repeat(s.length+m.length)+f.slice(p+s.length+m.length)}
    f.replace(/[a-z0-9%]+/g,(w,p)=>{if(w.length>1&&!/^(ve|ile|icin|bir|the|of|and|for|with|veya)$/.test(w))T.push([p,/^.{4,}l[iu]k?$/.test(w)?[[w,1],[w.replace(/l[iu]k?$/,''),.9]]:[[w,1]]])});
    return T.sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
  function text(q,ch){
    const T=terms(q),r=search(T,ch);
    // Hiç sonuç yoksa asıl adı (son sözcük) tek başına ara
    if(!r.groups.length&&T.length>1){const l=T[T.length-1],r2=search([l],ch);if(r2.groups.length){r2.notes.push([q.trim(),l[0][0]]);return r2}}
    return r}
  function search(T,ch){
    const notes=[],used=[];
    if(!T.length)return{groups:[],notes,used,total:0};
    const SS=T.map(al=>{let S=own(al);
      if(!any(S)){let w=al[0][0],z=w;while(z.length>4&&w.length-z.length<5){z=z.slice(0,-1);const A=[[z,1]],S2=own(A);if(any(S2)){const inBtb=btb&&btb.some(b=>hitAll(b.f,w));if(!inBtb){notes.push([w,z]);al=A}S=S2;break}}}
      used.push(al);return S});
    const G=new Map,get=h=>{let g=G.get(h);if(!g)G.set(h,g={h,score:0,items:[],btb:[]});return g};
    let total=0;
    for(const i of leaves){let s=0,ok=1;for(const S of SS){if(S[i]<=.03){ok=0;break}s+=S[i]}
      if(!ok||(ch&&rows[chap[i]][0]!=ch))continue;total++;const g=get(head[i]);g.items.push([i,s]);if(s>g.score)g.score=s}
    if(btb)for(const b of btb){if(b.i<0||(ch&&b.c.slice(0,2)!=ch))continue;if(used.every(al=>al.some(([a])=>a[0]=='@'?b.c.startsWith(a.slice(1)):hitAll(b.f,a))))get(b.h).btb.push(b)}
    for(const g of G.values()){const k=T.length;
      if(g.items.length){let m=1;for(const S of SS)m=Math.min(m,S[g.h]);g.score+=.1*k*(m>0)+.02*Math.min(g.items.length,10)}else g.score=.3*k;
      g.score+=k*Math.min(.3,.07*g.btb.length)
      const bi=new Map;for(const b of g.btb)if(rows[b.i][0].length==12)bi.set(b.i,(bi.get(b.i)||0)+1);
      if(!g.items.length)for(const i of bi.keys())g.items.push([i,.5]);
      g.items=g.items.map(([i,s])=>[i,s+.12*Math.min(4,bi.get(i)||0)]).sort((a,b)=>b[1]-a[1]||a[0]-b[0])}
    return{groups:[...G.values()].filter(g=>g.items.length).sort((a,b)=>b.score-a.score||a.h-b.h),notes,used:used.flat().map(a=>a[0]),total}}
  function codes(q){
    const t=q.trim().split(/[\s,;]+/).filter(Boolean);
    if(!t.length||!t.every(x=>/^[\d.\-]+$/.test(x)))return null;
    const d=t.map(x=>x.replace(/\D/g,'')).filter(Boolean);
    if(d.length>1&&d.join('').length<=12&&d.slice(1).every(x=>x.length==2))return[d.join('')];
    return d}
  const under=p=>leaves.filter(i=>rows[i][0].startsWith(p));
  return{rows,byCode,kids,head,chap,leaves,heads,text,codes,under,
    setEn(a){en=new Map(a.map(([c,t])=>[c,' '+fold(t)+' ']));cache.clear();this.en=new Map(a)},
    setBtb(a){btb=a.map(([c,no,d,t])=>{let i=byCode.get(c)??-1,h=i<0?-1:head[i];return{c,no,d,t,i,h,f:' '+fold(t)+' ',cur:byCode.has(c)}});this.btb=btb}}}
if(typeof module!='undefined')module.exports={engine,fold,fmt,ES};
