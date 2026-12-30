// Üyelik (Google Firebase Authentication, REST) ve uygulama güncelleme düğmesi.
// Şifre hiçbir yerde saklanmaz; cihazda yalnızca oturum anahtarı, ad ve e-posta durur.
(()=>{const FB={anahtar:'AIzaSyB4gPg0xANKE3a-dgy0z4i8np6iA56SXjo',proje:'gtip-1789d'},SURUM={kod:11,ad:'2.1'},MAGAZA=true,
 DEPO='https://github.com/aliiadiiguzel/gtip-arama',HAM='https://raw.githubusercontent.com/aliiadiiguzel/gtip-arama/main/surum.json',
 PC=!/Android/.test(navigator.userAgent),AF=window.fetch.bind(window);
const oku=k=>{try{return JSON.parse(localStorage.getItem('gtip.'+k))}catch{return null}},yaz=(k,v)=>{try{v==null?localStorage.removeItem('gtip.'+k):localStorage.setItem('gtip.'+k,JSON.stringify(v))}catch{}};
const gun=()=>{const d=new Date;return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
const $=(s,k=document)=>k.querySelector(s),kok=document.documentElement;
const H={EMAIL_EXISTS:'Bu e-posta ile zaten kayıt var. “Giriş yap” bölümünü kullanın.',INVALID_LOGIN_CREDENTIALS:'E-posta veya şifre yanlış.',EMAIL_NOT_FOUND:'E-posta veya şifre yanlış.',INVALID_PASSWORD:'E-posta veya şifre yanlış.',USER_DISABLED:'Bu hesap kapatılmış. Uygulama sahibine başvurun.',TOO_MANY_ATTEMPTS_TRY_LATER:'Çok fazla deneme yapıldı. Biraz sonra yeniden deneyin.',INVALID_EMAIL:'E-posta adresi geçerli görünmüyor.',MISSING_EMAIL:'E-posta adresini yazın.',WEAK_PASSWORD:'Şifre çok kısa. En az 8 karakter yazın.',PASSWORD_DOES_NOT_MEET_REQUIREMENTS:'Şifre yeterince güçlü değil. Büyük, küçük harf ve rakam ekleyin.',OPERATION_NOT_ALLOWED:'Üyelik hizmeti henüz açılmamış (Email/Password kapalı).',PASSWORD_LOGIN_DISABLED:'Üyelik hizmeti henüz açılmamış (Email/Password kapalı).',CONFIGURATION_NOT_FOUND:'Üyelik hizmeti henüz açılmamış (Authentication başlatılmamış).',AG:'İnternete ulaşılamadı. Bağlantınızı denetleyip yeniden deneyin.'};
const mesaj=e=>H[e.kod]||'İşlem tamamlanamadı ('+(e.kod||'bilinmeyen hata')+').';
async function istek(u,o){let r,j;const k=new AbortController,z=setTimeout(()=>k.abort(),20000);
  try{r=await AF(u,{...o,signal:k.signal});j=await r.json().catch(()=>({}))}catch{throw{kod:'AG'}}finally{clearTimeout(z)}
  if(!r.ok)throw{kod:String(j.error?.message||j.error?.status||r.status).split(' ')[0].replace(/:$/,''),http:r.status};return j}
const hesap=(is,g)=>istek(`https://identitytoolkit.googleapis.com/v1/accounts:${is}?key=${FB.anahtar}`,{method:'POST',headers:{'Content-Type':'application/json','X-Firebase-Locale':'tr'},body:JSON.stringify(g)});
const tazele=t=>istek(`https://securetoken.googleapis.com/v1/token?key=${FB.anahtar}`,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',refresh_token:t}).toString()});
// Kullanım kaydı: yalnızca ad, e-posta, kayıt ve son kullanım günü, uygulama türü. Firestore kapalıysa sessizce geçilir.
const belge=id=>`https://firestore.googleapis.com/v1/projects/${FB.proje}/databases/(default)/documents/kullanicilar/${encodeURIComponent(id)}`;
const kaydet=(u,t)=>istek(belge(u.id),{method:'PATCH',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({fields:Object.fromEntries(Object.entries({ad:u.ad,eposta:u.mail,kayit:u.ilk||'',son:gun(),uygulama:(window.GTWEB?(/iPhone|iPad/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)?'iPhone-iPad web ':'Web '):PC?'Windows ':'Android ')+SURUM.ad}).map(([k,v])=>[k,{stringValue:v}]))})});

const st=document.createElement('style');st.textContent=`html.kilit body>*:not(#uye):not(#ayd):not(#ios){display:none!important}
#uye{min-height:100vh;display:grid;align-content:center;justify-items:center;padding:28px 18px;background:#000}#uye>div{width:100%;max-width:400px}
#uye h1{font-size:34px;margin-bottom:22px}#uye h2{font-size:22px;margin:0 0 14px}
#uye label,#hes label{display:block;font-size:15px;margin:0 0 14px}#uye input:not([type=checkbox]),#hes input{display:block;width:100%;height:52px;border:0;border-radius:10px;padding:0 14px;font-size:17px;margin-top:5px}
#uye .tam{width:100%;min-height:52px;font-size:17px}#uye .iki2{display:flex;gap:22px;margin:0 0 20px}#uye .iki2 button{border:0;background:none;padding:0;min-height:46px;font-weight:600;border-bottom:3px solid transparent}#uye .iki2 [aria-selected=true]{border-color:var(--hot)}
.bag{border:0;background:none;text-decoration:underline;text-underline-offset:3px;min-height:44px;padding:0;font-size:15px;color:inherit}
.uym{min-height:24px;margin:10px 0;font-size:15px}.uym.h{color:#ff9c94}
#uye .on{display:flex;gap:10px;align-items:flex-start;font-size:14px}#uye .on input{width:22px;height:22px;flex:none;margin:0;accent-color:var(--hot)}#uye .on .bag{min-height:0;font-size:14px;display:inline}
#hsb{flex:none;width:44px;height:44px;border-radius:50%;border:2px solid var(--hot);background:#000;font:600 18px/1 Outfit,sans-serif;padding:0}
#uye~dialog,dialog{background:#111;color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:20px;width:min(94vw,460px);max-height:86vh;overflow:auto}dialog::backdrop{background:#000b}
dialog h2{font-size:22px;margin:0 0 10px}dialog h3{font-size:17px;margin:18px 0 6px}dialog p{font-size:15px;margin:0 0 10px;overflow-wrap:anywhere}dialog .sat{margin:10px 0}
#ygs{display:block;width:100%;border:0;background:var(--hot);color:#10223a;font-weight:600;min-height:48px;padding:8px 14px}`;document.head.append(st);
const AYD=`<h2>Kişisel veri aydınlatma metni</h2><p><b>Taslak.</b> Veri sorumlusu: ALİADIGÜZEL (GTİP Arama uygulamasının sahibi).<span id="ilt"></span></p>
<h3>Hangi bilgiler?</h3><p>Ad soyad, e-posta adresi, kayıt günü, son kullanım günü, uygulamanın türü ve sürümü. Giriş sırasında Google, güvenlik için IP adresi gibi bağlantı bilgilerini de işler. Şifreniz uygulama sahibine görünmez.</p>
<h3>Neden?</h3><p>Hesap açmak, girişi sağlamak ve uygulamayı kimlerin kullandığını görmek için. Aradığınız GTİP kodları, listeniz, vergi hesaplarınız ve beyanname numaralarınız uygulama sahibine gönderilmez; cihazınızda kalır. Beyanname sorguladığınızda numara yalnızca Ticaret Bakanlığının sayfasına yazılır.</p>
<h3>Nerede?</h3><p>Google Firebase hizmetinde. Sunucular Türkiye dışında olabilir. Bilgiler reklam için kullanılmaz ve satılmaz.</p>
<h3>Ne kadar süre?</h3><p>Hesabınızı silene kadar. Hesabım bölümündeki “Hesabımı sil” düğmesi hesabınızı ve kullanım kaydınızı siler.</p>
<h3>Haklarınız</h3><p>6698 sayılı Kanunun 11. maddesine göre bilgilerinizi öğrenme, düzeltme, silme ve itiraz etme hakkınız vardır.</p><div class="sat"><button class="b" data-kapat>Kapat</button></div>`;
const ayd=document.createElement('dialog');ayd.id='ayd';ayd.innerHTML=AYD;document.body.append(ayd);$('[data-kapat]',ayd).onclick=()=>ayd.close();
const aydAc=()=>{const m=oku('ilt');$('#ilt',ayd).textContent=m?' İletişim: '+m:'';ayd.showModal();ayd.scrollTop=0};

const uye=document.createElement('div');uye.id='uye';document.body.append(uye);let mod='giris',mail='';
function ekran(m,not,hata){mod=m;const K=m=='kayit',S=m=='sifre';
  uye.innerHTML=`<div><h1>GTİP arama<span class="imza">ALİADIGÜZEL</span></h1>${S?'<h2>Şifremi unuttum</h2><p>E-postanızı yazın, yeni şifre belirleme bağlantısı gönderilsin.</p>':`<div class="iki2" role="tablist"><button role="tab" data-e="giris" aria-selected="${!K}">Giriş yap</button><button role="tab" data-e="kayit" aria-selected="${K}">Kayıt ol</button></div>`}
<form novalidate>${K?'<label>Ad soyad<input id="u-ad" autocomplete="name" maxlength="80"></label>':''}<label>E-posta<input id="u-mail" type="email" inputmode="email" autocomplete="username" autocapitalize="off" maxlength="200"></label>
${S?'':`<label>Şifre${K?' (en az 8 karakter)':''}<input id="u-sif" type="password" autocomplete="${K?'new-password':'current-password'}" maxlength="200"></label><button type="button" class="bag" id="u-gos">Şifreyi göster</button>`}
${K?'<p class="ipucu">Ad ve e-postanızı uygulama sahibi görür. <button type="button" class="bag" data-ayd>Aydınlatma metnini okuyun</button></p>':''}
<p class="uym${hata?' h':''}" id="u-msg" role="status"></p><button class="b ana tam" id="u-git">${S?'Bağlantı gönder':K?'Kayıt ol':'Giriş yap'}</button></form>
<button class="bag" data-e="${S?'giris':'sifre'}">${S?'Girişe dön':'Şifremi unuttum'}</button></div>`;
  $('#u-msg').textContent=not||'';$('#u-mail').value=mail;$('#u-mail').oninput=e=>mail=e.target.value;
  uye.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>ekran(b.dataset.e));const a=$('[data-ayd]',uye);if(a)a.onclick=aydAc;
  const g=$('#u-gos');if(g)g.onclick=()=>{const i=$('#u-sif'),x=i.type=='password';i.type=x?'text':'password';g.textContent=x?'Şifreyi gizle':'Şifreyi göster'};
  $('form',uye).onsubmit=gonder}
async function gonder(e){e.preventDefault();const M=(t,h)=>{const m=$('#u-msg');m.textContent=t;m.className='uym'+(h?' h':'')},ml=$('#u-mail').value.trim(),sf=$('#u-sif')?.value||'',ad=($('#u-ad')?.value||'').trim().replace(/\s+/g,' '),d=$('#u-git'),su=mod;
  if(d.disabled)return;if(su=='kayit'&&ad.length<3)return M('Adınızı ve soyadınızı yazın.',1);if(!/^\S+@\S+\.\S+$/.test(ml))return M(H.INVALID_EMAIL,1);if(su=='kayit'&&sf.length<8)return M(H.WEAK_PASSWORD,1);if(su=='giris'&&!sf)return M('Şifrenizi yazın.',1);
  d.disabled=true;M('Bekleyin…');
  try{if(su=='sifre'){try{await hesap('sendOobCode',{requestType:'PASSWORD_RESET',email:ml})}catch(x){if(x.kod!='EMAIL_NOT_FOUND')throw x}
      return ekran('giris','Bu adresle kayıt varsa bağlantı gönderildi. Gelmezse gereksiz (spam) klasörüne bakın.')}
    let j;if(su=='kayit'){j=await hesap('signUp',{email:ml,password:sf,returnSecureToken:true});try{await hesap('update',{idToken:j.idToken,displayName:ad,returnSecureToken:false})}catch{}}
    else j=await hesap('signInWithPassword',{email:ml,password:sf,returnSecureToken:true});
    const u={id:j.localId,mail:j.email||ml,ad:ad||j.displayName||'',ilk:su=='kayit'?gun():'',yenile:j.refreshToken,gun:gun()};
    if(su=='kayit'){let g='';try{await postala(j.idToken)}catch(x){g=mesaj(x)}yaz('uyeb',u);return bekle(g||'',!!g)}
    if(await onayli(u,j.idToken))gir(u,j.idToken);else{yaz('uyeb',u);bekle('Bu e-posta henüz doğrulanmamış.')}}
  catch(x){M(mesaj(x),1)}finally{d.disabled=false}}
// ---- E-posta doğrulama: doğrulanmayan hesap uygulamaya giremez
let sonPosta=0,denetim=false;const postala=async t=>{await hesap('sendOobCode',{requestType:'VERIFY_EMAIL',idToken:t});sonPosta=Date.now()};
async function onayli(u,t){const b=(await hesap('lookup',{idToken:t})).users[0];u.ad=b.displayName||u.ad;if(+b.createdAt)u.ilk=new Date(+b.createdAt).toISOString().slice(0,10);return b.emailVerified===true}
function gir(u,t){u.d=1;u.gun=gun();yaz('uyeb',null);yaz('uye',u);kaydet(u,t).catch(()=>{});ac()}
function bekle(not,hata){const u=oku('uyeb');if(!u)return ekran('giris');mod='dogrula';kok.classList.add('kilit');uye.hidden=false;
  uye.innerHTML=`<div><h1>GTİP arama<span class="imza">ALİADIGÜZEL</span></h1><h2>E-postanızı doğrulayın</h2><p><b id="d-ml" style="overflow-wrap:anywhere"></b></p><p>Bu adrese gönderilen bağlantıya dokunun, sonra buraya dönün. E-posta gelmediyse gereksiz (spam) klasörüne bakın.</p><p class="uym${hata?' h':''}" id="u-msg" role="status"></p><button class="b ana tam" id="d-ok">Doğruladım, devam et</button><div class="sat" style="margin-top:12px;gap:4px 22px"><button class="bag" id="d-ye">Yeniden gönder</button><button class="bag" id="d-ba">Başka hesap kullan</button></div></div>`;
  $('#d-ml').textContent=u.mail;const M=(t,h)=>{const m=$('#u-msg');if(m){m.textContent=t;m.className='uym'+(h?' h':'')}};M(not||'',hata);
  const jeton=async()=>{const j=await tazele(u.yenile);u.yenile=j.refresh_token||u.yenile;yaz('uyeb',u);return j.id_token};
  const bak=async elle=>{if(denetim||mod!='dogrula')return;denetim=true;if(elle)M('Denetleniyor…');try{const t=await jeton();if(await onayli(u,t)){if(oku('uyeb')?.id==u.id)gir(u,t)}else if(elle)M('Henüz doğrulanmamış görünüyor. Bağlantıya dokunup yeniden deneyin.',1)}
    catch(x){if(['USER_DISABLED','USER_NOT_FOUND','TOKEN_EXPIRED','INVALID_REFRESH_TOKEN'].includes(x.kod)){yaz('uyeb',null);ekran('giris',x.kod=='USER_DISABLED'?H.USER_DISABLED:'Yeniden giriş yapın.',1)}else if(elle)M(mesaj(x),1)}finally{denetim=false}};
  bekle.bak=bak;$('#d-ok').onclick=()=>bak(true);$('#d-ba').onclick=()=>{yaz('uyeb',null);mail='';ekran('giris')};
  $('#d-ye').onclick=async()=>{const k=Math.ceil((60000-(Date.now()-sonPosta))/1000);if(k>0)return M(`Az önce gönderildi. ${k} saniye sonra yeniden deneyin.`);M('Gönderiliyor…');try{await postala(await jeton());M('Doğrulama bağlantısı gönderildi.')}catch(x){M(mesaj(x),1)}}}
function kilitle(not,h){kok.classList.add('kilit');uye.hidden=false;hes.open&&hes.close();oku('uyeb')&&!not?bekle():ekran('giris',not,h);scrollTo(0,0)}
function ac(){const u=oku('uye');uye.hidden=true;uye.innerHTML='';kok.classList.remove('kilit');const b=$('#hsb');if(b&&u)b.textContent=(u.ad||u.mail||'?')[0].toLocaleUpperCase('tr');scrollTo(0,0);if(!MAGAZA&&window.Telefon&&Telefon.bildirim)setTimeout(()=>{try{Telefon.bildirim()}catch{}},1200)}
// Bildirime dokununca telefon uygulaması bunu çağırır
window.guncelleAc=()=>{if(MAGAZA)return;if(!kok.classList.contains('kilit')){hes.open||hesAc();denetle(true)}};
// Günde bir kez oturumu tazeler. Kapatılmış veya silinmiş hesap burada düşer; internet yoksa oturum sürer.
let surer=false;async function gunluk(){const u=oku('uye');if(!u){oku('uyeb')&&bekle.bak&&bekle.bak(false);return}if(u.d&&u.gun==gun()||surer)return;surer=true;
  try{const j=await tazele(u.yenile),s=oku('uye');if(!s||s.id!=u.id)return;u.yenile=j.refresh_token||u.yenile;const v=u.d||await onayli(u,j.id_token);if(oku('uye')?.id!=u.id)return;
    if(!v){yaz('uye',null);yaz('uyeb',u);hes.open&&hes.close();ayd.open&&ayd.close();document.querySelectorAll('dialog[open]').forEach(d=>d.close());bekle('Devam etmek için e-postanızı bir kez doğrulayın. “Yeniden gönder”e basın.');scrollTo(0,0);return}
    u.d=1;u.gun=gun();yaz('uye',u);kaydet(u,j.id_token).catch(()=>{})}
  catch(x){if(['USER_DISABLED','USER_NOT_FOUND','TOKEN_EXPIRED','INVALID_REFRESH_TOKEN'].includes(x.kod)){yaz('uye',null);kilitle(x.kod=='USER_DISABLED'?H.USER_DISABLED:'Oturumunuz kapandı. Yeniden giriş yapın.',1)}}finally{surer=false}}

// ---- Hesabım penceresi ve güncelleme
const hes=document.createElement('dialog');hes.id='hes';document.body.append(hes);let yeni=null;
const indir=()=>{location.href=DEPO+'/raw/main/'+(PC?'GTIP-Arama-Windows.zip':'GTIP-Arama.apk')};
function hesAc(){const u=oku('uye')||{};hes.innerHTML=`<h2>Hesabım</h2><p><b id="h-ad"></b><br><span id="h-ml"></span></p><div class="sat"><button class="b" id="h-cik">Çıkış yap</button><button class="b" id="h-sil">Hesabımı sil</button></div>
<form id="h-frm" hidden><p>Hesabınız ve kullanım kaydınız kalıcı olarak silinir. Onaylamak için şifrenizi yazın.</p><label>Şifre<input type="password" id="h-sf" autocomplete="current-password"></label><button class="b">Kalıcı olarak sil</button></form><p class="uym h" id="h-msg" role="status"></p>
<h3>Uygulama sürümü ${SURUM.ad}</h3>${MAGAZA?(window.GTWEB?'<p>Bu sürüm kendiliğinden güncellenir.</p>':'<p>Güncellemeler Play Store üzerinden gelir.</p>'):'<p id="y-dur" role="status"></p><ul class="bel" id="y-not"></ul><div class="sat"><button class="b ana" id="y-btn">Uygulamayı güncelle</button></div>'}
<div class="sat"><button class="bag" data-ayd>Aydınlatma metni</button></div><div class="sat"><button class="b" data-kapat>Kapat</button></div>`;
  $('#h-ad').textContent=u.ad||'';$('#h-ml').textContent=u.mail||'';$('[data-kapat]',hes).onclick=()=>hes.close();$('[data-ayd]',hes).onclick=aydAc;
  $('#h-cik').onclick=()=>{yaz('uye',null);kilitle()};$('#h-sil').onclick=()=>{$('#h-frm').hidden=false;$('#h-sf').focus()};
  $('#h-frm').onsubmit=async e=>{e.preventDefault();const m=$('#h-msg'),d=$('#h-frm button');d.disabled=true;m.textContent='Siliniyor…';
    try{const j=await hesap('signInWithPassword',{email:u.mail,password:$('#h-sf').value,returnSecureToken:true});
      // Kayıt silinemezse hesap da silinmez; 404: kayıt veya veritabanı yok
      try{await istek(belge(j.localId),{method:'DELETE',headers:{Authorization:'Bearer '+j.idToken}})}catch(x){if(x.http!=404&&x.kod!='SERVICE_DISABLED'&&!(x.http==403&&/^Cloud/.test(x.kod)))throw x}
      await hesap('delete',{idToken:j.idToken});yaz('uye',null);kilitle('Hesabınız silindi.')}
    catch(x){m.textContent=mesaj(x);d.disabled=false}};
  if(!MAGAZA){$('#y-btn').onclick=()=>yeni?indir():denetle(true);goster()}hes.showModal()}
function goster(t){const d=$('#y-dur');if(!d)return;d.textContent=t||(yeni?`Yeni sürüm hazır: ${yeni.surum}. `+(PC?'Zip iner; programı kapatıp eski klasörün yerine yeni klasörü koyun. Oturumunuz ve listeniz korunur.':'Dosya inince açın ve “Güncelle” deyin. Oturumunuz ve listeniz korunur.'):'Yeni sürüm internet varken günde bir kez denetlenir.');
  const l=$('#y-not');l.textContent='';for(const n of yeni?.notlar||[]){const i=document.createElement('li');i.textContent=n;l.append(i)}$('#y-btn').textContent=yeni?`${yeni.surum} sürümünü indir`:'Uygulamayı güncelle'}
async function denetle(elle){const s=oku('surum');if(!elle&&s&&s.gun==gun()){kur(s.v);return}if(elle)goster('Denetleniyor…');
  try{const v=await (elle?istek('https://api.github.com/repos/aliiadiiguzel/gtip-arama/contents/surum.json',{cache:'no-store',headers:{Accept:'application/vnd.github.raw+json'}}).catch(()=>istek(HAM,{cache:'no-cache'})):istek(HAM,{cache:'no-cache'}));if(!Number.isInteger(v.kod)||!/^[\d.]{1,12}$/.test(v.surum))throw{kod:'bozuk'};if(typeof v.iletisim=='string')yaz('ilt',v.iletisim.slice(0,120));
    const t={kod:v.kod,surum:v.surum,notlar:(Array.isArray(v.notlar)?v.notlar:[]).slice(0,8).map(x=>String(x).slice(0,200))};yaz('surum',{gun:gun(),v:t});kur(t);if(elle&&!yeni)goster('Uygulamanız güncel.')}
  catch(x){if(elle)goster(x.kod=='AG'?H.AG:'Güncelleme bilgisi alınamadı. Daha sonra yeniden deneyin.')}}
function kur(v){yeni=v&&v.kod>SURUM.kod?v:null;if(yeni)goster();if(yeni&&!$('#ygs')){const b=document.createElement('button');b.id='ygs';b.textContent=`Yeni sürüm hazır: ${yeni.surum}. Uygulamayı güncelle`;b.onclick=hesAc;document.body.prepend(b)}}

if(oku('uye'))uye.hidden=true;else kilitle();
document.addEventListener('DOMContentLoaded',()=>{const b=document.createElement('button');b.id='hsb';b.setAttribute('aria-label','Hesabım ve güncelleme');b.onclick=hesAc;$('.top').append(b);if(oku('uye'))ac();
  const s=document.getElementById('surum');if(s&&!MAGAZA){const p=document.createElement('p');p.innerHTML='<button class="b">Uygulamayı güncelle</button>';p.firstChild.onclick=()=>{hesAc();yeni||denetle(true)};s.before(p)}
  setTimeout(gunluk,1500);if(!MAGAZA)setTimeout(()=>denetle(false),2500);document.addEventListener('visibilitychange',()=>{if(!document.hidden){gunluk();if(!MAGAZA)denetle(false)}})});
})();
