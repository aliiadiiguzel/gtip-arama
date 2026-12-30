// Vergi hesapları: tarayıcıda ve Node'da aynı dosya çalışır. Boş alan null döner, 0 sayılmaz.
const sayiOku=s=>{s=String(s??'').replace(/[\s%₺$€]/g,'');if(!s)return null;
  if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
  return /^\d*\.?\d+$|^\d+\.$/.test(s)?parseFloat(s):NaN};
const yuv=x=>Math.round((x+Number.EPSILON)*100)/100;
function ithalatHesap(g){ // tutarlar döviz, gider ve damga TL, oranlar %
  const z=x=>x??0,k=g.kur,cif=yuv((z(g.mal)+z(g.nav)+z(g.sig))*k),o=x=>z(x)/100;
  const gv=yuv(cif*o(g.gv)),igv=yuv(cif*o(g.igv)),emy=yuv(cif*o(g.emy)),dmp=yuv(cif*o(g.dmp));
  const kkdf=g.vadeli?yuv((g.vade??z(g.mal))*k*.06):0,damga=z(g.damga),gider=z(g.gider);
  const ara=cif+gv+igv+emy+dmp+kkdf+damga+gider,otv=yuv(ara*o(g.otv)),matrah=yuv(ara+otv),kdv=yuv(matrah*o(g.kdv));
  const vergi=yuv(gv+igv+emy+dmp+otv+kkdf+damga+kdv);
  return{cif,gv,igv,emy,dmp,otv,kkdf,damga,gider,matrah,kdv,vergi,toplam:yuv(cif+gider+vergi),kdvsiz:yuv(cif+gider+vergi-kdv)}}
function fonKural(c){
  if(c.startsWith('080221'))return{cent:4,ind:2};if(c.startsWith('080222'))return{cent:8,ind:4};
  if(/^410[123]/.test(c)||/^4104(11|19)/.test(c))return{cent:50};
  if(/^(410510|410621)/.test(c))return{oran:20};return null}
const fonHesap=(c,g)=>{const f=fonKural(c);if(!f)return null;
  return f.oran?yuv((g.fob??0)*g.kur*f.oran/100):yuv((g.kg??0)*(f.cent-(g.ind?f.ind||0:0))/100*g.kur)};
if(typeof module!='undefined')module.exports={sayiOku,ithalatHesap,fonKural,fonHesap};
