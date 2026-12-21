const media={"army":"assets/army.webp","bamboo":"assets/bamboo.webp","bell":"assets/bell.webp","city":"assets/city.webp","coin":"assets/coin.webp","cover":"assets/cover.webp","ding":"assets/ding.webp","ending":"assets/ending.webp","fuhao":"assets/fuhao.webp","ping":"assets/ping.webp","qin":"assets/qin.webp","river":"assets/river.webp","sages":"assets/sages.webp","silk":"assets/silk.webp","silkroad":"assets/silkroad.webp","tower":"assets/tower.webp","wall":"assets/wall.webp"};
const museum="https://www.clevelandart.org/art/", asia="https://asia-archive.si.edu/learn/for-educators/teaching-china-with-the-smithsonian/explore-by-dynasty/";
const refs={
 timeline:["Princeton University Art Museum","Çin tarihinin dönemleri","https://static.artmuseum.princeton.edu/asian-art/china/timeline"],
 col:["Columbia University","Çin kronolojisi","https://afe.easia.columbia.edu/timelines/china_timeline.htm"],
 farm:["Zhao Zhijun","Çin’de tarımın kökenleri ve arkeobotanik bulgular","https://www.journals.uchicago.edu/doi/10.1086/659308"],
 neo:["Current Anthropology","Çin’de tarımın başlangıcı","https://www.journals.uchicago.edu/doi/10.1086/659965"],
 met:["The Metropolitan Museum of Art","Çin’de Neolitik Çağ","https://www.metmuseum.org/essays/neolithic-period-in-china"],
 shell:["Academia Sinica","Ping 0533, R044500. Yazıt, çeviri özeti ve eser fotoğrafı","https://museum.sinica.edu.tw/en/collection/32/item/504/"],
 oracle:["Smithsonian National Museum of Asian Art","Shang sarayında kehanet ve yazı","https://asia.si.edu/education/educator-resources/teaching-china-with-the-smithsonian/explore-by-object/inscribed-tortoise-shell-oracle-bone/"],
 fu:["Washington Üniversitesi","Fu Hao’nun mezarı ve buluntu dökümü","https://depts.washington.edu/chinaciv/archae/2fuhmain.htm"],
 zhou:["Smithsonian National Museum of Asian Art","Zhou Hanedanı ve yönetme hakkı",asia+"zhou-dynasty/"],
 ding:["Cleveland Museum of Art","Bronz ding, 2003.2. Eser kaydı ve fotoğraf, CC0",museum+"2003.2"],
 bell:["Cleveland Museum of Art","Bo Zhong, 1962.44. Eser kaydı ve fotoğraf, CC0",museum+"1962.44"],
 chime:["Middle Tennessee State University","Çin Müzik ve Kültür Merkezi, bronz çanlar","https://chinesemusic.mtsu.edu/instrument-gallery/"],
 kong:["Stanford Encyclopedia of Philosophy","Konfüçyüs ve yönetimde erdem","https://plato.stanford.edu/entries/confucius/"],
 law:["San José State University","Han Fei’nin ödül ve ceza üzerine metinleri","https://www.sjsu.edu/people/cynthia.rostankowski/courses/HUM1AF12/s2/Chinese-Political-Philosophy-Reading.pdf#page=55"],
 qin:["Smithsonian National Museum of Asian Art","Qin Hanedanı ve merkezî yönetim",asia+"qin-dynasty/"],
 empire:["The Metropolitan Museum of Art","İmparatorluklar Çağı sergisi, Qin ve Han","https://www.metmuseum.org/exhibitions/listings/2017/age-of-empires/exhibition-galleries"],
 money:["Transnational Asia, Rice University","Banliang sikkesinin biçimi ve üzerindeki yazı","https://transnationalasia.rice.edu/index.php/ta/article/download/103/159/997#page=5"],
 coin:["Gary Lee Todd","Qin Ban Liang, S-83. Ön ve arka yüz fotoğrafı, CC0","https://commons.wikimedia.org/wiki/File:026_S-83_Qin_Ban_Liang,_221-208_BC,_30mm.jpg"],
 wall:["UNESCO Dünya Mirası Merkezi","Çin Seddi’nin yapım evreleri","https://whc.unesco.org/en/list/438/"],
 pit:["UNESCO Dünya Mirası Merkezi","İlk Qin İmparatoru’nun anıt mezarı","https://whc.unesco.org/en/list/441/"],
 photo:["xiquinhosilva","51714-Terracota-Army, 2012. Fotoğrafı ekrana göre kadrajladık.","https://commons.wikimedia.org/wiki/File:51714-Terracota-Army.jpg"],
 cc:["Creative Commons","Kazı alanı fotoğrafının lisansı, CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],
 han:["Smithsonian National Museum of Asian Art","Han Hanedanı ve mezar gelenekleri",asia+"han-dynasty/"],
 silk:["Smithsonian National Museum of Asian Art","Antik Çin’de ipek üretimi, s. 31","https://asia-archive.si.edu/wp-content/uploads/2020/05/Art-and-Archaeology-of-Ancient-China.pdf#page=31"],
 road:["UNESCO","İpek Yolları ve Zhang Qian’ın elçilik görevleri","https://www.unesco.org/en/silk-roads/about-silk-roads"],
 book:["Martin Kern, Cambridge University Press","Shiji’nin yazarları ve bölümleri, The Cambridge History of Chinese Literature","https://mkern.scholar.princeton.edu/sites/g/files/toruqf2716/files/mkern/files/kern_cambridge_history_of_chinese_literature.pdf#page=108"],
 tower:["Cleveland Museum of Art","Gözetleme kulesi, 1989.71. Eser kaydı ve fotoğraf, CC0",museum+"1989.71"]
};
const story=[
{
 id:"cover", title:"Antik Çin", label:"Başlangıç", intro:"Nehir köylerinden Han İmparatorluğu’na", sec:8,
 alt:"Kırmızı bir güneşin önünde pişmiş toprak bir savaşçı. Omzunun kıvrımları mürekkeple çizilmiş dağlara karışıyor.",
 note:"Bir ülkenin geçmişini anlatmak için elinizde bir kaplumbağa kabuğu, bir çan ve bir sikke olsaydı hangisinden başlardınız? Bu üç nesne, Antik Çin’de insanların neleri merak ettiğini ve hükümdarların nasıl yönetmeye çalıştığını anlatıyor.",
 src:"timeline col"
},
{
 id:"river", title:"İki nehir, iki tahıl",label:"Neolitik Çağ",light:1,sec:13,
 body:"Kuzeyde Sarı Irmak çevresindeki köylerde çiftçiler darı ekiyordu. Güneyde, Yangtze’nin sulak vadilerinde ise pirinç yetiştiriyorlardı.",
 alt:"Sarı Irmak’ın kıvrımları boyunca tarlalar ve saz çatılı evler.",
 note:"Bugün Çin mutfağı denince çoğumuzun aklına pirinç geliyor. Oysa kuzeydeki ilk çiftçiler için darı çok önemliydi. Nehir havzalarındaki köylerde avcılık ve toplayıcılık da uzun süre tarımla birlikte sürdü. Her iki bölgede de hasadın kaderi birazdan duyacağımız soruya bağlıydı.",
 src:"farm neo met"
},
{
 id:"shell", title:"Yağmur yağacak mı?",label:"Geç Shang dönemi",art:"ping",caption:"Anyang’da bulunan kaplumbağa kabuğu",sec:18,
 body:"Shang sarayında kâhinler kaplumbağa kabuklarını ısıtır, çatlakları yorumlardı. Bu kabuktaki yazıta göre dokuz gün sonra yağmur yağacaktı.",
 alt:"Üzerinde ince yazı sıraları ve çatlaklar görülen gerçek kehanet kabuğu.",
 note:"Elimizdeki parça yalnızca 10,3 santimetre genişliğinde. Kâhinler 60 günlük takvim döngüsünün 25. gününde, 34. gün için bir tahminde bulundu. Kral Wu Ding o gün geldiğinde kabuğu tekrar inceledi. Sizce tahmin tuttu mu? Yanıtı son sahneye saklayalım.",
 src:"shell oracle"
},
{
 id:"fuhao", title:"Komutan Fu Hao",label:"Shang Hanedanı, yaklaşık MÖ 1250",sec:15,
 body:"Kehanet yazıtlarında Kral Wu Ding’in eşi Fu Hao’nun orduya komuta ettiğini okuyoruz. Arkeologlar Anyang’daki mezarında 130 bronz silah buldu.",
 alt:"Bronz baltalı Fu Hao’nun kırmızı zemin üzerindeki temsili portresi.",
 note:"Fu Hao’nun görevleri orduyla sınırlı değildi. Önemli dinî törenleri yönetiyor ve kendi mülklerini idare ediyordu. Mezarındaki 468 bronz eşya arasında 130 silah vardı. Yazılı kaynaklarla mezar buluntularını yan yana getirdiğimizde bir komutanın hayatını daha yakından görebiliyoruz.",
 src:"fu"
},
{
 id:"ding", title:"Göğün verdiği yetki",label:"Batı Zhou, MÖ 11. yüzyıl",art:"ding",caption:"Atalara yiyecek sunmak için bronz kazan",sec:17,light:1,
 body:"Shang’ı deviren Zhou kralları, yönetme hakkını Gök’ten aldıklarını savundu. Onlara göre zalim bir hükümdar bu hakkı kaybedebilirdi.",
 sub:"Törenlerde kullanılan bu üç ayaklı kazan, hükümdarın yetkisini simgeliyordu.",
 alt:"Hayvan maskeleriyle bezeli, yeşil patinalı, üç ayaklı bronz ding kazanı.",
 note:"Bir hanedanın başka bir hanedanı devirmesi nasıl haklı gösterilebilir? Zhou krallarının cevabı, iktidarı hükümdarın davranışına bağladı. Bu bronz kazanın adı ding. Atalara sunuların konduğu böyle bir kaba sahip olmak aynı zamanda bir statü göstergesiydi.",
 src:"zhou ding"
},
{
 id:"bell", title:"Bir çandan iki ses",label:"Doğu Zhou, MÖ 5. yüzyıl",art:"bell",caption:"Bo Zhong bronz çanı",sec:17,
 body:"Bu bronz çanın kesiti ovaldir. Müzisyen tokmağı ortaya ya da kenara vurduğunda farklı bir nota duyulur.",
 alt:"Gövdedeki kabartmaların üstünde iç içe geçmiş hayvan figürleri bulunan bronz çan.",
 note:"Önce ortadaki, ardından kenardaki işarete dokunun. Aynı çanda iki ayrı perde elde etmek, daha az çanla daha çok nota çalmaya imkân veriyordu. Saray müzisyenleri farklı büyüklükteki çanları bir takım hâlinde asıyordu. Buradaki sesler farkı duyurmak için sentezlendi.",
 src:"bell chime"
},
{
 id:"sages", title:"İyi yönetim nedir?",label:"Doğu Zhou’da düşünce",light:1,sec:19,
 body:"Rakip devletler birbirleriyle savaşırken düşünürler de düzenin nasıl kurulacağını tartışıyordu.",
 alt:"Bir çam ağacının gölgesinde öğrencileriyle konuşan bir öğretmen.",
 note:"Bir memurun dürüst davranmasını nasıl sağlarsınız? Konfüçyüs, yöneticinin kendi davranışıyla örnek olmasına ve insanların doğru davranmayı öğrenmesine önem verdi. Ondan yüzyıllar sonra yaşayan Han Fei ise kişisel erdeme güvenmenin sınırlarına dikkat çekti. Bu iki düşünür yüz yüze tartışmadı.",
 src:"kong law zhou"
},
{
 id:"qin",title:"İlk imparator",label:"MÖ 221",light:1,sec:15,
 body:"Qin kralı, son rakibini de yenerek Çin’i birleştirdi ve Qin Shi Huang unvanını aldı. Artık bölgeleri imparatorun atadığı görevliler yönetecekti.",
 alt:"Taht salonundan başkente ve orduya bakan imparatorun temsili.",
 note:"Savaşan Devletler döneminin sonunda Qin kralı Ying Zheng, rakip krallıkları birer birer ele geçirdi. Yeni unvanı “Qin’in İlk İmparatoru” anlamına geliyordu. Peki birbirinden farklı kurallarla yaşamış şehirleri tek bir merkezden yönetmek günlük hayatta neyi değiştirirdi?",
 src:"qin empire"
},
{
 id:"coin",title:"Ortak para ve ölçüler",label:"Qin Hanedanı, MÖ 221–206",sec:16,
 body:"Qin yönetimi paraya, ağırlık ölçülerine ve yazıya ortak kurallar getirdi. Bu bronz sikkenin üzerindeki iki işaret, ağırlığını belirtir.",
 sub:"Banliang, “yarım liang” demektir. Liang bir ağırlık birimiydi.",
 alt:"Kare delikli yuvarlak bronz banliang sikkesinin ön ve arka yüzü.",
 note:"Bir pazardan diğerine giden bir tüccar düşünün. O tüccar için hem paranın hem de terazideki ağırlığın aynı şeyi ifade etmesi önemliydi. Sikkenin yazılı yüzünde kare deliğin iki yanındaki işaretlere bakın. Arka yüzü ise düz.",
 src:"qin money coin"
},
{
 id:"wall",title:"Çin Seddi’nin kökleri",label:"Kuzey sınırı, yaklaşık MÖ 220",sec:15,
 body:"Qin Shi Huang, kuzeyden gelen saldırılara karşı eski savunma duvarlarını birbirine bağlattı. Bugün en iyi tanıdığımız taş ve tuğla bölümleri ise yüzyıllar sonra Ming ustaları inşa etti.",
 alt:"Toprak duvarlar ve gözetleme noktaları kuzeyin kurak tepelerini aşıyor.",
 note:"Çin Seddi’ni tek seferde tamamlanmış bir yapı olarak düşünmek kolay. Oysa farklı dönemlerin hükümdarları kendi sınırlarını korumak için yeni hatlar ekledi. Gansu’da Batı Han döneminden sıkıştırılmış toprak duvarlar hâlâ ayakta. Ming dönemi ise 1368’de başladı.",
 src:"wall qin"
},
{
 id:"army",title:"Toprak ordu",label:"Xi’an yakınları, MÖ 3. yüzyıl",sec:16,art:"army",
 body:"İlk imparatorun mezarının yakınında binlerce asker nöbet tutuyordu. Ustalar her birini insan boyunda kilden biçimlendirip fırınladı.",
 sub:"1974’te gün ışığına çıkan bu ordu, iki bin yılı aşkın süre toprağın altında kaldı.",
 alt:"Xi’an’daki kazı alanının birinci çukurunda sıra sıra pişmiş toprak askerler.",
 note:"Fotoğrafın ön sırasındaki heykelleri inceleyin. Başlıklar ve yüzlerdeki farkları seçebiliyor musunuz? Hükümdar MÖ 210’da öldü. Ölümünün ardından çıkan karışıklıklar kısa süre içinde hanedanın sonunu getirdi. İmparatorun kurduğu yönetim düzeni ise sonraki hanedanı da etkiledi.",
 src:"pit qin photo cc"
},
{
 id:"city",title:"Han başkenti Chang’an",label:"Batı Han, MÖ 206 – MS 9",light:1,sec:14,
 body:"Qin’in çöküşünü izleyen iç savaştan Liu Bang galip çıktı. Kurduğu Han Hanedanı’nın ilk başkenti, bugünkü Xi’an yakınlarındaki Chang’an’dı.",
 alt:"Chang’an sokaklarında ipek, tahıl ve meyve satan tüccarların temsili.",
 note:"Han hükümdarları, Qin’den kalan merkezî yönetimi kendi ihtiyaçlarına göre değiştirdi. Başkent Chang’an’da imparatorluk sarayı ile gündelik hayat yan yanaydı. Resmin sağ alt köşesinde iki kişinin elleri arasında açtığı ipek kumaşa dikkat edin.",
 src:"timeline han col"
},
{
 id:"silk",title:"Kozadan ipeğe",label:"Han döneminde dokumacılık",sec:14,
 body:"İpekböcekleri dut yapraklarıyla beslenir. Ustalar kozaları sıcak suda yumuşatır, incecik lifleri çözer ve birkaç lifi birleştirerek iplik elde ederdi.",
 alt:"Bir dokuma ustasının parmakları, sudaki kozadan ince ipek liflerini çekiyor.",
 note:"Bir kumaşın ardında ne kadar emek var? İpekböceklerinin bakımından lifleri koparmadan çözmeye kadar her aşama dikkat istiyordu. İpek üretimi Han’dan çok önce başlamıştı. Han döneminde ipek, uzak ülkelere ulaşan değerli mallar arasındaydı.",
 src:"silk road"
},
{
 id:"silkroad",title:"İpek Yolları",label:"Orta Asya, MÖ 2. yüzyıl",sec:16,light:1,
 body:"Han elçisi Zhang Qian, müttefik aramak için batıya gitti. Seferleri Orta Asya’yla ilişkileri güçlendirdi. Bu yollar boyunca ipek, kervandan kervana el değiştirerek ilerledi.",
 alt:"Taklamakan çevresindeki dağların önünde kum sırtını aşan deve kervanı.",
 note:"Bir ipek topunun Çin’den batıya yaptığı yolculukta kaç tüccarın elinden geçtiğini düşünün. Kervanlar genellikle güzergâhın bir bölümünü aşar, yüklerini bir sonraki merkezde satardı. İnsanlar alışveriş yaparken birbirlerinin dillerini ve geleneklerini de öğreniyordu.",
 src:"road empire"
},
{
 id:"bamboo",title:"Tarihe kimler girer?",label:"Batı Han, yaklaşık MÖ 100",sec:16,
 body:"Sima Qian, babasının başladığı 130 bölümlük tarih eseri <i>Shiji</i>’yi tamamladı. Hükümdarların yanı sıra tüccarların, soytarıların ve hatta suikastçıların hayatlarını da yazdı.",
 alt:"Kandil ışığında bambu şeritler ve yazı fırçası. Temsilî canlandırma.",
 note:"Sima Tan ve oğlu Sima Qian’ın derlediği eserde hükümdar yıllıklarıyla birlikte biyografiler ve zaman çizelgeleri yer alır. Kitap daha sonraki resmî tarihlere de örnek oldu. Yazılı tarihlerde adını bulamadığımız insanlar hakkında acaba neler öğrenebiliriz?",
 src:"book col"
},
{
 id:"tower",title:"Kulede kim var?",label:"Doğu Han, MS 25–220",light:1,art:"tower",caption:"Sırlı seramik gözetleme kulesi, 54,3 cm",sec:17,
 body:"Bu seramik kulenin balkonunda avcılar ve müzisyenler, aşağıda ise su kuşları var. Han döneminde aileler, yakınları öteki dünyada da bu keyifleri yaşasın diye mezarlarına böyle maketler koyardı.",
 alt:"Yeşil sırlı seramik gözetleme kulesinin balkonunda insan figürleri, dibinde su kuşları.",
 note:"Balkonun solundaki figüre ve havuzun kenarındaki kuşlara yaklaşın. Han mezarlarındaki modeller, o çağın gündelik hayatını hayal etmemize yardım ediyor. Han yönetimi MS 220’de sona erdi ve Üç Krallık dönemi başladı. Şimdi çok daha eski bir kayda, Shang sarayındaki sorumuza dönelim.",
 src:"tower han col"
},
{
 id:"ending",title:"O akşam yağmur yağdı",label:"Son söz",light:1,sec:14,
 body:"Kral Wu Ding dokuz gün sonra kabuğu yeniden inceledi. Bir kâtip, tahminin yanına o günün nasıl bittiğini de kazıdı.",
 alt:"Kırmızı güneşin altında dağlar arasındaki nehirde bir kayık. Yağmur başlıyor.",
 note:"İlk sahnelerde gördüğümüz kehanet kabuğuna dönüyoruz. Bu kaydı özel kılan ayrıntı, kralın eski tahmini bir kez daha kontrol etmesi. Üç bin yıldan uzun bir zaman sonra bile onun hangi gün neyi beklediğini ve akşam olduğunda ne gördüğünü biliyoruz.",
 src:"shell"
}
];

refs.states=["Duke Üniversitesi","From Nation States to United Empire, s. 4. Yedi devlet ve Qin fetihleri","https://public.econ.duke.edu/~peretto/From%20Nation%20States%20to%20United%20Empire.pdf#page=4"];
refs.art=["Nikita, @fluxxrider","Anlatım biçimine ilham veren The Last Boring Slide","https://thelastboringslide.com/"];
const chapters=[
 [0,"Başlangıç",0,"art timeline"],
 [10.35,"Sarı Irmak",1],
 [32,"Bir kehanet",2],
 [50,"Tunçtan iki nota",5],
 [70,"İyi yönetim",6],
 [86,"Yedi devlet",7,"states empire qin"],
 [106,"Ortak para",8],
 [122,"Kuzey sınırı",9],
 [143,"Yeraltındaki ordu",10],
 [164,"Bir koza",12],
 [180,"İpek Yolları",13,"han road empire"],
 [200,"Dokuzuncu gün",16]
];
const scenes=['river','shell','bells','sages','states','coins','wall','army','silk','desert','rain'];
const lines=[
 [11.4,19,'l','NEOLİTİK ÇAĞ','Sarı Irmak','Kuzeydeki köylerde çiftçiler darı yetiştiriyordu. Güneyde, Yangtze vadisinde ise pirinç ekiyorlardı.'],
 [19.6,30.3,'center','HASADI BEKLERKEN','Yağmur yağacak mı?',''],
 [32.2,39.6,'l','GEÇ SHANG DÖNEMİ','Kabuğun üzerindeki soru','Sarayın kâhinleri, ısıttıkları kaplumbağa kabuğunda beliren çatlakları yorumlardı.'],
 [40,48.8,'l','ANYANG’DA BULUNAN PİNG 0533','Dokuz gün sonra','Kâhinler takvimin 25. gününde kabuğu inceledi. 34. gün için yağmur bekliyorlardı.'],
 [50.6,55.55,'r','DOĞU ZHOU','Bir çan','Saray müzisyenleri farklı boylardaki bronz çanları yan yana asardı.'],
 [55.8,60.47,'r','İLK VURUŞ','Çanın ortası','Önce bu notayı dinleyin.'],
 [60.75,69,'r','İKİNCİ VURUŞ','Çanın kenarı','Çanın oval kesiti sayesinde müzisyen, kenara vurduğunda ikinci bir nota elde ediyordu.'],
 [70.85,77.1,'r','KONFÜÇYÜS','Erdem','İyi bir yönetici, davranışlarıyla halka örnek olmalıydı.'],
 [77.75,84.55,'r','YÜZYILLAR SONRA, HAN FEİ','Yasa','Han Fei, düzen için açık kurallara ve tutarlı biçimde uygulanan ödül ve cezalara güveniyordu.'],
 [86.5,92.95,'top','SAVAŞAN DEVLETLER DÖNEMİ','Yedi büyük devlet','Çin’e hangisi hükmedecekti?'],
 [93.3,99.04,'top','MÖ 230–221','Altı rakip düştü','Qin ordusu ilk olarak Han’a saldırdı. Son teslim olan devlet Qi oldu.'],
 [99.1,105.15,'l','MÖ 221','İlk imparator','Qin kralı Ying Zheng ülkeyi birleştirdi ve Qin Shi Huang unvanını aldı.'],
 [106.9,113.47,'l','QIN HANEDANI','Ortak para','İmparator, farklı pazarlarda aynı paranın ve ağırlık ölçülerinin kullanılmasını istedi.'],
 [113.83,120.25,'l','BANLIANG','Yarım liang','Sikkenin kare deliğinin iki yanındaki yazı, ağırlığını gösteriyor.'],
 [122.69,131.2,'l','YAKLAŞIK MÖ 220','Kuzey sınırı','Qin Shi Huang, eski savunma duvarlarını kuzeyden gelen saldırılara karşı birleştirdi.'],
 [131.66,141.27,'r','ÇİN SEDDİ','Yüzyıllar sürdü','Bugün en iyi tanıdığımız taş ve tuğla bölümleri, çok daha sonra Ming ustaları inşa etti.'],
 [143.35,149.48,'l','MÖ 210','Bir asker','Zırhının her parçasını görebiliyorsunuz. Bu asker, ilk imparatorun mezarında nöbet tutuyordu.'],
 [150.5,156.45,'top','QIN SHI HUANG’IN MEZARI','Arkasında binlercesi vardı','Ustalar her birini insan boyunda kilden biçimlendirip fırınladı.'],
 [156.98,163.03,'l','XI’AN YAKINLARI','1974','Pişmiş toprak ordu, iki bin yılı aşkın süre sonra gün ışığına çıktı.'],
 [164.62,171.63,'l','HAN HANEDANI','Bir koza','Qin’in ardından Han Hanedanı iktidara geldi. İpek, tüccarların uzak pazarlara taşıdığı en değerli mallardan biriydi.'],
 [172.16,179,'r','İPEK DOKUMACILIĞI','Liften kumaşa','Ustalar kozaları sıcak suda yumuşatır, birkaç lifi birleştirerek iplik elde ederdi.'],
 [180.44,188.81,'l','MÖ 2. YÜZYIL','Batıya giden elçi','Han İmparatoru, Zhang Qian’ı müttefik aramak için batıya gönderdi. Bu yolculuk Orta Asya’yla ilişkileri güçlendirdi.'],
 [189.36,199.06,'l','ORTA ASYA','İpek Yolları','Kervanlar çoğunlukla yolun bir bölümünü aşardı. Bir top ipek, hedefine varana kadar defalarca el değiştirirdi.'],
 [200.72,207.5,'top','SHANG SARAYINA DÖNELİM','Dokuzuncu gün','Kral Wu Ding, o kaplumbağa kabuğunu yeniden inceledi.'],
 [208.04,214.25,'center','','Yağmur yağdı mı?','']
];
const steps=[0,3.5,...lines.map(z=>z[0]),215.3,219.75];
const notes=[
 'Sıradan görünen bu sayfada yalnızca başlığı okuyun. İçindekiler bölümünde ilk maddeye dikkat edin.',
 'İlk köylerde tarımın yanı sıra avcılık ve toplayıcılık da sürüyordu. Ekrandaki nehri bir sonraki sahnedeki soruya bağlayın.',
 'Academia Sinica koleksiyonundaki bu gerçek parça yaklaşık on santimetre genişliğinde. Halka, altmış günlük takvim döngüsünü gösteriyor. Kralın aynı kabuğu dokuz gün sonra yeniden incelemesi bu kaydı özel kılıyor.',
 '1 ve 2 tuşları örnek sesleri çalar. Tokmağın konumunu izleyin. Dijital sesler iki perde arasındaki farkı göstermek için tasarlandı.',
 'Konfüçyüs ve Han Fei farklı yüzyıllarda yaşadı. Bir memurun dürüst çalışması için iyi bir örnek mi, iyi tasarlanmış kurallar mı daha etkilidir?',
 'Yedi taş, dönemin büyük devletlerini temsil ediyor. Qin’in MÖ 230’da Han’a saldırmasıyla başlayan son fetihler MÖ 221’de Qi’nin teslim olmasıyla tamamlandı.',
 'Banliang, yarım liang anlamına gelir. Sikke yüzeyinde Gary Lee Todd koleksiyonundaki örneği görüyorsunuz. Qin yönetimi yazıyı da ortak kurallara bağladı.',
 'Savunma hattı farklı dönemlerde genişledi. Erken dönem surlarında sıkıştırılmış toprak kullanıldı. Taş ve tuğla işçiliğiyle öne çıkan Ming dönemi 1368’de başladı.',
 'Üç boyutlu askerlerin dizilişi temsili. Bölümün sonunda Xi’an’daki kazı alanının fotoğrafını görüyorsunuz. Qin’in kısa ömürlü hanedanından sonra Liu Bang, Han Hanedanı’nı kurdu.',
 'Dut yapraklarıyla beslenen ipekböceklerinden elde edilen lif, dokuma tezgâhına gelene kadar birçok kişinin elinden geçiyordu. İpek üretiminin geçmişi Han döneminden çok daha eskiye dayanır.',
 'Işıklı çizgiler aktarma fikrini gösteriyor. Güzergâhlar ve duraklar temsili. Mallarla birlikte diller ve gelenekler de yolculuk ediyordu. Han dönemi MS 220’de sona erdi.',
 'Üç bin yılı aşkın bir süre önce bir görevli, tahminin yanına sonucunu da kaydetti. Saraydan kalan bir eşyanın üzerinde, o günü yaşayanların neyi beklediğini ve beklentilerinin nasıl sonuçlandığını okuyabiliyoruz.'
];

const T=THREE,pi=Math.PI,tau=pi*2,{sin,cos,abs,pow,sqrt,max,min,exp,floor}=Math,V=(...v)=>new T.Vector3(...v),C=c=>new T.Color(c),mix=(a,b,t)=>a+(b-a)*t,cl=x=>min(1,max(0,x)),frac=x=>x-floor(x),rm=(a,b,t)=>cl((t-a)/(b-a)),sm=(a,b,t)=>{let u=rm(a,b,t);return u*u*(3-2*u)},ease=(a,b,t)=>{let u=rm(a,b,t);return u<.5?4*u**3:1-(-2*u+2)**3/2},out=(a,b,t)=>1-(1-rm(a,b,t))**3;
let seed=913;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const R=(a,b)=>mix(a,b,rand()),$=x=>document.getElementById(x),surface=$('film'),stage=$('stage'),gl=surface.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'})||surface.getContext('webgl',{alpha:false,antialias:true});
const renderer=gl?new T.WebGLRenderer({canvas:surface,context:gl,antialias:true,alpha:false}):null;
let targetW=1600,targetH=900;
function size(){let r=stage.getBoundingClientRect(),density=min(window.devicePixelRatio||1,1920/r.width);targetW=Math.round(r.width*density);targetH=Math.round(r.height*density);renderer?.setSize(targetW,targetH,false)}
size();addEventListener('resize',size);
let px=0,py=0,hoverX=0,hoverY=0;
function world(color,fog=0,fogCol=color){const s=new T.Scene(),cam=new T.PerspectiveCamera(44,16/9,.05,320);s.background=C(color);if(fog)s.fog=new T.FogExp2(fogCol,fog);return {s,cam}}
function aim(cam,x,y,z,a,b,c,roll=0,fov=44){cam.position.set(x+px*.14,y+py*.09,z);cam.lookAt(a,b,c);cam.rotateZ(roll);if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}}
const unlit=(color,opt={})=>new T.MeshBasicMaterial({color,...opt}),clay=(color,opt={})=>new T.MeshStandardMaterial({color,roughness:.82,...opt}),metal=(color,opt={})=>new T.MeshStandardMaterial({color,roughness:.37,metalness:.62,...opt});
function put(p,m,x=0,y=0,z=0){p.add(m);m.position.set(x,y,z);return m}
function m(p,g,mat,...coords){return put(p,new T.Mesh(g,mat),...coords)}
const group=(p,...q)=>put(p,new T.Group(),...q),cube=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,18,12),unit=new T.PlaneGeometry(1,1);
function box(p,mat,x,y,z,a,b,c){let o=m(p,cube,mat,x,y,z);o.scale.set(a,b,c);return o}
function oval(p,mat,x,y,z,a,b,c){let o=m(p,sphere,mat,x,y,z);o.scale.set(a,b,c);return o}
function cyl(p,mat,x,y,z,a,b,c,n=28){return m(p,new T.CylinderGeometry(a,b,c,n),mat,x,y,z)}
function rod(p,mat,start,end,r,n=8){let a=V(...start),b=V(...end),c=cyl(p,mat,...a.clone().lerp(b,.5).toArray(),r,r,a.distanceTo(b),n);c.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize());return c}
const tor=(p,mat,x,y,z,r,d,n=60)=>m(p,new T.TorusGeometry(r,d,7,n),mat,x,y,z);
function cloth(p,mat,x,y,z,a,b){let o=m(p,unit,mat,x,y,z);o.scale.set(a,b,1);return o}
function lighting(s,key=0xffcd93,sky=0xfff5e0,power=3,side=-1){
 let H=new T.HemisphereLight(sky,0x553527,1.1);s.add(H);
 let K=put(s,new T.DirectionalLight(key,power),side*6,9,4);
 let B=put(s,new T.DirectionalLight(0xffa361,2.7),-side*4,4,-5);
 return {K,B,H}
}
function texture(canvas,repeat=1){let t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);return t}
function tex(w,h,fn){let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return texture(c)}
const loaded={};
function photo(id){if(!loaded[id]){let t=new T.TextureLoader().load(media[id],()=>{needsPaint=true});t.colorSpace=T.SRGBColorSpace;loaded[id]=t}return loaded[id]}
function stamp(str,color='#edcc85',type='Brush',scale=.78){return tex(512,512,g=>{g.fillStyle=color;g.font=(scale*512)+'px '+type;g.textAlign='center';g.textBaseline='middle';g.fillText(str,256,274)})}
function glyph(p,str,x,y,z,h,col,font,scale){let mat=unlit(0xffffff,{map:stamp(str,col,font,scale),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});return cloth(p,mat,x,y,z,h,h)}
const glowtex=tex(128,128,g=>{let r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'white');r.addColorStop(.14,'#ffffff9a');r.addColorStop(.52,'#ffffff24');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,128,128)});
function glow(p,x,y,z,w,h,col,alpha=1){let sprite=put(p,new T.Sprite(new T.SpriteMaterial({map:glowtex,color:col,opacity:alpha,transparent:true,blending:T.AdditiveBlending,depthWrite:false})),x,y,z);sprite.scale.set(w,h,1);return sprite}
function flakes(s,n,ext,color=0xffcd7a,size=.042){
 let points=[];for(let i=0;i<n;i++)points.push(R(-ext,ext),R(-ext,ext),R(-ext,ext));
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));return put(s,new T.Points(g,new T.PointsMaterial({color,map:glowtex,size,transparent:true,blending:T.AdditiveBlending,depthWrite:false,sizeAttenuation:true})))
}
function grain(C1,C2,freq=5){
 const ta=tex(512,512,(ctx,w,h)=>{let g=ctx.createImageData(w,h);let a=C(C1).convertLinearToSRGB(),b=C(C2).convertLinearToSRGB();
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let i=(x+y*w)*4,t=cl(.5+.13*sin(x*.051+y*.025)+.14*cos(y*.11+sin(x*.061)*3)+.1*sin(.17*x-.085*y)+R(-.31,.31));
 for(let c=0;c<3;c++)g.data[i+c]=255*mix(a.getComponent(c),b.getComponent(c),t);g.data[i+3]=255
 }ctx.putImageData(g,0,0)});ta.repeat.set(freq,freq);return ta
}
T.Color.prototype.getComponent=function(i){return i===0?this.r:i===1?this.g:this.b}
const rockgrain=grain('#7f684e','#fff7eb',4),patina=grain('#103b36','#cd9e53',2),earthgrain=grain('#966049','#ffffee',2);
function merge(obj){
 obj.updateMatrixWorld(true);const layers=new Map();
 obj.traverse(o=>{if(!o.geometry||!o.isMesh)return;let a=layers.get(o.material)||{position:[],normal:[],uv:[]};layers.set(o.material,a);let g=o.geometry.clone().applyMatrix4(o.matrixWorld);if(g.index)g=g.toNonIndexed();for(let k of Object.keys(a)){let b=g.attributes[k]?.array;if(b)for(let v of b)a[k].push(v);else for(let i=0;i<g.attributes.position.count*2;i++)a[k].push(0)}g.dispose()});
 let batch=new T.Group();
 for(let [mat,atts] of layers){let g=new T.BufferGeometry();for(let [k,v] of Object.entries(atts))g.setAttribute(k,new T.Float32BufferAttribute(v,k==='uv'?2:3));m(batch,g,mat)}
 return batch
}
function pile(p,model,count){
 let layers=model.children.map(o=>{let batch=new T.InstancedMesh(o.geometry,o.material,count);batch.frustumCulled=false;p.add(batch);return batch}),dummy=new T.Object3D();
 return {at(i,x,y,z,rot=0,scale=1,rx=0,rz=0){dummy.position.set(x,y,z);dummy.rotation.set(rx,rot,rz);dummy.scale.setScalar(scale);dummy.updateMatrix();for(let o of layers)o.setMatrixAt(i,dummy.matrix)},done(){for(let l of layers)l.instanceMatrix.needsUpdate=true},layers}
}
function ribbon(p,points,color,opacity=1){
 let g=new T.BufferGeometry().setFromPoints(points),l=new T.Line(g,new T.LineBasicMaterial({color,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false}));p.add(l);return l
}
function sky(s,horizon,top,disk,dir,r=.076){
 let uniforms={high:{value:C(top)},low:{value:C(horizon)},sun:{value:C(disk)},d:{value:V(...dir).normalize()},radius:{value:r}};
 let mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,vertexShader:`varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec3 ray;uniform vec3 high,low,sun,d;uniform float radius;
 void main(){vec3 v=normalize(ray);float k=length(v-d);float f=clamp(v.y*1.56,0.,1.);vec3 c=mix(low,high,pow(f,.67));
 c+=sun*.24*exp(-k*5.);c=mix(c,sun,1.-smoothstep(radius-.0012,radius+.0012,k));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});return m(s,new T.SphereGeometry(184,52,32),mat)
}
function hills(s,fn,shade,x0,x1,z0,z1,nx,nz){
 let g=new T.PlaneGeometry(1,1,nx,nz);g.rotateX(-pi/2);
 let v=g.getAttribute('position'),colors=[];for(let i=0;i<v.count;i++){
 let x=mix(x0,x1,v.getX(i)+.5),z=mix(z0,z1,v.getZ(i)+.5),y=fn(x,z);v.setXYZ(i,x,y,z);const co=shade(x,y,z);colors.push(co.r,co.g,co.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
 return m(s,g,new T.MeshLambertMaterial({flatShading:true,vertexColors:true,side:T.DoubleSide}))
}
const sceneBank={},builds={};
function scene(key){return sceneBank[key]||(sceneBank[key]=builds[key]())}
let needsPaint=true;


function village(p){
 const wood=clay(0x392425),reed=clay(0x87562a,{map:rockgrain,flatShading:true}),mud=clay(0xa46c41),o=new T.Group();
 cyl(o,mud,0,.45,0,1,1,.96,12);cyl(o,reed,0,1.34,0,.1,1.28,1.28,18);
 for(let i=0;i<10;i++){let t=tau*i/10;rod(o,wood,[cos(t)*1.25,.72,sin(t)*1.25],[0,2.13,0],.034)}
 box(o,wood,0,.34,1,.48,.8,.09);return merge(o)
}
function skiff(p){
 const hull=clay(0x502615),rim=clay(0xbf8043),black=clay(0x291917),mat=clay(0x97321d);
 let o=group(p);let v=[],idx=[];
 for(let i=0;i<=28;i++){let t=i/14-1,w=.66*(1-t*t)+.03,h=.054+.55*t**4;for(const [k,q] of [[-1,.31],[-.73,-.15],[.73,-.15],[1,.31]])v.push(w*k,h+q,t*2.9);if(i<28)for(let j=0;j<3;j++){let a=i*4+j;idx.push(a,a+1,a+4,a+1,a+5,a+4)}}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();hull.side=T.DoubleSide;m(o,g,hull);
 for(let sign of [-1,1]){let path=new T.CatmullRomCurve3(Array.from({length:23},(_,i)=>{let k=i/11-1;return V(sign*(.66*(1-k*k)+.03),.36+.55*k**4,k*2.9)}));m(o,new T.TubeGeometry(path,40,.037,6),rim)}
 for(let i=-3;i<=3;i++){box(o,hull,0,.08,i*.61,.85-.055*i*i,.097,.597)}
 box(o,rim,0,.27,1.23,.83,.14,.23);
 for(let i=-1;i<=1;i++){let b=cyl(o,rim,i*.32,.38,-.66,.18,.2,.42,10);cyl(o,hull,i*.32,.6,-.66,.16,.18,.037,10)}
 let canoeist=group(o,0,.24,1.24);canoeist.rotation.y=.22;
 oval(canoeist,black,0,.13,-.14,.35,.17,.33);
 let robe=cyl(canoeist,mat,0,.54,-.085,.19,.34,.75,14);robe.rotation.x=-.12;
 oval(canoeist,black,0,.99,-.17,.143,.19,.15);cyl(canoeist,rim,0,1.17,-.17,.035,.4,.23,22);
 rod(canoeist,mat,[-.13,.81,-.14],[.02,.58,-.34],.106);
 rod(canoeist,mat,[.13,.78,-.14],[.4,.63,-.36],.105);
 rod(canoeist,rim,[.75,-.43,-.23],[-.085,1.21,-.41],.022);
 return o
}
function valley(storm){
 let {s,cam}=world(0xe3a765,.038,storm?0x9ba9ae:0xffcf92);let lights=lighting(s,storm?0xa4c9d8:0xffda8e,storm?0xacb8cf:0xffe2cb,1.65,1);
 const dawn=sky(s,storm?0xb8ccd0:0xffd49c,storm?0x2f454e:0x914341,storm?0xf3ede2:0xfff5bf,[.27,.164,-1],.082);
 function banks(x,z){let k=abs(x-1.85*sin(z*.13))-(5.5+1.17*cos(z*.35));return max(-.7,min(k*.4,.31)+max(0,k-3)*(.2+.12*sin(z*.37+1))*(1+.44*sin(z*.59+x*.52))+.14*sin(2*x+z*.4)+.07*cos(z*2-x))}
 let mud=C(storm?0x233640:0x34281d),grass=C(storm?0x31454c:0x9b6a28);
 hills(s,banks,(x,y,z)=>mud.clone().lerp(grass,cl(.74+sin(z*4.7+x*1.18)*.22-.36*y+R(-.08,.08))),-47,47,-88,32,172,185);
 for(let i=0;i<4;i++){let z0=-26-i*15;hills(s,(x,z)=>{let f=x*.16+i*3.55;return -.6+Math.max(0,1-abs(z-z0)/6)*(6.8+i*2.55+3.9*sin(f)+1.44*cos(f*2.7)+.5*cos(f*5.7)+R(-.5,.5))},()=>C(storm?0x163440:0x563536),-96,96,z0-5,z0+6,130,9)}
 const water=new T.ShaderMaterial({uniforms:{boatPos:{value:V()},tm:{value:0},dark:{value:storm?1:0}},side:T.DoubleSide,vertexShader:`
 varying vec3 w;uniform float tm;void main(){vec3 p=position;p.y+=.028*sin(4.*p.z+.82*tm+sin(p.x*2.))+.035*sin(2.1*p.x+p.z-.6*tm);w=p; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec3 w;uniform float tm,dark;uniform vec3 boatPos;
 float wave(vec2 p){return .6*sin(p.y*13.+tm*2.8+sin(p.x*4.+tm))+.46*sin(p.y*18.-tm*2.+p.x*4.)+.42*cos(p.y*34.+tm*3.1+cos(p.x*11.1-tm))+.36*cos(p.y*47.-tm*4.3+sin(p.x*17.+tm));}
 void main(){vec3 ray=normalize(w-cameraPosition);float q=wave(w.xz);
 float z=abs(ray.x-.26+q*.049);float h=abs(ray.y);
 float ref=pow(max(.0,1.-z*2.6),7.);
 vec3 light=mix(vec3(1.,.57,.22),vec3(.09,.135,.15),dark);
 vec3 deep=mix(vec3(.048,.065,.061),vec3(.012,.04,.051),dark);
 vec3 col=mix(deep,light,clamp(.52-h+q*.069,0.,1.));
 col+=light*ref*(.46+.52*q)+vec3(1.,.84,.53)*smoothstep(.7,.77,ref*.76+q*.32)*1.8*(1.-.91*dark);
 col+=light*.08*(.5+.5*sin(w.x*3.+q+.4*tm));
 vec2 delta=w.xz-boatPos.xy;float theta=boatPos.z;
 vec2 b=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*delta;
 float shadow=exp(-.95*b.x*b.x-.16*b.y*b.y);
 float refBoat=exp(-pow(abs(b.x+.055*q),2.)*2.1-.24*b.y*b.y);
 col*=1.-.35*shadow-.61*refBoat;
 float man=abs(b.x-.77+q*.09);col=mix(col,vec3(.12,.036,.019),.42*exp(-man*man*7.)*smoothstep(1.3,1.7,b.y)*(1.-smoothstep(2.2,4.,b.y)));
 col=mix(col,mix(vec3(.81,.45,.18),vec3(.30,.38,.42),dark), smoothstep(13.,42.,length(w-cameraPosition))*.97);gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});
 let wg=new T.PlaneGeometry(45,125,80,162);wg.rotateX(-pi/2);wg.translate(0,0,-20);m(s,wg,water);
 const hModel=village(),huts=pile(s,hModel,42);for(let i=0;i<42;i++){let x=R(8.2,12.8)*(i<27?-1:1),z=R(-13,9);huts.at(i,x,banks(x,z)-.13,z,R(-.8,1),R(.36,.72))}huts.done();
 let stems=new T.Group();for(let i=0;i<9;i++){let h=R(.36,.76),x=R(-.13,.13),z=R(-.11,.11);let a=cyl(stems,i%2?grassMat:stemMat,x,h*.5,z,.002,.033,h,3);a.rotation.z=(i-4)*.11}
 let crops=pile(s,merge(stems),760);for(let i=0;i<760;i++){let z=R(-17,23),x=(i%2?1:-1)*(5.5+1.17*cos(z*.35)+R(0,2.4))+1.85*sin(z*.13);crops.at(i,x,banks(x,z)-.04,z,R(0,pi),R(.38,.92))}crops.done();
 const boat=skiff(s),pollen=flakes(s,2200,21,0xffdf91,.095);
 let ripples=[];for(let i=0;i<(storm?175:12);i++){
 let o=m(s,new T.RingGeometry(.975,1,34),unlit(storm?0xe9f5ff:0xffdc96,{transparent:true,side:T.DoubleSide,depthWrite:false}));o.rotation.x=-pi*.5;
 ripples.push([o,R(-4,4),R(-7,18),rand()])}
 let rain;
 if(storm){let drops=[];for(let i=0;i<3150;i++){let x=R(-18,18),y=R(0,31),z=R(-10,23);drops.push(x,y,z,x-.052,y+.47,z)}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(drops,3));rain=put(s,new T.LineSegments(g,new T.LineBasicMaterial({color:0xcfe4fa,opacity:.29,transparent:true,depthWrite:false})))}
 return (t,local)=>{
 const v=sm(10,27,t),end=sm(27,32,t);let a=storm?sm(200,216,t):v;
 water.uniforms.tm.value=local;boat.position.set((storm?-.54:2.14)-a*.84,.024+.045*sin(local*1.44),6-a*6.5);
 boat.rotation.set(sin(local)*.021,-.21-.52*a,.026*sin(local*1.2));
 water.uniforms.boatPos.value.set(boat.position.x,boat.position.z,boat.rotation.y);
 for(let [o,x,z,u] of ripples){let q=frac(u+local*(storm?.69:.19));o.position.set(storm?x:boat.position.x+.43*x, .048,storm?z:boat.position.z+q*4+1.3);o.scale.setScalar((storm?.47:1.24)*q+.017);o.material.opacity=(1-q)*.44}
 pollen.rotation.y=local*.024;
 if(storm){rain.position.y=-((local*14)%15);aim(cam,-3+3*a,2.9-1.62*a,15.5-5*a,0,2.7,-6,.01*sin(local*.35),42)}
 else aim(cam,-3.25+5.51*a,5.35-3.68*a-1.57*end,19.45-11.43*a-end*3,-.25+.95*a,3.1-1.52*a-end*4,-5,-.05*(1-a)+.07*end,46-5*a+18*end);
 dawn.position.copy(cam.position); renderer.render(s,cam)
 }
}
const grassMat=clay(0x54452a),stemMat=clay(0x98652a);
builds.river=()=>valley(false);builds.rain=()=>valley(true);
function wall(){
 const {s,cam}=world(0xf5a579,.024,0xdf9f73),light=lighting(s,0xffbb79,0xf1d8c7,2.04,-1);
 light.K.position.set(-13,6,-1);
 let dome=sky(s,0xffb96c,0x4a3440,0xffe6a3,[-.33,.116,-1],.07);
 const bend=z=>4.5*sin(.154*z)+1.74*sin(.316*z+1.74);
 const height=(x,z)=>1.6+2.4*cos(z*.134)+.75*sin(z*.5)-.53*abs(x-bend(z))+max(0,abs(x)-9)*(.56+.20*sin(z*.11+x*.25))+.17*sin(x*1.65+z*.93);
 hills(s,(x,z)=>height(x,z)+R(-.15,.15), (x,y,z)=>C(0x322126).lerp(C(0x795037),.55+.23*cos(4*z+2*x)+R(-.22,.2)),-69,69,-112,35,225,212);
 const earth=clay(0xa0734a,{map:rockgrain}),cedar=clay(0x3f2015),stone=clay(0x986642,{map:earthgrain}),fire=unlit(0xffcb61);
 let block=new T.Group();
 box(block,earth,0,-.61,0,1.58,2.8,.81);box(block,stone,0,.76,0,1.68,.18,.82);
 for(const h of [-1,1])box(block,earth,h*.73,1.05,0,.17,.49,.86);
 const watch=[];
 const sides=[[-.84,-2.35],[-.84,1.18],[-.65,1.18],[-.65,.78],[.65,.78],[.65,1.18],[.84,1.18],[.84,-2.35]];
 const wallMesh=new T.BufferGeometry(),verts=[],uv=[],faces=[],tint=[],times=[];
 for(let i=0;i<574;i++){
  let z=32-i*.23,x=bend(z),dx=(bend(z+.1)-bend(z-.1))*5,inv=1/sqrt(1+dx*dx);
  for(let j=0;j<7;j++){let shade=[.72,1.1,.62,.91,.46,1.2,.89][j]*R(.95,1);
   for(let e of [0,1]){let [u,v]=sides[j+e],k=verts.length/3;
    verts.push(x+u*inv,height(x,z)+v,z-u*dx*inv);uv.push(i*.019,e*.16);tint.push(shade,shade*.96,shade*.84);times.push(121+i*.0185);
    if(e===0&&i)faces.push(k-14,k-13,k+1,k-14,k+1,k)
   }
  }
 }
 wallMesh.setAttribute('position',new T.Float32BufferAttribute(verts,3));wallMesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));wallMesh.setAttribute('color',new T.Float32BufferAttribute(tint,3));wallMesh.setIndex(faces);wallMesh.computeVertexNormals();
 let wallMaterial=clay(0xbe9667,{vertexColors:true,map:earthgrain,side:T.DoubleSide});
 let longWall=m(s,wallMesh,wallMaterial);longWall.frustumCulled=false;
 for(let i=0;i<192;i++){
 let z=32-i*.691;if(i%28===9){let x=bend(z);let p=group(s,x,height(x,z),z);
 cyl(p,earth,0,.52,0,1.74,2.29,3.85,4).rotation.y=pi/4;
 box(p,stone,0,2.42,0,2.64,.31,2.64);
 for(let j=0;j<7;j++){let ang=j*tau/7;rod(p,cedar,[.31*cos(ang),2.5,.31*sin(ang)],[.51*cos(ang),3.64,.51*sin(ang)],.049)}
 const f=glow(p,0,3.96,0,4.5,5.7,0xff730e,1.2);
 let fireShader=new T.ShaderMaterial({uniforms:{tm:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 st;uniform float tm;
 void main(){float v=st.y,u=st.x-.45;u+=v*.082*sin(13.*v-6.*tm)+v*.046*sin(22.*v-13.*tm)-v*v*.18;
 float tongues=sin(54.*u+tm*4.+v*6.)*.085+cos(103.*u+15.*v-tm*10.)*.044;
 float heat=1.-length(vec2(u*3.65,pow(v,.93)*1.18))+tongues+sin(14.*tm)*v*.11;
 float alpha=smoothstep(-.05,.13,heat)*smoothstep(.0,.14,v)*(1.-smoothstep(.66,1.,v));
 vec3 col=mix(vec3(1.,.087,.002),vec3(1.,.77,.09),smoothstep(.03,.47,heat));col=mix(col,vec3(1.,1.,.72),smoothstep(.5,.76,heat));gl_FragColor=vec4(col,alpha);
 #include <colorspace_fragment>
 }`});
 let flame=cloth(p,fireShader,0,4.12,0,1.92,2.25);
 watch.push([i,p,f,flame])}}
 return(t,l)=>{
 let a=sm(121,143,t),b=sm(122,134,t);
 let pos=wallMesh.attributes.position;for(let i=0;i<times.length;i++)pos.setY(i,verts[i*3+1]-6*(1-out(times[i],times[i]+1.04,t)));pos.needsUpdate=true;
 for(let [i,p,f,k] of watch){p.scale.setScalar(max(.001,out(121.5+i*.0555,122.8+i*.0555,t)));f.material.opacity=cl((t-122.2-i*.053)*2)*(.74+.26*sin(22*l));k.material.uniforms.tm.value=l+i;k.quaternion.copy(cam.quaternion);k.scale.set(1.86,cl(t-122.2-i*.053)*(2.34+.17*sin(l*8+i)),1)}
 let z=29-a*46,x=bend(z);let k=sm(139,143,t);
 aim(cam,11.5*cos(a*4.3)+x*.58,13-3.92*sin(pi*a)+k*12,z,bend(z-13)*.83,1-5.75*k,z-16+13*k,.018-.084*sin(8*a),48);
 dome.position.copy(cam.position);renderer.render(s,cam)
 }
}
builds.wall=wall;

const bronze=metal(0xfff9db,{map:patina,bumpMap:patina,bumpScale:.011,metalness:.4}),gold=metal(0xe4a663,{roughness:.28,metalness:.52}),teal=metal(0x447468,{metalness:.35}),ebony=clay(0x220e0c),litGold=unlit(0xffd482);
builds.shell=()=>{
 let {s,cam}=world(0x100c09),stars=flakes(s,3600,12,0xffcc7f,.079),dial=group(s,2.3,0,0);
 const pem=photo('ping');let fm=unlit(0xffffff,{map:pem,transparent:true,depthWrite:false});
 fm.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.a*=smoothstep(.001,.057,diffuseColor.g+diffuseColor.r);')};
 const art=cloth(dial,fm,0,0,.09,4.11,3.96);art.renderOrder=1;
 glow(dial,0,0,-.5,9.9,9.9,0xa24316,.55);
 const ring=group(dial),ticks=[];
 for(let i=0;i<60;i++){
  let a=tau*(i-29)/60,mat=unlit(0x906442),part=box(ring,mat,sin(a)*2.62,cos(a)*2.62,0,.016,i%5===0?.235:.126,.02);part.rotation.z=-a;ticks.push(part);
 }
 for(let r of [2.42,2.84,2.88])tor(dial,unlit(0xa07540),0,0,0,r,.005,144);
 const dot=glow(dial,0,0,.2,1.45,1.45,0xff9036,1.3),marker=oval(dial,litGold,0,0,.2,.049,.049,.049);
 let sweep=m(dial,new T.RingGeometry(2.43,2.79,60,1,pi/2-tau*5/60,9*tau/60),unlit(0xe88838,{transparent:true,opacity:.17,side:T.DoubleSide}));
 return(t,l)=>{
 let k=sm(32,36,t),q=sm(39,47,t),u=9*q;
 sweep.geometry.setDrawRange(floor(60*(1-q))*6,360);
 ticks.forEach((b,i)=>{let on=i>=25&&i<=25+u;b.material.color.set(on?0xffdc89:0x906442);b.scale.x=on?.043:.016});
 const theta=tau*(25+u-29)/60;marker.position.set(2.63*sin(theta),2.63*cos(theta),.2);dot.position.copy(marker.position);
 dial.rotation.z=.44*(1-k)-sm(48,50,t)*.38;
 stars.rotation.z=l*.036;stars.position.z=sm(46,50,t)*3;
 let e=sm(47.5,50,t);
 aim(cam,0,.12*sin(l*.35),9.3+4*(1-k)-.78*q-e*7.5,2.3*e,.01,0,-.26*(1-k)+e*.2);
 renderer.render(s,cam)
 }
};
let extraStrikes=[-500,-500];
function bellModel(){
 let o=new T.Group(),pts=[[1.24,-1.54],[1.27,-1.48],[1.23,-1.36],[1.215,-1],[1.185,-.32],[1.096,.85],[1.02,1.33],[1.07,1.39],[1.014,1.45],[.15,1.46],[0,1.46]].map(([x,y])=>new T.Vector2(x,y));
 m(o,new T.LatheGeometry(pts,52),bronze);
 for(let [y,r] of [[-1.46,1.26],[-1.34,1.23],[-.94,1.22],[-.9,1.22],[-.34,1.19],[.22,1.15],[.78,1.12],[1.28,1.04],[1.38,1.07]]){
 let b=tor(o,(y===1.38||y===-.94)?gold:teal,0,y,0,r,.025,54);b.rotation.x=pi/2}
 for(let a=0;a<18;a++){let u=a*tau/18;
 for(let j=0;j<3;j++){let y=j*.565-.60,r=1.22-j*.041;
 let h=cyl(o,bronze,sin(u)*r,y,cos(u)*r,.088,.144,.21,9);h.quaternion.setFromUnitVectors(V(0,1,0),V(sin(u),.047,cos(u)).normalize());oval(o,gold,(r+.114)*sin(u),y,(r+.114)*cos(u),.059,.061,.059)}
 let k=tor(o,teal,1.245*sin(u),-1.15,1.245*cos(u),.13,.019,10);k.rotation.y=u;k.scale.y=.88
 }
 for(let i=0;i<4;i++){
  let a=tor(o,bronze,(i-1.5)*.26,1.64,0,.265,.075,22);a.rotation.z=i*.5;a.scale.y=1.24
 }
 tor(o,gold,0,2.05,0,.155,.04,18);return merge(o)
}
builds.bells=()=>{
 let {s,cam}=world(0x061111,.048,0x081e21);let light=lighting(s,0xffdf9f,0x92bbb9,4.45,1);light.B.color.set(0x74d7ca);
 const mdl=bellModel(),bells=[],sparks=flakes(s,4500,13,0xffcf7e,.085);
 box(s,ebony,0,3.59,0,24,.42,.45);box(s,gold,0,3.32,0,24,.043,.24);
 for(let i=-3;i<=4;i++){
 let x=i*3.32,k=1.12-.072*i,y=.12-i*.18,b=put(s,mdl.clone(),x,y,0);b.scale.set(k,k,.77*k);
 bells.push(b);rod(s,gold,[x,3.46,0],[x,y+2.1*k,0],.042);glow(s,x,1,-2,6,12,0x185648,.5)
 }
 let rings=[];for(let i=0;i<5;i++)rings.push(tor(s,unlit(0xffc25e,{transparent:true,opacity:.83,depthWrite:false,blending:T.AdditiveBlending}),0,0,1,1,.004,100));
 let mallet=group(s);cyl(mallet,ebony,0,-1.07,0,.054,.076,2.3);cyl(mallet,gold,0,-.065,0,.115,.12,.4);oval(mallet,clay(0xb63519),0,.08,0,.225,.22,.244);
 return(t,l)=>{
 let q=sm(50,56,t),k=sm(66,70,t);let attacks=[max(t>=56?56:-500,extraStrikes[0]),max(t>=61?61:-500,extraStrikes[1])];
 let index=attacks[1]>attacks[0]?1:0,age=t-attacks[index];
 if(age<0)age=999;
 for(let i=0;i<bells.length;i++){let hit=i===3?.064*sin(16*age)*exp(-2.3*age):0;bells[i].rotation.z=.012*sin(l*1.21+i)+hit;bells[i].rotation.y=.1*sin(l*.34+i)+.22}
 const impactX=index?1.02:0;
 for(let [i,o] of rings.entries()){
 let a=age-i*.095;o.visible=a>=0&&a<2.7;
 if(o.visible){o.position.set(impactX,-1.11,1.17);o.scale.setScalar(.16+a*2.78);o.material.opacity=.83*pow(1-a/2.7,3);o.material.color.set(index?0x81fff5:0xffcb73)}
 }
 let tap=abs(t-56)<abs(t-61)?56:61,dt=t-tap;
 mallet.visible=abs(dt)<1.13;
 mallet.position.set((tap===56?0:1)+.66*abs(dt),-1.1+.48*dt,1.29+3.68*sm(0,1.12,abs(dt)));mallet.rotation.z=.61+.83*dt;
 sparks.rotation.y=.06*l;
 aim(cam,-7+8.36*q,1.55-1.35*q,9.7-3.32*q-4.5*k,1.72-.09*q,-.13,0,.041*(1-q)+.11*k,45);
 renderer.render(s,cam)
 }
};
builds.sages=()=>{
 let {s,cam}=world(0x220704,.042,0x53170a),beams=lighting(s,0xffd399,0xfff1db,2.8,1),staves=[],p=group(s);
 let wood=clay(0xd99750,{map:rockgrain}),thread=clay(0x511b10);
 for(let i=0;i<59;i++){
 let o=group(p);let x=.35*(i-29);
 box(o,i%3===0?clay(0xc58342,{map:rockgrain}):wood,0,0,0,.326,9,.098);
 for(let y of [3.12,-3.12]){box(o,thread,0,y,.066,.37,.044,.077);box(o,thread,0,y+.11,.064,.37,.03,.056)}
 staves.push(o)
 }
 let mark=glyph(s,'仁',-3.4,0,1.2,4.7,'#291106'),mark2=glyph(s,'法',-3.4,0,1.2,4.65,'#36150e');
 const dust=flakes(s,2900,10,0xffd88e,.086);
 return(t,l)=>{
 let a=sm(76.5,78.2,t),e=sm(84,86,t);
 for(let i=0;i<staves.length;i++){let x=(i-29)*.35,u=sm(69.6+i*.032,71.36+i*.032,t)-sm(83.3+i*.026,85.05+i*.026,t);
 let r=sm(76.1+i*.02,77.18+i*.02,t)*pi;
 staves[i].position.set(x,(1-u)*13*(i%2?1:-1),.46*sin(x*.66+l*.42));staves[i].rotation.y=r+.18*cos(x*.66+l*.42)}
 mark.material.opacity=sm(71,73,t)*(1-a);mark2.material.opacity=a*(1-e);
 dust.rotation.z=l*.018;aim(cam,-1.44+2.64*a,.21*sin(l*.2),10.3,0,0,0,.035*sin(l*.65));renderer.render(s,cam)
 }
};
function mint(){
 let o=new T.Group(),profile=new T.Shape();profile.absarc(0,0,1.52,0,tau,false);let sq=new T.Path();sq.moveTo(-.45,-.45);sq.lineTo(-.45,.45);sq.lineTo(.45,.45);sq.lineTo(.45,-.45);sq.closePath();profile.holes.push(sq);
 let geometry=new T.ExtrudeGeometry(profile,{depth:.16,curveSegments:52,bevelEnabled:true,bevelSize:.02,bevelThickness:.018,bevelSegments:2});
 m(o,geometry,bronze,0,0,-.08);
 for(let side of [-1,1]){
  let fg=new T.ShapeGeometry(profile,56),uv=fg.attributes.uv,v=fg.attributes.position;
  for(let i=0;i<v.count;i++){let x=v.getX(i),y=v.getY(i);uv.setXY(i,(side<0?.753:.249)+x*(side<0?-.137:.137),.50+.284*y)}
  let t=photo('coin'),mat=metal(0xffdd8b,{map:t,bumpMap:t,bumpScale:.032,metalness:.22,roughness:.52});
  m(o,fg,mat,0,0,side*.10).rotation.y=side===1?0:pi;
  tor(o,bronze,0,0,side*.098,1.502,.034,72);
  for(let j of [-1,1]){box(o,bronze,j*.454,0,side*.098,.049,.95,.051);box(o,bronze,0,j*.454,side*.098,.95,.049,.051)}
 }
 return o
}
builds.coins=()=>{
 const {s,cam}=world(0x220604,.045,0x380904),light=lighting(s,0xffd599,0xffe6b0,3.92,1);let coin=put(s,mint());
 let minor=new T.Group(),outer=new T.Shape();outer.absarc(0,0,1,0,tau,false);let hole=new T.Path();hole.moveTo(-.3,-.3);hole.lineTo(-.3,.3);hole.lineTo(.3,.3);hole.lineTo(.3,-.3);hole.closePath();outer.holes.push(hole);
 m(minor,new T.ExtrudeGeometry(outer,{depth:.09,bevelEnabled:false,curveSegments:14}),bronze);
 tor(minor,gold,0,0,.094,.945,.038,28);
 let supply=pile(s,merge(minor),280),d=flakes(s,2300,9,0xffab38,.077);
 let bg=glow(s,0,0,-8,27,27,0xa3300c,1.2);
 const portalMat=new T.ShaderMaterial({transparent:true,depthWrite:true,uniforms:{tex:{value:null},factor:{value:0}},vertexShader:`varying vec4 clip;void main(){clip=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=clip;}`,fragmentShader:`varying vec4 clip; uniform sampler2D tex;uniform float factor; void main(){vec2 uv=clip.xy/clip.w*.5+.5;gl_FragColor=vec4(texture2D(tex,uv).rgb,factor);
 #include <colorspace_fragment>
 }`});
 let view=cloth(coin,portalMat,0,0,-.11,.92,.92);
 return(t,l)=>{
 let a=sm(105.9,110,t),e=sm(117,122,t);
 for(let i=0;i<280;i++){let f=i*.287+.17*l,r=3.73+i*.034;
 supply.at(i,r*sin(f),r*cos(f),-1.57-i*.095,1.3*sin(i+l*.65),.45+.27*sin(i),.57*cos(i+l*.4),.45*l+i)
 }supply.done();
 coin.rotation.set(.12*sin(l)*(1-e),(1-a)*(-5.8)+.32*sin(.64*l)*(1-e)+tau*sm(112.6,116,t),-.22*(1-a));
 bg.material.opacity=.7+1.4*e;d.rotation.z=l*.115;
 let gate=sm(118.3,121.9,t);
 aim(cam,-1.63*(1-e),.15*(1-e),6.36-a-1.08*e-4.17*ease(118,122,t),-1.4*(1-e),0,0,-.087*(1-a)+.12*sin(e*pi));
 view.visible=!!portalImg&&t>118;portalMat.uniforms.tex.value=portalImg;portalMat.uniforms.factor.value=sm(118,119.9,t);
 cam.position.x*=1-gate;cam.position.y*=1-gate;cam.lookAt(-1.4*(1-e),0,0);
 renderer.render(s,cam)
 }
};

builds.states=()=>{
 let {s,cam}=world(0x090d12,.028,0x391b15);
 const {K,B}=lighting(s,0xffcf8a,0xb1bccc,3.1,-1);B.color.set(0xff4b0a);
 const vermilion=clay(0xba1e0f,{map:rockgrain}),jade=metal(0x226263,{map:rockgrain,roughness:.4,metalness:.18});
 const floorMat=clay(0x181a1b,{map:rockgrain,bumpMap:earthgrain,bumpScale:.024});
 box(s,floorMat,0,-.28,0,92,.5,90);
 const edges=unlit(0x835738);for(let i=-13;i<14;i++){box(s,edges,i*1.58,0,0,.016,.02,47);box(s,edges,0,0,i*1.58,48,.02,.016)}
 const names=['韓','趙','魏','秦','楚','燕','齊'],title=['Han','Zhao','Wei','Qin','Chu','Yan','Qi'];
 let pieces=[];
 for(let i=0;i<7;i++){
  let d=(i-3),x=d*1.96,z=-d*d*.085;
  let p=group(s,x,0,z),mat=i===3?vermilion:jade;
  box(p,mat,0,1.37,0,1.58,2.74,1.14);
  for(let y of [.08,.26,2.58,2.74])box(p,(y<.15||y>2.7)?mat:gold,0,y,0,1.72,.082,1.26);
  box(p,mat,0,2.81,0,1.14,.14,.75);tor(p,gold,0,2.99,0,.28,.071,20);
  glyph(p,names[i],0,1.63,.583,1.48,'#ffde89');
  glyph(p,title[i],0,.618,.58,1.56,'#f8dcaa','CG',.241);
  let ring=tor(s,unlit(0xff9454,{transparent:true,blending:T.AdditiveBlending,opacity:0}),x,.035,z,1,.009);ring.rotation.x=pi/2;
  let sh=cloth(s,unlit(0x000000,{transparent:true,map:glowtex,opacity:.98,depthWrite:false}),x,.045,z,4.4,4.8);sh.rotation.x=-pi/2;
  pieces.push({p,ring,sh})
 }
 let d=flakes(s,2400,13,0xff9954,.081),lantern=glow(s,0,3,-3,22,11,0xc1320a,.86);
 return(t,l)=>{
 let k=sm(96.7,102.1,t),e=sm(103,106,t),a=sm(86,91,t);
 pieces.forEach(({p,ring,sh},i)=>{
 let age=t-93.1-[0,1,2,9,3,4,5][i]*.88,fall=i===3?0:rm(0,.84,age),rise=out(85.88+i*.16,87.58+i*.16,t);
 let hit=age-.78,tilt=fall**2;let q=i===3?1+k*.68:1;
 p.position.y= -4.3*(1-rise)+sin(max(0,hit)*14)*exp(-max(0,hit)*5)*.14+min(.54,.54*tilt);
 p.rotation.x=-tilt*pi*.5;p.scale.setScalar(q);
 ring.visible=hit>0&&hit<2&&i!==3;if(ring.visible){ring.scale.setScalar(.035+2.55*hit);ring.material.opacity=.72*(1-hit*.5)**2}
 sh.position.z=p.position.z-1.12*tilt
 });
 d.rotation.y=l*.065;lantern.material.opacity=.45+k*.55;
 aim(cam,5.71*(1-a)+3.55*k*(1-e),7.1-3.12*a-1.91*k,17.31-2.93*a-7.9*k-4.38*e,-1.2*k*(1-e),.7+1*a+.85*k,0,-.11*(1-a)+.12*e);
 renderer.render(s,cam)
 }
};
function soldier(quality=1,variation=0){
 const o=new T.Group(),fine=quality===1;
 const base=clay(0xb78a62,{map:earthgrain,flatShading:true}),armor=clay(0x6e5945,{map:earthgrain,flatShading:true}),dark=clay(0x352719,{map:earthgrain,flatShading:true}),high=clay(0xc19265,{flatShading:true}),k=fine?16:7;
 function orb(mat,x,y,z,w,h,d){let part=m(o,new T.SphereGeometry(1,k,fine?11:5),mat,x,y,z);part.scale.set(w,h,d);return part}
 function form(mat,x,y,z,w,h,d,r=.83,n=k){
 let b=cyl(o,mat,x,y,z,r,1,h,n);b.scale.set(w,1,d);return b
 }
 box(o,armor,0,.046,0,.94,.094,.82);
 for(let a of [-1,1]){
  const x=a*.203;
  box(o,dark,x,.151,.066,.247,.142,.517);orb(armor,x,.22,.1,.127,.102,.234);
  form(base,x,.591,-.028,.102,.77,.125,1.42);
  if(fine)for(let i=0;i<5;i++)form(armor,x,.319+i*.098,-.03,.127,.021,.141,1.04,9);
 }
 form(base,0,1.072,0,.483,.604,.322,.778);
 form(armor,0,.884,0,.455,.032,.315,.984);
 form(base,0,1.701,0,.345,.767,.232,1.17);
 form(armor,0,1.72,.025,.372,.708,.247,1.17);
 box(o,armor,0,1.698,.238,.71,.744,.095);
 form(dark,0,1.376,0,.44,.107,.32,.98);box(o,base,0,1.38,.32,.142,.115,.039);
 for(let a of [-1,1]){
  let x=a*.482;
  let upper=form(base,x,1.79,0,.169,.578,.169,1.108);upper.rotation.z=.15*a;
  orb(armor,x*.92,2.026,0,.211,.188,.254);
  let hand=a>0?1.532:1.252;
  rod(o,base,[x*1.096,1.575,0],[x,hand,.403],.145,9);
  orb(base,x,hand,.427,.087,.106,.129);
  if(fine){orb(base,x-.051*a,hand+.055,.46,.049,.061,.053);
   for(let i=0;i<4;i++)orb(armor,x+.017*a,hand+.044-i*.033,.519,.068,.019,.029);
   for(let i=0;i<3;i++)form(armor,x,2.025-.094*i,0,.195,.084,.207,1.01);
  }
 }
 if(fine){
  for(let row=0;row<6;row++)for(let j=-3;j<=3;j++){
    let d=.105*j,y=2.012-row*.114,z=.314-.18*d*d;
    box(o,armor,d,y,z,.098,.103,.03);box(o,high,d-.023,y+.038,z+.018,.012,.013,.01)
  }
  for(let j=-4;j<5;j++)box(o,armor,j*.093,1.225,.269-.42*(j*.091)**2,.082,.19,.035)
 }
 rod(o,base,[-.245,2.142,.196],[-.159,2.086,.36],.044);
 rod(o,base,[.25,2.142,.196],[.17,2.09,.365],.046);
 rod(o,base,[-.159,2.086,.36],[.034,1.937,.36],.043);
 rod(o,base,[.17,2.09,.365],[-.074,1.834,.363],.045);
 form(armor,0,2.12,0,.279,.144,.232,.76);
 form(armor,0,2.178,0,.223,.049,.21,.99);
 form(base,0,2.201,0,.15,.254,.144,1.01);
 const face=group(o,0,2.466,.012);
 let r=variation*.04;
 let rings=[[.091,.097,-.237,.084],[.141,.144,-.17,.061],[.175,.175,-.04,.035],[.173,.168,.096,.012],[.154,.149,.175,.001],[.109,.111,.201,0]];
 let v=[],idx=[];for(let j=0;j<rings.length;j++){let [w,d,y,shift]=rings[j];for(let i=0;i<k;i++){let a=tau*i/k;v.push(w*sin(a),y,d*cos(a)+shift);let u=j*k+i,n=j*k+(i+1)%k;if(j)idx.push(u-k,n-k,u,n-k,n,u)}}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();m(face,g,clay(0xb68b66,{map:earthgrain,bumpMap:earthgrain,bumpScale:.001}));
 orb(dark,0,2.612,-.023,.184,.103,.182);
 orb(dark,.081,2.72,-.037,.084,.089,.092);
 form(armor,.081,2.71,-.037,.086,.036,.092,1);
 for(let a of [-1,1]){
 orb(base,.171*a,2.436,.014,.034,.063,.044);
 if(fine){
  let brow=orb(dark,.073*a,2.511,.186,.061,.009,.01);brow.rotation.z=a*.13;
  orb(armor,.071*a,2.474,.191,.037,.009,.008);
  orb(high,.071*a,2.486,.191,.043,.006,.013);
  let whisk=orb(dark,.049*a,2.348,.207,.061,.01,.015);whisk.rotation.z=-.23*a;
 }}
 if(fine){let nose=form(base,0,2.432,.203,.033,.136,.041,.38,7);nose.rotation.x=-.216;
 orb(base,0,2.311,.201,.057,.013,.017);orb(dark,0,2.239,.139,.068,.054,.046);
 for(let a=-4;a<5;a++)orb(armor,a*.032,2.61,.102,.019,.029,.031);
 }
 if(variation)rod(o,armor,[.475,.14,.538],[.475,3.22,.538],.019,6);
 return merge(o)
}
builds.army=()=>{
 const {s,cam}=world(0x281b17,.048,0x946343);
 const {K,H,B}=lighting(s,0xffda95,0xffcab0,3.32,1);K.position.set(8,7,2);H.intensity=.56;B.intensity=4.24;
 const floorM=clay(0x59311f,{map:rockgrain}),pave=clay(0x76452d,{map:earthgrain});
 box(s,floorM,0,-.27,-18,95,.45,78);
 for(let i=-5;i<=5;i++){box(s,pave,6.26*i,-.1,-18,5.24,.189,68);box(s,floorM,6.26*i+3.13,.06,-18,.75,.56,64)}
 let count=0,rest=0;const near=pile(s,soldier(1),35),ranks=pile(s,soldier(0,1),1100);
 let positions=[];for(let j=0;j<32;j++)for(let i=-16;i<=16;i++){
  let x=i*1.19+Math.sign(i)*floor((abs(i)+2)/5)*.33,z=-j*1.81;
  let detail=abs(i)<=3&&j<5;
  let k=detail?count++:rest++;
  let r=i===0&&j===0?0:R(-.12,.12),sc=i===0&&j===0?1:R(.92,1.05);
  positions.push([detail,k,x,z,r,sc])
 }
 for(let o of ranks.layers)o.count=rest;
 let shadow=cloth(s,unlit(0x100800,{map:glowtex,transparent:true,depthWrite:false,opacity:.94}),0,.006,0,3.03,2.12);s.remove(shadow);let shModel=new T.Group();unit.clone();let plane=new T.PlaneGeometry(3.52,2.75);plane.rotateX(-pi/2);m(shModel,plane,shadow.material);let shadows=pile(s,shModel,1056);
 let dust=flakes(s,7900,28,0xffdb8b,.095);
 let sun=glow(s,2,11,-36,75,31,0xffc476,.34);
 const screenwall=clay(0x331b18,{map:rockgrain});
 box(s,screenwall,0,4,-38,110,9,1);
 for(let i=-8;i<=8;i++){box(s,armorMat(),i*5.22,6,-33,1.2,24,1);box(s,screenwall,i*5.22,9,-33,3,2,2)}
 function armorMat(){return screenwall}
 return(t,l)=>{
  let v=sm(143,151,t),a=sm(150,162,t),e=sm(161,164,t);
  let i=0;
  for(let [detail,k,x,z,r,sc] of positions){
   let h=(abs(x)<.1&&z===0)?1:out(146.4+.214*abs(x)-.099*z,148.3+.214*abs(x)-.099*z,t);
   (detail?near:ranks).at(k,x,-(1-h)*3.42,z,r,sc);
   shadows.at(i++,x-.38,.012,z-.1,0,h)
  }
  near.done();ranks.done();shadows.done();
  dust.position.z=-8;dust.rotation.y=l*.013;
  s.fog.density=.047-.017*a;sun.position.x=5+sin(l*.2)*5;
  aim(cam,-1.22+v*2.11+a*10.6,2.55-v*.72+a*15.2+e*14,2.05+2.27*v+7.7*a,-.47-v*.71+3.38*a,2.28-v*.63-2.19*a,-.1-13.8*a,.026*sin(t*.44)-e*.33,39+12*a);
  renderer.render(s,cam)
 }
};

builds.silk=()=>{
 let {s,cam}=world(0x160611,.026,0x190910);lighting(s,0xffe7cb,0xfff5dd,2.68);
 const silkworm=group(s,2.4,.35,0),fiberMat=clay(0xfff1c7,{map:rockgrain,bumpMap:rockgrain,bumpScale:.01});
 oval(silkworm,fiberMat,0,0,0,.92,1.34,.9);
 for(let i=0;i<130;i++){
  const a=R(0,tau);let points=[];
  for(let j=0;j<74;j++){let u=j/73*tau;
   points.push(V(.934*sin(u)*cos(a+.51*sin(u*4)),1.36*cos(u),.932*sin(u)*sin(a+.51*sin(u*4))))}
  ribbon(silkworm,points,0xffd684,.49)
 }
 let groupA=group(s),g=new T.BufferGeometry(),num=238,cols=152,verts=new Float32Array(num*cols*3),c=new Float32Array(num*cols*3),index=[];
 for(let j=0;j<num;j++){
  let col=C(j%25<3?0xffb348:j%15===0?0xfff8d6:0xb01415).multiplyScalar(R(.25,1.26));
  for(let k=0;k<cols;k++){let p=j*cols+k;col.toArray(c,p*3);if(k)index.push(p-1,p)}
 }
 g.setAttribute('position',new T.BufferAttribute(verts,3));g.setAttribute('color',new T.BufferAttribute(c,3));g.setIndex(index);
 let cords=put(groupA,new T.LineSegments(g,new T.LineBasicMaterial({transparent:true,opacity:.84,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending})));cords.frustumCulled=false;
 let pollen=flakes(s,3800,14,0xffc24a,.095);
 return(t,l)=>{
 let p=sm(164,170,t),b=sm(169,177,t),e=sm(177,180,t);
 silkworm.rotation.y=l*.44;silkworm.rotation.z=-.49-.4*b;silkworm.scale.setScalar(max(.005,1-b));
 let i=0;
 for(let j=0;j<num;j++){
 let f=j/(num-1)-.5,a=j*1.781;
 for(let k=0;k<cols;k++){
  let u=k/(cols-1),spread=sm(0,.18,u)*(1-b)+b,x=2.48-18*u+7.3*b,v=.29*l+u*8+f*1.83;
  let s=.023+u*(1-b)*.32+6.3*b,twist=4.1*u+l*.56;
  verts[i++]=x+f*b*.97;verts[i++]=mix(.12,.16+.89*cos(v)+s*f*cos(twist)+.17*sin(a)*u*(1-b)-.87*(1-b)*sin(pi*u),spread);verts[i++]=mix(.12,.53+1.33*sin(v)+s*f*sin(twist)+.071*cos(a+3*u),spread)
 }}
 g.attributes.position.needsUpdate=true;
 groupA.position.x=-(1-p)*.13;groupA.scale.x=.99;cords.material.opacity=sm(164.22,166.8,t)*.84;groupA.position.y=0;groupA.rotation.z=.11*b;
 pollen.rotation.x=.059*l;
 aim(cam,.4-2.93*b,1.23-2*b,8.91-4*b-e*2,.2-3*b,0,0,-.08+.33*b-e*.55);
 renderer.render(s,cam)
 }
};
builds.desert=()=>{
 const {s,cam}=world(0x131832,.016,0x715443),sun=sky(s,0xff905a,0x121633,0xfff3d6,[.36,.16,-1],.041);
 const light=lighting(s,0xffab57,0x7188b7,2.62,-1);light.K.position.set(-16,4,-6);light.B.intensity=.78;
 let h=(x,z)=>.24*x*.12+1.17*sin(.23*x+.104*z+sin(.23*z))+.51*cos(.47*z+.21*x)+1.21*cos(z*.18-x*.083)+.11*sin(x*1.23-z*.67);
 hills(s,h,(x,y,z)=>C(0x502339).lerp(C(0xe78f51),cl(.52+y*.135+R(-.047,.047))),-86,86,-108,52,232,197);
 let tracks=[],nodes=[],vistas=[[-24,-25],[-13,-21],[-7,-9],[-2,-2],[5,0],[10,4],[14,13],[19,19],[-22,-7],[4,-22],[14,-11],[25,-6],[4,16],[-10,9],[-19,16],[26,8]];
 let stars=flakes(s,8900,78,0xffefce,.16);stars.position.y=29;
 let home=clay(0x834326),roof=clay(0x361c21);
 for(let [x,z] of vistas){
  let y=h(x,z);let p=group(s,x,y,z);
  for(let j=0;j<6;j++){let bx=R(-.89,.89),bz=R(-.89,.89),w=R(.24,.44),u=R(.29,.8);box(p,home,bx,.19,bz,w,u,w);cyl(p,roof,bx,.22+u*.5,bz,.02,w*.86,.19,4);box(p,litGold,bx,.29,bz+w*.51,.07,.13,.014)}
  glow(p,0,.65,0,4.36,4.51,0xff941a,.87);
  nodes.push(p)
 }
 for(let [i,j] of [[6,5],[5,4],[4,3],[3,2],[2,1],[1,0],[2,8],[8,0],[4,9],[9,1],[5,10],[10,11],[5,12],[12,13],[13,14],[7,6],[7,15],[11,15]]){
 let a=nodes[i].position,b=nodes[j].position;
 let path=[];for(let j=0;j<=90;j++){let u=j/90;let x=mix(a.x,b.x,u)+1.05*sin(u*pi),z=mix(a.z,b.z,u)+.56*sin(u*2*pi);path.push(V(x,h(x,z)+.29+1.64*sin(u*pi),z))}
 let ln=ribbon(s,path,0xffbc53,1);let g=glow(s,0,0,0,1.94,1.94,0xffc35a,1.2);tracks.push([ln,g,path])
 }
 return(t,l)=>{
 const q=sm(180,196,t),e=sm(197,200,t);
 for(let [i,[ln,g,path]] of tracks.entries()){let f=sm(180+i*.59,182.6+i*.59,t);ln.geometry.setDrawRange(0,Math.ceil(91*f));g.visible=f>0;
 g.position.copy(path[floor((f<1?f:frac((t-182.61-i*.59)/3.84))*90)])}
 for(let [i,p] of nodes.entries())p.scale.setScalar(.92+.1*sin(l*1.42+i));
 aim(cam,13-12*q,6.5+26*q,23+6*q,8-7*q,-.84+2.7*(1-q),-8,-.065-.23*e,49+6*q);
 sun.position.copy(cam.position);stars.rotation.z=l*.009;renderer.render(s,cam)
 }
};

let ctx,mixbus,echoGain,delayNode,wind,snd=false,trackNext=0,soundcursor=0,hr=null;
function audioOpen(){
 if(ctx){ctx.resume();return true}
 try{
  const A=window.AudioContext||window.webkitAudioContext;ctx=new A();hr=ctx.createGain();hr.gain.value=.76;
  const compressor=ctx.createDynamicsCompressor();compressor.threshold.value=-18;compressor.knee.value=17;hr.connect(compressor);compressor.connect(ctx.destination);
  wind=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);let d=wind.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
 }catch{return false}
 return true
}
function silence(){
 if(!ctx||!mixbus)return;
 let prev=hr.gain.value,old=mixbus,t=ctx.currentTime;old.gain.cancelScheduledValues(t);old.gain.setTargetAtTime(0,t,.055);setTimeout(()=>old.disconnect(),510);mixbus=null
}
function beginMusic(t){
 silence();if(!snd||!audioOpen())return;
 mixbus=ctx.createGain();mixbus.gain.value=.68;mixbus.connect(hr);
 delayNode=ctx.createDelay();delayNode.delayTime.value=.395;echoGain=ctx.createGain();echoGain.gain.value=.24;
 delayNode.connect(echoGain);echoGain.connect(delayNode);echoGain.connect(mixbus);trackNext=t;soundcursor=t-.071
}
function harmonic(f,v,a,d,at,send=0,fall=1){
 if(!mixbus)return;let o=ctx.createOscillator(),env=ctx.createGain();o.frequency.setValueAtTime(f,at);if(fall!==1)o.frequency.exponentialRampToValueAtTime(f*fall,at+d);
 env.gain.setValueAtTime(.00001,at);env.gain.exponentialRampToValueAtTime(v,at+a);env.gain.exponentialRampToValueAtTime(.00001,at+d+a);
 o.connect(env);env.connect(mixbus);if(send){let aux=ctx.createGain();aux.gain.value=send;env.connect(aux);aux.connect(delayNode)}
 o.start(at);o.stop(at+d+a+.02)
}
function airSound(t,f1,f2,a,d,v){
 if(!mixbus)return;
 let b=ctx.createBufferSource(),q=ctx.createBiquadFilter(),g=ctx.createGain();b.buffer=wind;b.loop=true;q.type='bandpass';q.Q.value=.87;
 q.frequency.setValueAtTime(f1,t);q.frequency.exponentialRampToValueAtTime(f2,t+a+d);g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);
 b.connect(q);q.connect(g);g.connect(mixbus);b.start(t);b.stop(t+a+d+.1)
}
function boom(t,v=.28){harmonic(123,v,.009,1.38,t,.41,.19);harmonic(61.8,v*.8,.012,2.1,t,.12,.56);airSound(t,470,66,.03,.62,.3)}
function pluck(t,f,v){
 for(let [a,b,d] of [[1,1,3.2],[2.003,.41,2.1],[3.01,.17,1.3],[4.011,.056,.8],[6.36,.038,.26]])harmonic(f*a,v*b,.007,d,t,.64,.995);
 airSound(t,2560,780,.002,.055,.017)
}
function bellTone(t,hi){
 const hz=hi?349.23:293.66;
 for(let [a,v,d] of [[1,.35,5.8],[1.005,.14,4.76],[1.983,.12,3.2],[2.684,.074,1.57],[3.561,.063,1.08],[4.38,.044,.74],[6.53,.014,.31]])harmonic(hz*a,v,.004,d,t,.82);
 airSound(t,1560,300,.006,.21,.071)
}
const effects=[
 [3.55,'click'],[5.65,'click'],[9.26,'drop'],[10.31,'water'],[30.75,'water'],[32.1,'deep'],[39.8,'click'],
 [49.08,'rush'],[56,'low'],[61,'high'],[69.6,'rush'],[76.83,'rush'],[85.48,'rush'],
 [99.2,'deep'],[105.34,'rush'],[106.55,'coin'],[113.4,'coin'],[120.5,'rush'],[122,'deep'],[142,'rush'],[143.4,'deep'],[148,'deep'],[151,'deep'],[155,'deep'],[163.47,'rush'],[179.6,'rush'],[197.91,'water'],[213.97,'drop'],[216.11,'click'],[219.66,'drop']
 ];
 for(let i=0;i<6;i++)effects.push([93.87+i*.88,'deep']);
 for(let i=0;i<9;i++)effects.push([40.1+i*.77,'click']);
 for(let i=0;i<20;i++)effects.push([217.29+i*.114,'keys']);
function syncAudio(t){
 if(!snd||!mixbus||!ctx)return;let at=ctx.currentTime+.018;
 for(let [s,k] of effects)if(soundcursor<s&&s<=t){
  if(k==='low'||k==='high')bellTone(at,k==='high');
  if(k==='keys'){airSound(at,2450+sin(s*37)*270,420,.001,.034,.112);harmonic(225+cos(s*41)*61,.035,.002,.038,at)}
  if(k==='click'){airSound(at,2200,750,.002,.076,.16);harmonic(512,.056,.001,.09,at)}
  if(k==='coin'){pluck(at,880,.09);pluck(at+.1,1318.51,.058);pluck(at+.18,1760,.032)}
  if(k==='deep')boom(at);
  if(k==='rush')airSound(at,239,1403,.51,1.21,.15);
  if(k==='drop'){harmonic(610,.23,.006,.33,at,.73,2.47);harmonic(328,.16,.024,.34,at,.32,2.71)}
  if(k==='water'){airSound(at,2790,175,.16,3.82,.24);boom(at,.195)}
 }
 soundcursor=t;
 if(t<trackNext)return;
 const sceneNo=chapter(t),f=[73.416,110,130.81,146.83,164.81,196,220,261.63,293.66,329.63,392,440,523.25,587.33];
 let beat=[1,.81,.88,1.06,.92,.51,.41,.67,.58,.44,.69,1.14][sceneNo];let n=floor((t-chapters[sceneNo][0])/beat+.1);trackNext=chapters[sceneNo][0]+(n+1)*beat;
 if(t<9||t>215)return;
 let motif=[[3,6,8,6],[8,6,5,6,3,4,3,1],[6,8,9,6],[1,3,6,1],[3,5,4,8,6,5,4,3],[3,3,6,3,5,6,8,6],[8,10,11,13,12,10,9,6],[3,5,6,8,9,11,10,8],[1,3,6,8,5,3,5,1],[13,11,8,10,9,6,8,5],[8,9,11,10,6,5,6,8],[8,6,5,6,3,4,3,1]][sceneNo];
 let freq=f[motif[n%motif.length]];
 if(n%4===0){let base=[0,0,0,0,1,0,0,1,0,0,0,0][sceneNo];
 harmonic(f[base],.094,.64,6.8,at,.21);harmonic(f[base]*1.5,.041,.72,5.6,at,.2);
 if(sceneNo===1||sceneNo===11)airSound(at,sceneNo===11?2440:590,730,.91,9.27,sceneNo===11?.084:.044)}
 if([5,7,8].includes(sceneNo)&&n%2===0){boom(at,n%4===0?.17:.078)}
 if(sceneNo===3||n%3&&[2,11].includes(sceneNo))return;
 if(n%4!==3||sceneNo===9)pluck(at,freq,n%4===0?.136:.077);
 if(n%8===0){harmonic(freq*.5,.064,.95,5,at,.5);harmonic(freq*.501,.044,.95,6.2,at,.57)}
}

let portalImg=null,frontRT=null,backRT=null;
function renderView(sc,t,l,rt){renderer.setRenderTarget(rt);scene(sc)(t,l);renderer.setRenderTarget(null)}
function initTargets(){
 if(frontRT&&frontRT.width===targetW&&frontRT.height===targetH)return;
 frontRT?.dispose();backRT?.dispose();
 frontRT=new T.WebGLRenderTarget(targetW,targetH,{depthBuffer:true});backRT=frontRT.clone();
}
const postS=new T.Scene(),postC=new T.OrthographicCamera(-1,1,1,-1,0,1),shader=new T.ShaderMaterial({
 uniforms:{front:{value:null},back:{value:null},p:{value:0},style:{value:0}},
 depthWrite:false,depthTest:false,
 vertexShader:`varying vec2 co;void main(){co=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 uniform sampler2D front,back;uniform float p,style;varying vec2 co;
 float hash(vec2 k){vec3 p3=fract(vec3(k.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise(vec2 k){vec2 f=fract(k),i=floor(k);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
 void main(){
 vec2 q=co,delta=vec2(0.);float w=sin(3.1415926*p);float bl=.046;
 float n=noise(q*12.)*.55+noise(q*28.)*.31+noise(q*64.)*.12+hash(gl_FragCoord.xy)*.02;
 float dist=.5,fade=0.;vec3 shine=vec3(.92,.54,.16);
 if(style<.5){
  vec2 vec=q-vec2(.45,.21);float d=length(vec*vec2(1.2,1.));float wave=sin(d*56.-p*28.);
  dist=.16+d*.75+(n-.5)*.11;
  delta=w*(vec*.072+.015*wave*normalize(vec));
  shine=vec3(.56,.67,.69);bl=.18;
 }else if(style<1.5){
  vec2 vec=q-vec2(.69,.5);float d=length(vec*vec2(1.78,1.));
  dist=d*.62+.05*n;delta=w*vec*.086;bl=.12;
 }else if(style<2.5){
  float i=floor(q.x*29.);float f=fract(q.x*29.);
  dist=.18+.29*q.x+.29*abs(f-.5)+.28*hash(vec2(i,2.))+.04*q.y;
  delta.y=w*pow(abs(f-.5),2.)*(mod(i,2.)-.5)*.87;bl=.016;
 }else if(style<3.5){
  vec2 vec=q-vec2(.68,.53);float r=length(vec);
  dist=.08+r+.16*(n-.5);
  delta=w*vec*.18;bl=.12;
 }else if(style<4.5){
  dist=.1+(1.-q.y)*.71+.073*sin(q.x*9.-q.y*3.)+.25*(n-.5);bl=.075;
  delta=vec2(.03,-.085)*w;
 }else{
  dist=.12+.67*q.x+.145*sin(q.y*4.+q.x*7.)+.076*sin(q.y*8.+q.x*12.)+.04*n;bl=.135;
  delta=.082*w*vec2(1.,sin(q.x*4.+q.y));
 }
 float th=mix(-.24,1.31,p);fade=smoothstep(dist-bl,dist+bl,th);
 vec3 a=texture2D(front,clamp(q+delta,0.,1.)).rgb;
 vec3 b=texture2D(back,clamp(q-delta*.6,0.,1.)).rgb;
 vec3 c=mix(a,b,fade)+shine*w*exp(-abs(th-dist)*50.)*.32;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});
m(postS,new T.PlaneGeometry(2,2),shader);
const transitions=[[32,0,1.28],[50,1,1.16],[70,2,1.19],[86,2,.94],[106,3,.96],[143,4,1.09],[164,5,1.16],[180,5,1.26],[200,0,1.25]];
function multiRender(v,z){
 if(v>=118&&v<122){initTargets();renderView('wall',122-(122-v)*.18,z,frontRT);portalImg=frontRT.texture;scene('coins')(v,z);return true}
 portalImg=null;
 for(let [at,style,d] of transitions)if(abs(v-at)<d){
  initTargets();let i=chapters.findIndex(k=>k[0]===at)-1;
  let before=scenes[i-1],after=scenes[i];
  renderView(before,min(v,at-.01),z,frontRT);renderView(after,max(at,v),z,backRT);
  shader.uniforms.front.value=frontRT.texture;shader.uniforms.back.value=backRT.texture;
  shader.uniforms.style.value=style;shader.uniforms.p.value=rm(at-d,at+d,v);
  renderer.render(postS,postC);return true
 }
 return false
}

const STOP=222,panel=$('panel'),controls=$('controls'),paper=$('paper'),title=$('title'),agenda=$('agenda'),cursor=$('cursor'),drop=$('inkdrop'),shock=$('shock'),copy=$('copy'),cut=$('cut'),dimmer=$('dimmer'),reprise=$('reprise'),items=Array.from(document.querySelectorAll('.item'));
let t=0,playing=false,started=false,wasPlaying=false,ended=false,autoHide=0,toastTimer=0,oldLine=null,chapterNo=-1,oldWorld='',last=0,local=0,prevPlay=false,detailsIndex=-1,frameRequest=null,manual=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const chapter=v=>chapters.findLastIndex(ch=>ch[0]<=v),time=v=>floor(v/60)+':'+String(floor(v)%60).padStart(2,'0');
const show=(el,yes,display='block')=>el.style.display=yes?display:'none';
function flash(str){$('toast').textContent=str;$('toast').style.opacity=1;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').style.opacity=0,1200)}
function wake(){stage.classList.remove('inactive');clearTimeout(autoHide);if(playing)autoHide=setTimeout(()=>{if(playing)stage.classList.add('inactive')},2280)}
function update(){
 $('audio').textContent=snd?'Ses açık':'Sessiz';$('play').textContent=playing?'Ⅱ':ended?'↻':'▶';$('play').setAttribute('aria-label',playing?'Duraklat':'Oynat');
 stage.classList.toggle('preroll',!started);
 show($('prompt'),!started,'flex');wake()
}
function jump(v,play=playing){
 started=true;t=cl(v/STOP)*STOP;ended=t>=STOP;playing=play&&!ended;extraStrikes=[-500,-500];needsPaint=true;last=performance.now();
 if(playing)beginMusic(t);else silence();update();draw(t,local);
}
function begin(sound){
 snd=sound&&audioOpen();jump(0,true)
}
function toggle(){
 if(!started||ended){begin(ended?snd:true);return}
 playing=!playing;if(playing)beginMusic(t);else silence();last=performance.now();update()
}
function step(dir){
 if(!started){begin(true);return}
 if(ended&&dir>0){begin(snd);return}
 let n=dir>0?steps.find(z=>z>t+.37):steps.slice().reverse().find(z=>z<t-1.4);
 if(n===undefined)n=dir>0?STOP:0;
 jump(playing?n:min(STOP,n+(n===0?0:(n===3.5?1.2:1.05))),playing)
}
function flipSound(){
 snd=!snd&&audioOpen();if(!snd)silence();else{beginMusic(t);if(!playing)pluck(ctx.currentTime+.05,440,.09)}update()
}
const excavation=document.createElement('div');
$('contour').before(excavation);
excavation.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0;background:center 76% / cover url('+media.army+')';
const finalText=reprise.querySelector('p'),openingText=title.querySelector('p').textContent,lastSentence=finalText.textContent;
function office(v){
 const closing=v>212,showPage=(v<11.38||closing);show(paper,showPage);
 let fade=sm(9.32,11.29,v),end=sm(213.65,216.21,v);
 if(!showPage){shock.style.opacity=0;drop.style.opacity=0}if(showPage){
  show(title,v<3.5);show(agenda,v>=3.5&&v<12);show(reprise,closing);
  $('page').textContent=closing?'1':v<3.5?'1':'2';
  let dropX=11.565+30.5*ease(5.62,7.94,v),dropY=37.21-11.38*sm(5.58,7.91,v)+37.86*rm(7.91,9.32,v)**2;
  let r=fade*104;
  const mask=closing?'radial-gradient(ellipse '+(end*112+.002)+'% '+(end*196+.002)+'% at 50% 75%,black 60%,transparent 79%)':v>=9.33?'radial-gradient(circle '+max(.01,r)+'cqw at 42% 63.7%,transparent 0%,transparent 84%,#000 85.3%)':'none';
  paper.style.maskImage=mask;
  const k=sm(4.32,5.64,v),fly=sm(5.67,6.32,v);
  let cx=mix(89,11.56,k)+30.45*ease(5.62,7.94,v),cy=mix(82,37.21,k)-11.38*sm(5.58,7.91,v);
  cursor.style.cssText='left:'+cx+'%;top:'+cy+'%;opacity:'+(sm(4.19,4.36,v)*(1-sm(7.79,8.43,v)))+';transform:scale('+(1-.21*sin(pi*rm(5.51,5.92,v)))+')';
  items.forEach((el,i)=>{let u=rm(6.17+i*.29,8.32+i*.25,v);el.style.transform='translateY('+(u*u*69)+'cqw) rotate('+(u*[14,-22,27][i])+'deg)'});
  agenda.querySelector('h2').style.transform='translateY('+(-31*rm(7.02,8.9,v)**2)+'cqw)';
  const falling=rm(7.91,9.32,v);
  drop.style.opacity=(v>=3.5&&v<9.39)?1:0;
  const diam=.89+fly*2.18+1.1*falling;
  drop.style.left=dropX+'%';drop.style.top=dropY+'%';drop.style.width=diam+'cqw';drop.style.height=diam+'cqw';
  drop.style.transform='translate(-50%,-50%) scaleY('+(1+falling*.47)+')';
  drop.style.borderRadius=(50-36*falling)+'% 50% 50% 50%';drop.style.backgroundColor=fly<.05?'#2d73bd':'';drop.style.backgroundImage=fly<.05?'none':'';
  const wet=rm(9.26,11.34,v);shock.style.opacity=(v>9.26&&v<11.36)?1-wet:0;
  shock.style.background='radial-gradient(ellipse '+max(.1,wet*109)+'% '+max(.05,wet*69)+'% at 42% 63.7%,transparent 77%,#6094b957 78%,transparent 80%,transparent 91%,#487ea7 93%,transparent 94.3%)';
  if(closing){
   reprise.style.opacity=sm(214.98,215.84,v);
   const drag=sm(216.11,216.91,v),seek=sm(215.32,216.09,v),write=v>=217.29;
   const phrase=write?lastSentence.slice(0,1+floor((v-217.29)/.114)):openingText;
   if(finalText.textContent!==phrase)finalText.textContent=phrase;
   finalText.classList.toggle('rewrite',write);
   finalText.style.backgroundSize=(write?0:drag*100)+'% 100%';
   finalText.style.borderColor=write&&v<220.46&&cos((v-219.6)*7)>-.86?'#704930':'transparent';
   if(!write){
    const w=finalText.offsetWidth/paper.offsetWidth*100;
    const x=mix(81,10.2+w,seek)-w*drag;
    cursor.style.cssText='left:'+x+'%;top:'+mix(81,51.3,seek)+'%;opacity:'+(sm(215.22,215.55,v)*(1-sm(217,217.28,v)));
   }
  }
 }
 show($('endBtns'),v>=219.75,'flex');$('endBtns').style.opacity=sm(219.75,220.35,v)
}
function copyAt(v){
 const a=lines.find(([a,b])=>a<=v&&v<b);
 if(a!==oldLine){
  if(a){
   copy.className=a[2];copy.dataset.time=a[0];
   copy.innerHTML='<div class="super">'+a[3]+'</div><h2>'+a[4]+'</h2><p>'+a[5]+'</p>';
   dimmer.style.background=a[0]===164.62?'linear-gradient(90deg,#0e070afc 0%,#0e070af0 31%,#0e070ab5 40%,transparent 55%)':a[2]==='l'?'linear-gradient(90deg,#090605f0 0%,#100a07c7 24%,transparent 64%)':a[2]==='r'?'linear-gradient(270deg,#0a0706ef 0%,#120c09be 30%,transparent 65%)':'linear-gradient(0deg,transparent 31%,#130a05b0 74%,#110b09ee 100%)';
  }
  show(copy,!!a);oldLine=a
 }
 const opacity=a?sm(a[0],a[0]+.52,v)*(1-sm(a[1]-.47,a[1],v)):0;
 dimmer.style.opacity=opacity;show($('bonus'),v>=55.72&&v<69,'flex');$('bonus').style.opacity=opacity;
 if(!a)return;copy.style.opacity=opacity;
 if(a[0]===93.3){let n=max(1,7-floor(max(0,(v-93.87)/.88+1)));let families=['','Yalnızca Qin kaldı','İki devlet kaldı','Üç devlet kaldı','Dört devlet kaldı','Beş devlet kaldı','Altı devlet kaldı','Yedi devlet'];let title=copy.querySelector('h2');if(title.textContent!==families[n])title.textContent=families[n]}
 if(a[0]===40){let name='TAKVİMİN '+(25+Math.round(9*sm(39,47,v)))+'. GÜNÜ';if(copy.firstChild.textContent!==name)copy.firstChild.textContent=name}
 let i=0;for(let el of copy.children){
  let p=out(a[0]+.115*i,a[0]+.84+.115*i,v);el.style.opacity=p;
  el.style.transform=reduce?'none':'translateY('+((1-p)*(1.03+i*.62)-sm(a[1]-.49,a[1],v)*.9)+'cqw)';i++
 }
}
function cuts(v){
 let opacity=0,c='#050504';
 for(let [at,color,d] of [[32,'#080806',1.39],[50,'#0a0e0e',1.08],[70,'#edba66',.55],[86,'#1c0e09',.57],[106,'#a63816',.54],[143,'#170e0b',.7],[164,'#fbe4b5',.61],[180,'#f8a450',.59],[200,'#160e12',1.62]]){
  if(abs(v-at)<d){opacity=1-sm(0,d,abs(v-at));c=color;break}
 }
 cut.style.opacity=reduce||!renderer?opacity:0;cut.style.background=c;
}
function draw(v,z){
 let index=chapter(v);
 if(chapterNo!==index){chapterNo=index;$('chapters').textContent=String(index+1).padStart(2,'0')+'  /  '+chapters[index][1]+'  ▴'}
 $('clock').textContent=time(v)+' / 3:42';$('seek').value=v;$('scrub').style.setProperty('--percent',v/STOP*100+'%');
 office(v);copyAt(v);cuts(v);
 if(v>156.25&&v<163.82&&renderer){
  excavation.style.opacity=sm(156.25,158.91,v)*(1-sm(163,163.82,v));
 }else if(excavation.style.opacity!=='0')excavation.style.opacity=0;
 if(v<8.8||v>=216.5){if(snd&&playing)syncAudio(v);return}
 let i=max(0,index-1),key=scenes[i];
 if(!renderer){const image=story[chapters[i+1][2]];$('fallback').style.backgroundImage='url('+media[image.art||image.id]+')';return}
 let T=v;
 if(reduce&&playing){T=({river:15,shell:v,bells:v,sages:v<77.4?74:81,states:v<93?91:101,coins:111,wall:136,army:v<150?146:158,silk:v<172?168:176,desert:196,rain:207})[key]||v}
 if(!reduce&&multiRender(v,z)){}else scene(key)(T,reduce?4:z);
 if(snd&&playing)syncAudio(v);
 oldWorld=key
}
window.renderAt=(key,v)=>{started=true;playing=false;update();stage.classList.add('inactive');draw(v,v)};
function tick(now){
 requestAnimationFrame(tick);
 if(document.hidden||panel.open)return;
 let delta=min(.18,max(0,(now-last)/1000));last=now;
 if(!playing&&!needsPaint)return;
 if(playing){t=min(STOP,t+delta);local+=delta;px+=(hoverX-px)*(1-exp(-delta*2));py+=(hoverY-py)*(1-exp(-delta*2))}
 needsPaint=false;draw(t,local);
 if(t>=STOP&&playing){playing=false;ended=true;silence();update()}
}
const pane=$('pane');
function refList(keys){return '<div class="sources">'+[...new Set(keys.split(' '))].map(key=>{const [org,title,url]=refs[key];return '<a href="'+url+'" rel="noopener noreferrer" target="_blank">'+org+' &nbsp; / &nbsp; '+title+' ↗</a>'}).join('')+'</div>'}
function art(i){let o=story[i];return '<img src="'+media[o.art||o.id]+'" alt="'+o.alt+'" draggable="false">'}
function openView(name,i=chapter(t)){
 if(!panel.open){wasPlaying=playing;playing=false;silence();panel.showModal()}
 const tabs='<div class="actions"><button data-view="menu">Bölümler</button><button data-view="notes">Sahne notu</button><button data-view="archive">Eserler ve ek okumalar</button><button data-view="sources">Kaynaklar</button></div>';
 let content='';
 if(name==='menu'||name==='archive'){
  let arch=name==='archive';
  content='<h2>'+(arch?'Eserler ve ek okumalar':'Bölümler')+'</h2><div class="catalogue">'+(arch?story:chapters).map((v,j)=>'<button '+(arch?'data-detail':'data-key')+'="'+j+'">'+art(arch?j:v[2])+'<span><b class="num">'+(arch?String(j+1).padStart(2,'0'):time(v[0]))+'</b>'+(arch?v.title:v[1])+'</span></button>').join('')+'</div><p class="tiny">'+(arch?'Bir başlığa dokunarak görseli, konuşmacı notunu ve kaynaklarını açabilirsiniz.':'Ok tuşları bir sonraki veya önceki anlatım adımına geçer. Boşluk tuşu gösterimi durdurur ve sürdürür. F tam ekranı, S sesi, N notları açar. Esc ile sunuma dönün.')+'</p>';
 }else if(name==='sources'){
  content='<h2>Kaynaklar</h2><p class="tiny">Anlatıma Nikita’nın The Last Boring Slide adlı çalışması ilham verdi. Üç boyutlu modeller ve sahneler bu sunum için hazırlandı. Çan sesleri ve müzik dijital olarak üretildi. Eser fotoğrafları ilgili müze ve fotoğrafçıların koleksiyonlarından, diğer arşiv görselleri ise ImageGen ile hazırlanan temsili illüstrasyonlardan oluşuyor.</p>'+refList('art states '+story.map(o=>o.src).join(' '))+'<p class="tiny">Three.js r160 (MIT) &nbsp; / &nbsp; Cormorant Garamond ve Ma Shan Zheng (SIL Open Font License 1.1)</p>'
 }else if(name==='photo'){content='<img id="bigImage" src="'+media[story[i].art||story[i].id]+'" alt="'+story[i].alt+'" data-detail="'+i+'">'}
 else{
  let deep=name==='detail',index=deep?i:chapters[i][2],o=story[index],src=deep?o.src:(chapters[i][3]||o.src);
  detailsIndex=index;
  content='<div class="pairs"><div><button data-photo="'+index+'">'+art(index)+'</button><div class="tiny">'+(o.art||o.id==='coin'?o.caption||o.alt:'Temsilî illüstrasyon')+'</div></div><div><h2>'+(deep?o.title:chapters[i][1])+'</h2><p>'+(deep?o.note:notes[i])+'</p>'+refList(src)+'</div></div>'
 }
 pane.innerHTML=tabs+content;panel.scrollTop=0;$('close').focus({preventScroll:true})
}
function closeView(){wasPlaying=false;panel.close()}
panel.onclose=()=>{playing=wasPlaying;last=performance.now();if(playing)beginMusic(t);update();needsPaint=true};
pane.onclick=e=>{let b=e.target.closest('button,img[data-detail]');if(!b)return;let d=b.dataset;
 if('detail'in d)openView('detail',+d.detail);if('photo'in d)openView('photo',+d.photo);
 if(d.view)openView(d.view);
 if('key'in d){wasPlaying=true;panel.close();jump(chapters[+d.key][0],true)}
};
$('close').onclick=()=>panel.close();
$('run').onclick=()=>begin(true);$('quiet').onclick=()=>begin(false);
$('again').onclick=()=>begin(snd);$('library').onclick=()=>openView('archive');
$('chapters').onclick=()=>openView('menu');$('book').onclick=()=>openView('notes');
$('play').onclick=toggle;$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);$('audio').onclick=flipSound;
for(let i=0;i<2;i++)$('tone'+i).onclick=()=>{
 if(!audioOpen())return;snd=true;if(!mixbus)beginMusic(t);
 extraStrikes[i]=t;bellTone(ctx.currentTime+.01,i);update();
 let b=$('tone'+i);b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),550)
};
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{flash('Tarayıcının tam ekran komutunu kullanın.')}}
$('fs').onclick=fullscreen;
$('seek').onpointerdown=()=>{prevPlay=playing;playing=false;silence()};
$('seek').oninput=e=>jump(+e.target.value,false);$('seek').onchange=e=>{jump(+e.target.value,prevPlay);prevPlay=false;e.target.blur()};
let swipe;
stage.onpointermove=e=>{wake();let r=stage.getBoundingClientRect();hoverX=2*(e.clientX-r.x)/r.width-1;hoverY=2*(e.clientY-r.y)/r.height-1};
stage.onpointerdown=e=>{wake();swipe=e.target.closest('button,nav')?null:[e.clientX,e.clientY]};
stage.onpointerup=e=>{if(!swipe||e.target.closest('button,nav'))return;let dx=e.clientX-swipe[0];swipe=null;if(!started)begin(true);else if(abs(dx)>45)step(dx<0?1:-1);else if(e.pointerType==='mouse')step(1)};
stage.onclick=e=>{e.target.closest('button')?.blur()};
document.onkeydown=e=>{
 if(panel.open||e.ctrlKey||e.altKey||e.metaKey)return;
 let key=e.key.toLowerCase();if((key==='enter'||key===' ')&&e.target.closest('button'))return;
 const map={arrowleft:()=>step(-1),arrowright:()=>step(1),arrowup:()=>step(-1),arrowdown:()=>step(1),pageup:()=>step(-1),pagedown:()=>step(1),enter:()=>step(1),' ':toggle,a:toggle,p:toggle,f:fullscreen,s:flipSound,n:()=>openView('notes'),m:()=>openView('menu'),home:()=>jump(0),end:()=>jump(STOP,false)};
 if(chapter(t)===3&&(key==='1'||key==='2'))$('tone'+(Number(key)-1)).click();
 if(map[key]){e.preventDefault();map[key]()}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden){silence();ctx?.suspend()}else{last=performance.now();if(playing&&snd){ctx?.resume();beginMusic(t)}}});
window.addEventListener('resize',()=>needsPaint=true);
photo('ping');photo('coin');update();draw(0,0);requestAnimationFrame(tick);
document.fonts.load('400 48px Brush').then(()=>document.fonts.load('500 32px CG')).then(()=>{
 if(!renderer){flash('WebGL kapalı. Görsel anlatım açıldı.');return}
 let order=['river','shell','bells','sages','states','coins','wall','army','silk','desert','rain'];function prepare(){if(!order.length)return;
 let k=order.shift();try{scene(k)}catch(e){console.error(e)}setTimeout(prepare,320)};setTimeout(prepare,130)
});

stage.classList.remove("loading");
