// Üyelik (Google Firebase Authentication, REST) ve uygulama güncelleme düğmesi.
// Şifre hiçbir yerde saklanmaz; cihazda yalnızca oturum anahtarı, ad ve e-posta durur.
(()=>{const FB={anahtar:'AIzaSyB4gPg0xANKE3a-dgy0z4i8np6iA56SXjo',proje:'gtip-1789d'},SURUM={kod:17,ad:'2.7'},MAGAZA=true,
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
const kaydet=(u,t)=>istek(belge(u.id),{method:'PATCH',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({fields:Object.fromEntries(Object.entries({ad:u.ad,eposta:u.mail,kayit:u.ilk||'',son:gun(),uygulama:(window.GTWEB?(/iPhone|iPad/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)?'iPhone-iPad web ':'Web '):PC?'Windows ':'Android ')+SURUM.ad+(u.onay?' | Metin '+u.onay.replace(' ',' kabul '):'')}).map(([k,v])=>[k,{stringValue:v}]))})});

const st=document.createElement('style');st.textContent=`html.kilit body>*:not(#uye):not(#ayd):not(#ios):not(#ygs){display:none!important}
#uye{min-height:100vh;display:grid;align-content:center;justify-items:center;padding:28px 18px;background:#000}#uye>div{width:100%;max-width:400px}
#uye h1{font-size:34px;margin-bottom:22px}#uye h2{font-size:22px;margin:0 0 14px}
#uye label,#hes label{display:block;font-size:15px;margin:0 0 14px}#uye input:not([type=checkbox]),#hes input{display:block;width:100%;height:52px;border:0;border-radius:10px;padding:0 14px;font-size:17px;margin-top:5px}
#uye .tam{width:100%;min-height:52px;font-size:17px}#uye .iki2{display:flex;gap:22px;margin:0 0 20px}#uye .iki2 button{border:0;background:none;padding:0;min-height:46px;font-weight:600;border-bottom:3px solid transparent}#uye .iki2 [aria-selected=true]{border-color:var(--hot)}
.bag{border:0;background:none;text-decoration:underline;text-underline-offset:3px;min-height:44px;padding:0;font-size:15px;color:inherit}
.uym{min-height:24px;margin:10px 0;font-size:15px}.uym.h{color:#ff9c94}
.bey{border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin:18px 0 0;font-size:14px;line-height:1.5}.bey p{margin:4px 0 0;font-size:14px}
#uye .on{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.45;margin:0 0 12px}#uye .on input{width:22px;height:22px;flex:none;margin:0;accent-color:var(--hot)}#uye .on .bag{min-height:0;font-size:15px;display:inline}
#hsb{flex:none;width:44px;height:44px;border-radius:50%;border:2px solid var(--hot);background:#000;font:600 18px/1 Outfit,sans-serif;padding:0}
#uye~dialog,dialog{background:#111;color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:20px;width:min(94vw,460px);max-height:86vh;overflow:auto}dialog::backdrop{background:#000b}
dialog h2{font-size:22px;margin:0 0 10px}dialog h3{font-size:17px;margin:18px 0 6px}dialog p{font-size:15px;margin:0 0 10px;overflow-wrap:anywhere}dialog .sat{margin:10px 0}
#ygs{display:block;width:100%;border:0;background:var(--hot);color:#10223a;font-weight:600;min-height:48px;padding:8px 14px}`;document.head.append(st);
// ---- Yasal metinler. Kimlik ve aktarım bilgileri apk/yasal.json dosyasından gelir; eksik olanlar köşeli parantezle görünür.
const YS={"ad": "Ali Adıgüzel", "adres": "-", "eposta": "aliiadiiguzel@gmail.com", "konum": "-", "dayanak": "-", "tarih": "31.12.2026"},yy=(k,e)=>YS[k]?String(YS[k]).replace(/[&<>]/g,c=>'&#'+c.charCodeAt(0)+';'):`<b>[${e}]</b>`,METIN='1',KP='<div class="sat"><button type="button" class="b" data-kapat>Kapat</button></div>';
const BEYAN_=`MevzuatSor’da yer alan GTİP, vergi, kur, yasak, izin, belge, mevzuat ve sorgu sonuçları dahil <b>hiçbir bilginin doğru, eksiksiz veya güncel olduğu tarafımızca garanti edilmez.</b> Bilgiler resmî nitelik taşımaz. İşlem yapmadan önce resmî kaynaktan veya yetkili gümrük müşavirinden doğrulamak kullanıcının sorumluluğundadır.`;
const AYD=`<h2>Kişisel veri aydınlatma metni</h2><p>Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 10. maddesi uyarınca hazırlanmıştır.</p>
<h3>1. Veri sorumlusu</h3><p>MevzuatSor uygulamasının sahibi ${yy('ad','AD SOYAD')}.${YS.adres=='-'?'':'<br>Adres: '+yy('adres','AÇIK ADRES')}<br>E-posta: ${yy('eposta','İLETİŞİM E-POSTASI')}</p>
<h3>2. Veriler, amaçlar ve hukuki sebepler</h3><p><b>Ad soyad, e-posta:</b> hesap açmak, girişi sağlamak, şifre yenileme ve doğrulama e-postası göndermek. Sözleşmenin kurulması ve ifası (m. 5/2-c).</p><p><b>Şifre:</b> girişi doğrulamak. Google saklar, uygulama sahibi göremez. Sözleşmenin ifası (m. 5/2-c).</p><p><b>Kayıt tarihi, son kullanım günü, uygulama türü ve sürümü:</b> uygulamayı kimlerin kullandığını görmek, güncelleme ve desteği planlamak. Meşru menfaat (m. 5/2-f).</p><p><b>Onayladığınız metin sürümü ve tarihi:</b> bilgilendirmeyi ve kabulü ispatlamak. Bir hakkın tesisi, kullanılması veya korunması (m. 5/2-e).</p><p><b>IP adresi, cihaz ve tarayıcı bilgisi:</b> kötüye kullanımı önlemek. Meşru menfaat (m. 5/2-f).</p><p><b>Başvurularınızda yazdıklarınız:</b> talebinizi yanıtlamak. Hukuki yükümlülük (m. 5/2-ç).</p><p>Özel nitelikli kişisel veri istenmez.</p><p>Aradığınız ürün ve GTİP kodları, listeniz, vergi hesaplarınız, beyanname numaralarınız ve notlarınız uygulama sahibine gönderilmez, cihazınızda tutulur. Beyanname sorguladığınızda numara ve güvenlik kodu Ticaret Bakanlığının sayfasına iletilir.</p>
<h3>3. Toplama yöntemi</h3><p>Veriler, kayıt ve giriş ekranına yazdığınız bilgilerden ve uygulamayı kullanmanız sırasında elektronik ortamda toplanır.</p>
<h3>4. Aktarım</h3><p>Veriler satılmaz ve reklam için kullanılmaz. Üyelik kayıtları, hizmet sağlayıcı Google’ın Firebase hizmetinde tutulur: giriş bilgileri ABD’de, kullanım kayıtları ${YS.konum=='-'?'Google’ın yurt dışındaki veri merkezlerinde':yy('konum','VERİ KONUMU')+' konumunda'}.${YS.dayanak=='-'?'':' Yurt dışına aktarımın dayanağı: '+yy('dayanak','KANUN M. 9 DAYANAĞI')+'.'} Kanunen zorunlu olduğunda yetkili kamu kurumlarına da aktarılabilir.</p><p>Uygulama güncelleme, kur, mevzuat ve sorgu için GitHub, Merkez Bankası, Ticaret Bakanlığı ve benzeri sitelere cihazınızdan bağlanır; bu siteler IP adresinizi görebilir.</p>
<h3>5. Saklama süresi</h3><p>Hesap ve kullanım bilgileri hesabınızı silene kadar saklanır; 24 ay hiç kullanılmayan hesap silinir. Google, IP kayıtlarını birkaç hafta tutar; silinen giriş bilgilerini yedeklerinden en geç 180 günde siler. Başvuru yazışmaları sonuçlandıktan sonra 2 yıl saklanır. Hesabınızı <b>Hesabım &gt; Hesabımı sil</b> ile silebilirsiniz.</p>
<h3>6. Haklarınız</h3><p>Kanun’un 11. maddesine göre verilerinizin işlenip işlenmediğini, amacını ve aktarıldığı kişileri öğrenme; düzeltilmesini, silinmesini ve bunların aktarılan kişilere bildirilmesini isteme; yalnızca otomatik analizle aleyhinize çıkan sonuca itiraz etme ve kanuna aykırı işleme nedeniyle uğradığınız zararın giderilmesini isteme hakkınız vardır.</p><p>Başvurunuzu kayıtlı e-posta adresinizden yukarıdaki e-postaya gönderebilirsiniz${YS.adres=='-'?'':' veya yazılı olarak adrese iletebilirsiniz'}. En geç 30 gün içinde yanıtlanır. Yanıttan memnun kalmazsanız Kişisel Verileri Koruma Kuruluna şikâyette bulunabilirsiniz.</p>
<p>Metin ${METIN}, yürürlük tarihi: ${yy('tarih','TARİH')}</p>${KP}`;
const KOS=`<h2>Kullanım koşulları</h2><p>Bu koşullar MevzuatSor uygulamasının sahibi ${yy('ad','AD SOYAD')} ile kullanıcı arasındadır.</p>
<h3>Sorumluluk beyanı</h3><p>${BEYAN_}</p>
<h3>1. Hizmet</h3><p>MevzuatSor; tarife kodları, vergi hesaplama, yasak ve izinler, mevzuat ve beyanname sorgulama konularında bilgi sunan ücretsiz bir uygulamadır. Hiçbir kamu kurumuna ait değildir, Ticaret Bakanlığı ile bağlantısı yoktur.</p>
<h3>2. Bilgi amaçlıdır</h3><p>İçerik hukuki, mali veya gümrük müşavirliği hizmeti değildir. Eksik, hatalı veya güncelliğini yitirmiş olabilir. Beyanname vermeden, ödeme yapmadan veya ticari karar almadan önce doğrulamanız gerekir.</p>
<h3>3. Beyanname sorgulama</h3><p>Sonuçlar Bakanlığın sayfasından alınır, resmî işlemde kullanılamaz. Yalnızca sorgulamaya yetkili olduğunuz beyannameleri sorgulayabilirsiniz.</p>
<h3>4. Hesap</h3><p>Kendinize ait, doğru bir e-posta kullanmanız ve şifrenizi korumanız gerekir. 18 yaşından küçükler üye olamaz.</p>
<h3>5. Yasak kullanım</h3><p>Uygulamaya zarar vermek, güvenlik önlemlerini aşmak, otomatik toplu sorgu yapmak ve başkasının hesabını kullanmak yasaktır. Bu hâllerde hesap kapatılabilir.</p>
<h3>6. Kesinti</h3><p>Kesintisiz veya hatasız çalışma taahhüt edilmez. Bağlanılan sitelerdeki değişiklikler bazı bölümleri durdurabilir.</p>
<h3>7. Sorumluluk</h3><p>Uygulama sahibi, uygulamadaki bilgiye dayanılarak yapılan işlemlerden doğan zararlardan, yürürlükteki hukukun izin verdiği ölçüde sorumlu değildir. Kast ve ağır kusur hâlleri ile tüketicinin kanundan doğan hakları saklıdır.</p>
<h3>8. Haklar</h3><p>Uygulamanın tasarımı ve yazılımı uygulama sahibine aittir. Resmî metinler ve üçüncü kişilere ait veriler kendi sahiplerinin koşullarına tabidir.</p>
<h3>9. Sona erme ve değişiklik</h3><p>Hesabınızı dilediğiniz an silebilirsiniz. Koşullardaki önemli değişiklikler uygulamada duyurulur ve yeniden onayınız istenir.</p>
<h3>10. Uyuşmazlık</h3><p>Türk hukuku uygulanır. Tüketiciler, kanuni sınırlar içinde yerleşim yerlerindeki tüketici hakem heyetine veya tüketici mahkemesine başvurabilir.</p>
<p>Metin ${METIN}, yürürlük tarihi: ${yy('tarih','TARİH')}</p>${KP}`;
const ayd=document.createElement('dialog');ayd.id='ayd';document.body.append(ayd);const metinAc=h=>{ayd.innerHTML=h;$('[data-kapat]',ayd).onclick=()=>ayd.close();ayd.showModal();ayd.scrollTop=0};
const metinBag=k=>k.querySelectorAll('[data-ayd],[data-kos]').forEach(b=>b.onclick=e=>{e.preventDefault();metinAc(b.dataset.kos!=null?KOS:AYD)});
// Kutular boş gelir; aydınlatma yalnızca "okudum", koşullar ve beyan "kabul ediyorum" ile alınır.
const ONAY=`<label class="on"><input type="checkbox" id="o-ayd"><span><button type="button" class="bag" data-ayd>Aydınlatma metnini</button> okudum ve anladım.</span></label><label class="on"><input type="checkbox" id="o-kos"><span><button type="button" class="bag" data-kos>Kullanım koşullarını</button> ve en alttaki sorumluluk beyanını okudum, kabul ediyorum.</span></label>`,
 BEY=`<div class="bey"><b>Sorumluluk beyanı</b><p>${BEYAN_}</p></div>`,onayEksik=()=>!$('#o-ayd').checked?'Devam etmek için aydınlatma metnini okuyup ilk kutuyu işaretleyin.':!$('#o-kos').checked?'Devam etmek için kullanım koşullarını ve sorumluluk beyanını kabul edin.':'',onayli_=u=>u&&u.onay&&u.onay.split(' ')[0]==METIN;

const uye=document.createElement('div');uye.id='uye';document.body.append(uye);let mod='giris',mail='';
function ekran(m,not,hata){mod=m;const K=m=='kayit',S=m=='sifre';
  uye.innerHTML=`<div><h1>MevzuatSor<span class="imza">ALİADIGÜZEL</span></h1>${S?'<h2>Şifremi unuttum</h2><p>E-postanızı yazın, yeni şifre belirleme bağlantısı gönderilsin.</p>':`<div class="iki2" role="tablist"><button role="tab" data-e="giris" aria-selected="${!K}">Giriş yap</button><button role="tab" data-e="kayit" aria-selected="${K}">Kayıt ol</button></div>`}
<form novalidate>${K?'<label>Ad soyad<input id="u-ad" autocomplete="name" maxlength="80"></label>':''}<label>E-posta<input id="u-mail" type="email" inputmode="email" autocomplete="username" autocapitalize="off" maxlength="200"></label>
${S?'':`<label>Şifre${K?' (en az 8 karakter)':''}<input id="u-sif" type="password" autocomplete="${K?'new-password':'current-password'}" maxlength="200"></label><button type="button" class="bag" id="u-gos">Şifreyi göster</button>`}
${K?ONAY+'<p class="ipucu">Ad ve e-postanızı uygulama sahibi görür. Bilgiler Google’ın yurt dışındaki sunucularında saklanır.</p>':''}
<p class="uym${hata?' h':''}" id="u-msg" role="status"></p><button class="b ana tam" id="u-git">${S?'Bağlantı gönder':K?'Kayıt ol':'Giriş yap'}</button></form>
<button class="bag" data-e="${S?'giris':'sifre'}">${S?'Girişe dön':'Şifremi unuttum'}</button>${K?BEY:''}</div>`;
  $('#u-msg').textContent=not||'';$('#u-mail').value=mail;$('#u-mail').oninput=e=>mail=e.target.value;
  uye.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>ekran(b.dataset.e));metinBag(uye);
  const g=$('#u-gos');if(g)g.onclick=()=>{const i=$('#u-sif'),x=i.type=='password';i.type=x?'text':'password';g.textContent=x?'Şifreyi gizle':'Şifreyi göster'};
  $('form',uye).onsubmit=gonder}
async function gonder(e){e.preventDefault();const M=(t,h)=>{const m=$('#u-msg');m.textContent=t;m.className='uym'+(h?' h':'')},ml=$('#u-mail').value.trim(),sf=$('#u-sif')?.value||'',ad=($('#u-ad')?.value||'').trim().replace(/\s+/g,' '),d=$('#u-git'),su=mod;
  if(d.disabled)return;if(su=='kayit'&&ad.length<3)return M('Adınızı ve soyadınızı yazın.',1);if(!/^\S+@\S+\.\S+$/.test(ml))return M(H.INVALID_EMAIL,1);if(su=='kayit'&&sf.length<8)return M(H.WEAK_PASSWORD,1);if(su=='kayit'&&onayEksik())return M(onayEksik(),1);if(su=='giris'&&!sf)return M('Şifrenizi yazın.',1);
  d.disabled=true;M('Bekleyin…');
  try{if(su=='sifre'){try{await hesap('sendOobCode',{requestType:'PASSWORD_RESET',email:ml})}catch(x){if(x.kod!='EMAIL_NOT_FOUND')throw x}
      return ekran('giris','Bu adresle kayıt varsa bağlantı gönderildi. Gelmezse gereksiz (spam) klasörüne bakın.')}
    let j;if(su=='kayit'){j=await hesap('signUp',{email:ml,password:sf,returnSecureToken:true});try{await hesap('update',{idToken:j.idToken,displayName:ad,returnSecureToken:false})}catch{}}
    else j=await hesap('signInWithPassword',{email:ml,password:sf,returnSecureToken:true});
    const u={id:j.localId,mail:j.email||ml,ad:ad||j.displayName||'',ilk:su=='kayit'?gun():'',yenile:j.refreshToken,gun:gun(),onay:su=='kayit'?METIN+' '+gun():(oku('onay_'+j.localId)||'')};
    if(su=='kayit'){yaz('onay_'+u.id,u.onay);let g='';try{await postala(j.idToken)}catch(x){g=mesaj(x)}yaz('uyeb',u);return bekle(g||'',!!g)}
    if(await onayli(u,j.idToken))gir(u,j.idToken);else{yaz('uyeb',u);bekle('Bu e-posta henüz doğrulanmamış.')}}
  catch(x){M(mesaj(x),1)}finally{d.disabled=false}}
// ---- E-posta doğrulama: doğrulanmayan hesap uygulamaya giremez
let sonPosta=0,denetim=false;const postala=async t=>{await hesap('sendOobCode',{requestType:'VERIFY_EMAIL',idToken:t});sonPosta=Date.now()};
const serbest=async()=>{try{return(await istek(HAM,{cache:'no-cache'})).dogrulama===false}catch{return false}};
async function onayli(u,t){const b=(await hesap('lookup',{idToken:t})).users[0];u.ad=b.displayName||u.ad;if(+b.createdAt)u.ilk=new Date(+b.createdAt).toISOString().slice(0,10);return b.emailVerified===true||await serbest()}
function gir(u,t){u.d=1;u.gun=gun();yaz('uyeb',null);yaz('uye',u);if(!onayli_(u))return onayIste();kaydet(u,t).catch(()=>{});ac()}
// Bu metin sürümünü onaylamamış üyeler (eski üyeler dahil) bir kez onaylar
function onayIste(){const u=oku('uye');mod='onay';kok.classList.add('kilit');uye.hidden=false;uye.innerHTML=`<div><h1>MevzuatSor<span class="imza">ALİADIGÜZEL</span></h1><h2>Devam etmeden önce</h2><form novalidate>${ONAY}<p class="uym" id="u-msg" role="status"></p><button class="b ana tam">Onayla ve devam et</button></form><button class="bag" id="o-cik">Çıkış yap</button>${BEY}</div>`;metinBag(uye);
  $('#o-cik').onclick=()=>{yaz('uye',null);kilitle()};$('form',uye).onsubmit=e=>{e.preventDefault();const x=onayEksik(),m=$('#u-msg');if(x){m.textContent=x;m.className='uym h';return}u.onay=METIN+' '+gun();yaz('onay_'+u.id,u.onay);yaz('uye',u);ac();
    if(u.yenile)tazele(u.yenile).then(j=>{const s=oku('uye');if(s&&s.id==u.id){s.yenile=j.refresh_token||s.yenile;yaz('uye',s);return kaydet(s,j.id_token)}}).catch(()=>{const s=oku('uye');if(s){s.gun='';yaz('uye',s)}})}}
function bekle(not,hata){const u=oku('uyeb');if(!u)return ekran('giris');mod='dogrula';kok.classList.add('kilit');uye.hidden=false;
  uye.innerHTML=`<div><h1>MevzuatSor<span class="imza">ALİADIGÜZEL</span></h1><h2>E-postanızı doğrulayın</h2><p><b id="d-ml" style="overflow-wrap:anywhere"></b></p><p>Bu adrese gönderilen bağlantıya dokunun, sonra buraya dönün. E-posta gelmediyse gereksiz (spam) klasörüne bakın.</p><p class="uym${hata?' h':''}" id="u-msg" role="status"></p><button class="b ana tam" id="d-ok">Doğruladım, devam et</button><div class="sat" style="margin-top:12px;gap:4px 22px"><button class="bag" id="d-ye">Yeniden gönder</button><button class="bag" id="d-ba">Başka hesap kullan</button></div></div>`;
  $('#d-ml').textContent=u.mail;const M=(t,h)=>{const m=$('#u-msg');if(m){m.textContent=t;m.className='uym'+(h?' h':'')}};M(not||'',hata);
  const jeton=async()=>{const j=await tazele(u.yenile);u.yenile=j.refresh_token||u.yenile;yaz('uyeb',u);return j.id_token};
  const bak=async elle=>{if(denetim||mod!='dogrula')return;denetim=true;if(elle)M('Denetleniyor…');try{const t=await jeton();if(await onayli(u,t)){if(oku('uyeb')?.id==u.id)gir(u,t)}else if(elle)M('Henüz doğrulanmamış görünüyor. Bağlantıya dokunup yeniden deneyin.',1)}
    catch(x){if(['USER_DISABLED','USER_NOT_FOUND','TOKEN_EXPIRED','INVALID_REFRESH_TOKEN'].includes(x.kod)){yaz('uyeb',null);ekran('giris',x.kod=='USER_DISABLED'?H.USER_DISABLED:'Yeniden giriş yapın.',1)}else if(elle)M(mesaj(x),1)}finally{denetim=false}};
  bekle.bak=bak;$('#d-ok').onclick=()=>bak(true);$('#d-ba').onclick=()=>{yaz('uyeb',null);mail='';ekran('giris')};
  $('#d-ye').onclick=async()=>{const k=Math.ceil((60000-(Date.now()-sonPosta))/1000);if(k>0)return M(`Az önce gönderildi. ${k} saniye sonra yeniden deneyin.`);M('Gönderiliyor…');try{await postala(await jeton());M('Doğrulama bağlantısı gönderildi.')}catch(x){M(mesaj(x),1)}}}
function kilitle(not,h){kok.classList.add('kilit');uye.hidden=false;hes.open&&hes.close();oku('uyeb')&&!not?bekle():ekran('giris',not,h);scrollTo(0,0)}
function ac(){const u=oku('uye');mod='';uye.hidden=true;uye.innerHTML='';kok.classList.remove('kilit');const b=$('#hsb');if(b&&u)b.textContent=(u.ad||u.mail||'?')[0].toLocaleUpperCase('tr');scrollTo(0,0);if(!MAGAZA&&window.Telefon&&Telefon.bildirim)setTimeout(()=>{try{Telefon.bildirim()}catch{}},1200)}
// Bildirime dokununca telefon uygulaması bunu çağırır
window.guncelleAc=()=>{if(MAGAZA)return;if(!kok.classList.contains('kilit')){hes.open||hesAc();denetle(true)}};
// Günde bir kez oturumu tazeler. Kapatılmış veya silinmiş hesap burada düşer; internet yoksa oturum sürer.
let surer=false;async function gunluk(){const u=oku('uye');if(!u){oku('uyeb')&&bekle.bak&&bekle.bak(false);return}if(u.d&&u.gun==gun()||surer||mod=='onay')return;surer=true;
  try{const j=await tazele(u.yenile),s=oku('uye');if(!s||s.id!=u.id)return;u.yenile=j.refresh_token||u.yenile;const v=u.d||await onayli(u,j.id_token);if(oku('uye')?.id!=u.id)return;
    if(!v){yaz('uye',null);yaz('uyeb',u);hes.open&&hes.close();ayd.open&&ayd.close();document.querySelectorAll('dialog[open]').forEach(d=>d.close());bekle('Devam etmek için e-postanızı bir kez doğrulayın. “Yeniden gönder”e basın.');scrollTo(0,0);return}
    u.d=1;u.gun=gun();yaz('uye',u);kaydet(u,j.id_token).catch(()=>{})}
  catch(x){if(['USER_DISABLED','USER_NOT_FOUND','TOKEN_EXPIRED','INVALID_REFRESH_TOKEN'].includes(x.kod)){yaz('uye',null);kilitle(x.kod=='USER_DISABLED'?H.USER_DISABLED:'Oturumunuz kapandı. Yeniden giriş yapın.',1)}}finally{surer=false}}

// ---- Hesabım penceresi ve güncelleme
const hes=document.createElement('dialog');hes.id='hes';document.body.append(hes);let yeni=null;
const indir=()=>{location.href=DEPO+'/raw/main/'+(PC?'MevzuatSor-Windows.zip':'MevzuatSor.apk')};
function hesAc(){const u=oku('uye')||{};hes.innerHTML=`<h2>Hesabım</h2><p><b id="h-ad"></b><br><span id="h-ml"></span></p><div class="sat"><button class="b" id="h-cik">Çıkış yap</button><button class="b" id="h-sil">Hesabımı sil</button></div>
<form id="h-frm" hidden><p>Hesabınız ve kullanım kaydınız kalıcı olarak silinir. Onaylamak için şifrenizi yazın.</p><label>Şifre<input type="password" id="h-sf" autocomplete="current-password"></label><button class="b">Kalıcı olarak sil</button></form><p class="uym h" id="h-msg" role="status"></p>
<h3>Uygulama sürümü ${SURUM.ad}</h3>${MAGAZA?(window.GTWEB?'<p>Bu sürüm kendiliğinden güncellenir.</p>':'<p>Güncellemeler Play Store üzerinden gelir.</p>'):'<p id="y-dur" role="status"></p><ul class="bel" id="y-not"></ul><div class="sat"><button class="b ana" id="y-btn">Uygulamayı güncelle</button></div>'}
<div class="sat"><button class="bag" data-ayd>Aydınlatma metni</button> <button class="bag" data-kos style="margin-inline-start:18px">Kullanım koşulları</button></div><div class="sat"><button class="b" data-kapat>Kapat</button></div>`;
  $('#h-ad').textContent=u.ad||'';$('#h-ml').textContent=u.mail||'';$('[data-kapat]',hes).onclick=()=>hes.close();metinBag(hes);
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
function kur(v){yeni=v&&v.kod>SURUM.kod?v:null;if(yeni)goster();if(yeni&&!$('#ygs')){const b=document.createElement('button');b.id='ygs';b.textContent=`Yeni sürüm hazır: ${yeni.surum}. Uygulamayı güncelle`;b.onclick=()=>kok.classList.contains('kilit')?indir():hesAc();document.body.prepend(b)}}

if(oku('uye')){if(onayli_(oku('uye')))uye.hidden=true;else onayIste()}else kilitle();
document.addEventListener('DOMContentLoaded',()=>{const b=document.createElement('button');b.id='hsb';b.setAttribute('aria-label','Hesabım ve güncelleme');b.onclick=hesAc;$('.top').append(b);if(onayli_(oku('uye')))ac();
  const s=document.getElementById('surum');if(s&&!MAGAZA){const p=document.createElement('p');p.innerHTML='<button class="b">Uygulamayı güncelle</button>';p.firstChild.onclick=()=>{hesAc();yeni||denetle(true)};s.before(p)}
  setTimeout(gunluk,1500);if(!MAGAZA)setTimeout(()=>denetle(false),2500);document.addEventListener('visibilitychange',()=>{if(!document.hidden){gunluk();if(!MAGAZA)denetle(false)}})});
})();
