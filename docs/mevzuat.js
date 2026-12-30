// Mevzuat başlıkları: metinler resmî sitelerde açılır, burada yalnızca kısa açıklama vardır.
const MEV_T='https://ticaret.gov.tr/',MEV_M='https://www.mevzuat.gov.tr/MevzuatMetin/',MEV_IR=MEV_T+'ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/';
// [ad, açıklama, adres] ; adres '#mod' ise uygulama içi bölüm
const MEVZUAT=[
['İthalat mevzuatı',[
 ['İthalat Rejimi Kararı (3350)','Gümrük vergisi oranlarının ülke gruplarına göre yer aldığı karar ve listeler',MEV_IR+'1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir'],
 ['İlave Gümrük Vergisi Kararı (3351)','İlave gümrük vergisinin kuralları ve oran tabloları',MEV_IR+'2-ithalatta-ilave-gumruk-vergisi-uygulanmasina-iliskin-karar-karar-sayisi-3351-karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir'],
 ['İthalat tebliğleri (2026)','İzne bağlı eşya, kullanılmış eşya ve diğer ithalat tebliğleri',MEV_IR+'4-ithalat-tebligleri-2026-yili'],
 ['Ek mali yükümlülük kararları','Belirli eşya ve ülkelere uygulanan ek mali yükümlülükler',MEV_IR+'5-ek-mali-yukumluluk-kararlari'],
 ['İthalatta Haksız Rekabetin Önlenmesi Hakkında Kanun (3577)','Damping ve sübvansiyona karşı önlemler',MEV_M+'1.5.3577.pdf'],
 ['Ürün Güvenliği ve Teknik Düzenlemeler Kanunu (7223)','CE işareti ve ürün denetimlerinin dayanağı',MEV_M+'1.5.7223.pdf'],
 ['Tüketici ürünleri ithalat denetimi (2026/12)','Denetime tabi tüketici ürünlerinin GTİP listesi',MEV_M+'yonetmelik/9.5.42886.pdf'],
 ['İthalat izin ve denetim listeleri','Uygulamadaki özet listeler','#yasak:itizin']]],
['İhracat mevzuatı',[
 ['İhracat rejimi','İhracat rejimi kararı, yönetmelik ve tebliğler',MEV_T+'ihracat/mevzuat/ihracat-rejimi'],
 ['İhracı Yasak ve Ön İzne Bağlı Mallar (96/31)','Yasak ve ön izinli mal listeleri',MEV_T+'data/5b8708f513b8761450e18e14/936d51a50fd6deff07812703d2658f83.doc'],
 ['İhracı Kayda Bağlı Mallar (2006/7)','Beyannamesi ihracatçı birliğinde kayda alınan mallar',MEV_M+'yonetmelik/9.5.10371.doc'],
 ['Dahilde işleme rejimi','İhraç edilecek ürün için girdilerin vergisiz ithali',MEV_T+'ihracat/mevzuat/dahilde-isleme-rejimi'],
 ['Hariçte işleme rejimi','Eşyanın yurt dışında işlenip geri getirilmesi',MEV_T+'ihracat/mevzuat/haricte-isleme-rejimi'],
 ['Vergi, resim, harç istisnası','İhracat ve döviz kazandırıcı işlemlerde istisna',MEV_T+'ihracat/mevzuat/vergi-resim-harc-istisnasi'],
 ['İhracat yasak ve izin listeleri','Uygulamadaki özet listeler','#yasak:yasak']]],
['Gümrük mevzuatı',[
 ['Gümrük Kanunu (4458)','Gümrük işlemlerinin temel kanunu',MEV_M+'1.5.4458.htm'],
 ['Gümrük Yönetmeliği','Beyan, kıymet, menşe, rejimler ve uygulama esasları',MEV_M+'yonetmelik/7.5.13472.pdf'],
 ['Kanunlar','Bakanlığın gümrük kanunları sayfası',MEV_T+'gumruk-islemleri/mevzuat/kanun'],
 ['Cumhurbaşkanlığı ve Bakanlar Kurulu kararları','Tarife cetveli kararları ve 2009/15481 sayılı Karar dahil',MEV_T+'gumruk-islemleri/mevzuat/cumhurbaskanligi-karari-bkk'],
 ['Yönetmelikler','',MEV_T+'gumruk-islemleri/mevzuat/yonetmelik'],['Tebliğler','',MEV_T+'gumruk-islemleri/mevzuat/tebligler'],['Genelgeler','',MEV_T+'gumruk-islemleri/mevzuat/genelge'],['Tasarruflu yazılar','',MEV_T+'gumruk-islemleri/mevzuat/tasarruflu-yazilar'],['Uluslararası sözleşmeler','',MEV_T+'gumruk-islemleri/mevzuat/uluslararasi-sozlesmeler'],
 ['Bağlayıcı Tarife Bilgisi kararları','Uygulamadaki BTB listesi','#btb']]],
['Gümrük tarife istatistik pozisyonları (GTİP)',[
 ['GTİP arama','Uygulamada kod ve ürün adıyla arama','#ara'],['Değişen ve kalkan kodlar','2024 cetvelinden bu yana kaldırılan kodlar','#eski'],
 ['2026 Türk Gümrük Tarife Cetveli (10781)','Resmî Gazete metni','https://www.resmigazete.gov.tr/eskiler/2025/12/20251230M1-2.pdf'],['Temmuz 2026 değişikliği (11507)','Resmî Gazete metni','https://www.resmigazete.gov.tr/eskiler/2026/07/20260711-8.pdf']]],
['İngilizce tarife pozisyonları (HS / CN)',[
 ['İngilizce tanımlar','4 ve 6 haneli HS kodlarının İngilizce tanımları, uygulama içinde','#ing'],
 ['AB TARIC sorgulama','8 haneli CN ve 10 haneli TARIC kodlarının İngilizce resmî metni ve AB vergileri','https://ec.europa.eu/taxation_customs/dds2/taric/taric_consultation.jsp?Lang=en']]],
['Yatırım mevzuatı',[
 ['Yatırımlarda Devlet Yardımları Hakkında Karar (9903)','30 Mayıs 2025’ten beri geçerli yatırım teşvik sistemi. Önceki 2012/3305 sayılı Karar’ın yerini aldı','https://yatirimadestek.gov.tr/pdf/assets/upload/dosyalar/karar-yatirim_tesvik_uygulamalari.pdf'],
 ['Uygulama tebliği değişikliği (2026/1)','2025/1 sayılı uygulama tebliğinde 9 Nisan 2026 değişikliği','https://www.resmigazete.gov.tr/eskiler/2026/04/20260409-14.htm'],
 ['Yatırıma Destek','Sanayi ve Teknoloji Bakanlığının destek sayfası','https://yatirimadestek.gov.tr/']]],
['Teşvik mevzuatı',[
 ['İhracat destekleri','Mal ihracatına verilen devlet destekleri',MEV_T+'destekler/ihracat-destekleri'],['E-ihracat destekleri','Elektronik ticaretle ihracata destekler',MEV_T+'destekler/e-ihracat-destekleri'],
 ['Yayımlanan belge listeleri (D1, D3, H1)','Dahilde ve hariçte işleme izin belgeleri','https://www.ticaret.gov.tr/destekler/destek-yonetim-sistemi-dys/resmi-gazetede-yayimlanan-belge-listeleri-d1-d3-h1'],
 ['Destekleme ve Fiyat İstikrar Fonu','Fındık ve deri ihracatındaki fon kesintileri, uygulama içinde','#yasak:kayit']]],
['Serbest bölgeler mevzuatı',[
 ['Serbest Bölgeler Kanunu (3218)','Kuruluş, faaliyet ruhsatı ve istisnalar',MEV_M+'1.5.3218.pdf'],
 ['Serbest Bölgeler bilgi notu (Mayıs 2026)','Bakanlığın genel bilgi notu',MEV_T+'data/5b9b61fc13b8761cc09f9b92/Serbest%20B%C3%B6lgeler%20Genel%20Bilgi%20Notu%20MAYIS%202026.pdf'],
 ['Uygulama Yönetmeliği değişikliği (2020)','10 Mart 1993 tarihli yönetmelikte değişiklik','https://www.resmigazete.gov.tr/eskiler/2020/04/20200425-1.htm']]],
['Yabancı sermaye mevzuatı',[
 ['Doğrudan Yabancı Yatırımlar Kanunu (4875)','Yabancı yatırımcının hakları ve bildirim esasları',MEV_M+'1.5.4875.pdf']]],
['KDV mevzuatı (ilgili bölümler)',[
 ['Katma Değer Vergisi Kanunu (3065)','Dış ticaret için: md. 11 ihracat istisnası, md. 16 ithalat istisnası, md. 21 ithalatta matrah',MEV_M+'1.5.3065.pdf'],
 ['Vergi hesaplama','Uygulamada ithalat KDV’si hesabı','#vergi']]],
['Kambiyo mevzuatı (ilgili bölümler)',[
 ['Türk Parasının Kıymetini Koruma Hakkında Kanun (1567)','Kambiyo düzenlemelerinin dayanağı',MEV_M+'1.3.1567.pdf'],
 ['32 sayılı Karar','Döviz, dış ticaret ve sermaye hareketleri esasları','https://mevzuat.gov.tr/MevzuatMetin/20.5.8914391.pdf'],
 ['Merkez Bankası İhracat Genelgesi','İhracat bedelinin yurda getirilmesi: süre fiilî ihraçtan itibaren en çok 180 gün','https://www.tcmb.gov.tr/wps/wcm/connect/e90670f7-fc2e-453c-acd3-88098334b484/%C4%B0hracat+Genelgesi.pdf?MOD=AJPERES']]],
['Özel tüketim vergisi (ÖTV) mevzuatı',[
 ['Özel Tüketim Vergisi Kanunu (4760)','I: akaryakıt ve yağlar; II: motorlu taşıtlar; III: içecek ve tütün; IV: kozmetik, elektronik ve diğer mallar',MEV_M+'1.5.4760.pdf']]]];
const FAYDALI=[
['Eximbank uygulamaları',[
 ['Krediler','Sevk öncesi ihracat kredisi, reeskont, ihracata hazırlık ve yatırım kredileri','https://www.eximbank.gov.tr/tr/urun-ve-hizmetlerimiz/krediler'],
 ['Tüm çözümler ve başvuru evrakı','İhracat kredi sigortası, alıcı kredileri ve formlar','https://eximbank.gov.tr/tr/size-nasil-yardimci-olabiliriz'],['Türk Eximbank','Ana sayfa','https://www.eximbank.gov.tr/']]],
['Merkez Bankası uygulamaları',[
 ['İhracat Genelgesi','İhracat bedelleri uygulaması','https://www.tcmb.gov.tr/wps/wcm/connect/e90670f7-fc2e-453c-acd3-88098334b484/%C4%B0hracat+Genelgesi.pdf?MOD=AJPERES'],['Merkez Bankası','Ana sayfa','https://www.tcmb.gov.tr/']]],
['Faydalı adresler',[
 ['Ticaret Bakanlığı','',MEV_T],['Gümrük Rehberi','Yolcu ve ticari işlemler için sade anlatım','https://gumrukrehberi.gov.tr/'],['Beyanname sorgulama','Uygulamadaki sorgulama sekmesi','#beyan'],['BTB kararları','Uygulamadaki liste','#btb'],
 ['Yürürlükteki serbest ticaret anlaşmaları','',MEV_T+'dis-iliskiler/serbest-ticaret-anlasmalari/yururlukte-bulunan-stalar'],['Mevzuat Bilgi Sistemi','','https://www.mevzuat.gov.tr/'],['Resmî Gazete','','https://www.resmigazete.gov.tr/'],['Türkiye İhracatçılar Meclisi','','https://www.tim.org.tr/'],['Gelir İdaresi Başkanlığı','','https://www.gib.gov.tr/']]]];
if(typeof module!='undefined')module.exports={MEVZUAT,FAYDALI};
