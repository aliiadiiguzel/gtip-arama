// Ülke grupları: Ticaret Bakanlığı "Yürürlükte Bulunan STA'lar" listesine göre
const UGRUP={
  ab:{ad:'Avrupa Birliği (Gümrük Birliği)',l:'Almanya,Avusturya,Belçika,Bulgaristan,Çekya,Danimarka,Estonya,Finlandiya,Fransa,Güney Kıbrıs Rum Yönetimi,Hırvatistan,Hollanda,İrlanda,İspanya,İsveç,İtalya,Letonya,Litvanya,Lüksemburg,Macaristan,Malta,Polonya,Portekiz,Romanya,Slovakya,Slovenya,Yunanistan'},
  sta:{ad:'Serbest ticaret anlaşması var',l:'Arnavutluk,Birleşik Arap Emirlikleri,Birleşik Krallık,Bosna-Hersek,Faroe Adaları,Fas,Filistin,Güney Kore,Gürcistan,İsviçre,İzlanda,Karadağ,Katar,Kosova,Kuzey Makedonya,Lihtenştayn,Malezya,Mısır,Moldova,Morityus,Norveç,Sırbistan,Singapur,Şili,Tunus,Ukrayna,Venezuela'},
  dur:{ad:'Ticaret durdurulmuş',l:'İsrail'},
  dig:{ad:'Diğer ülkeler',l:'ABD,Arjantin,Avustralya,Azerbaycan,Bangladeş,Belarus,Brezilya,Cezayir,Çin,Endonezya,Filipinler,Güney Afrika,Hindistan,Hong Kong,Irak,İran,Japonya,Kamboçya,Kanada,Kazakistan,Kolombiya,Kuveyt,Libya,Meksika,Nijerya,Özbekistan,Pakistan,Peru,Rusya,Sri Lanka,Suudi Arabistan,Suriye,Tayland,Tayvan,Türkmenistan,Ürdün,Vietnam,Yeni Zelanda,Listede olmayan başka ülke'}};
const UL=new Map(Object.entries(UGRUP).flatMap(([k,v])=>v.l.split(',').map(u=>[u,k])));
// Menşe ve belge bilgisi; oran vermez
function ulkeBilgi(c,u){const g=UL.get(u),f=+c.slice(0,2),t=f<=24,kc=[26,27,72,73].includes(f);
  if(!g)return null;
  if(g=='dur')return{g,it:'Türkiye, İsrail ile ithalat, ihracat ve transit ticareti 2 Mayıs 2024’ten beri tamamen durdurmuş durumda.',ih:'Türkiye, İsrail ile ithalat, ihracat ve transit ticareti 2 Mayıs 2024’ten beri tamamen durdurmuş durumda.'};
  if(g=='ab')return t?{g,it:'Tarım ürünlerinde Gümrük Birliği geçerli değildir. İndirim için EUR.1 veya EUR-MED; işlenmiş tarım ürünlerinde A.TR ve tarım payı kontrol edilir.',ih:'EUR.1 veya EUR-MED; işlenmiş tarım ürünlerinde A.TR gerekebilir.'}
    :kc?{g,it:'Sanayi ürünlerinde A.TR; kömür ve çelik ürünlerinde EUR.1 veya EUR-MED gerekir.',ih:'Sanayi ürünlerinde A.TR; kömür ve çelik ürünlerinde EUR.1 veya EUR-MED gerekir.'}
    :{g,it:'A.TR ile gelen sanayi ürünü Gümrük Birliği’nden yararlanır. Eşya AB veya Türk menşeli değilse A.TR olsa bile ilave gümrük vergisi doğabilir; gerçek menşei kontrol edin.',ih:'A.TR dolaşım belgesi ile AB’de Gümrük Birliği’nden yararlanır.'};
  if(g=='sta')return{g,it:'İndirimli oran için anlaşmada öngörülen menşe ispat belgesi gerekir (EUR.1, EUR-MED veya menşe beyanı). Anlaşma kapsamı ve oranı ürüne göre değişir.',ih:'Alıcı ülkede indirim için anlaşmadaki menşe ispat belgesi gerekir (EUR.1, EUR-MED veya menşe beyanı).'};
  return{g,it:'Genellikle “Diğer Ülkeler” sütunundaki oran uygulanır. Bazı gelişmekte olan ülkelerde Genelleştirilmiş Tercihler Sistemi indirimi olabilir. İlave vergi ve damping bu grupta sık görülür.',ih:'Genel olarak indirim yoktur. Alıcı isterse menşe şahadetnamesi düzenlenir.'}}
if(typeof module!='undefined')module.exports={UL,UGRUP,ulkeBilgi};
