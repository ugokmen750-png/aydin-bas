// Sitenin tüm içeriği. Kaynaklar: Spotify sanatçı sayfası (3QEAbhuAmO1qJut3lAHkgK),
// YouTube kanalı @Bydinbas (video açıklamalarındaki künyeler), Instagram @bydinbas ve @akustik_evim.
// Toplandığı tarih: 2026-12-21.

export const site = {
  ad: "Aydın Baş",
  unvan: "Müzisyen · Söz yazarı · Prodüktör",
  url: "https://ugokmen750-png.github.io/aydin-bas/", // kendi alan adı gelince değiştir (canonical, og:url, paylaşım görseli)
  aciklama:
    "Aydın Baş — 1987 Seydişehir doğumlu müzisyen, söz yazarı ve prodüktör. Bydin Sound ve Akustik Evim'in kurucusu. Şarkıları, yapımında yer aldığı eserler, klipler, canlı ve online dersler.",
};

export const linkler = {
  spotify: "https://open.spotify.com/artist/3QEAbhuAmO1qJut3lAHkgK",
  apple: "https://music.apple.com/tr/artist/ayd%C4%B1n-ba%C5%9F/1556068556",
  youtube: "https://www.youtube.com/@Bydinbas",
  instagram: "https://www.instagram.com/bydinbas/",
  akustikEvim: "https://www.instagram.com/akustik_evim/",
  dm: "https://ig.me/m/bydinbas",
  telefon: "+90 506 986 42 58",
  tel: "tel:+905069864258",
  whatsapp: "https://wa.me/905069864258",
};

const sp = (id) => `https://open.spotify.com/album/${id}`;
const spt = (id) => `https://open.spotify.com/track/${id}`;
const yt = (id) => `https://www.youtube.com/watch?v=${id}`;

// tur: album | ep | single ; enst: enstrümantal yayın
export const muzikler = [
  { ad: "Gelincik", tur: "single", yil: 2026, kapak: "gelincik", link: sp("0avaqWqHN80ZhqDp9NDHJr"), parca: ["Gelincik"] },
  { ad: "Frekans", tur: "album", yil: 2026, kapak: "frekans", link: sp("3dIJLqWnbyviS7yDN1VzKN"), enst: true,
    not: "Her parçası bir frekansa adanmış 12 parçalık hang drum albümü.",
    parca: ["Arınma 396 Hz", "Aidiyet 536 Hz", "Ruhsal Farkındalık 963 Hz", "Denge 693 Hz", "Dönüşüm 596 Hz", "Güven 555 Hz", "İfade 436 Hz", "İhtişam 622 Hz", "Kabul 936 Hz", "Kalp 369 Hz", "Sevgi 639 Hz", "Uyum 880 Hz"] },
  { ad: "Ay Özüm", alt: "Piyano & Vokal Versiyon", tur: "single", yil: 2026, kapak: "ay-ozum-piyano", link: sp("3gXKiaEZfsGGOOz186rv8D"), ile: "Mustafa Ersen", parca: ["Ay Özüm"] },
  { ad: "Ada Çayı", tur: "single", yil: 2026, kapak: "ada-cayi", link: sp("5tKPLmPlBpzGuYDJdSrVrD"), parca: ["Ada çayı"] },
  { ad: "Tütüm", tur: "single", yil: 2025, kapak: "tutum", link: sp("2vuCfLO1XNt1kSPVskt505"), klip: "kgP9J85z86w", parca: ["Tütüm"] },
  { ad: "Var Git Biraz da Sen Oyalan", tur: "single", yil: 2025, kapak: "var-git", link: sp("3o0ME0Qs9fVO7YtEUo8M3q"), parca: ["Var git biraz da sen oyalan"] },
  { ad: "Özlemek Sarılmak Kadar Kısa", tur: "single", yil: 2025, kapak: "ozlemek", link: sp("3OCFmKzjq5yw1wSAVF586V"), klip: "jfGaVCqs8ck", parca: ["Özlemek sarılmak kadar kısa"] },
  { ad: "Kekik", tur: "single", yil: 2025, kapak: "kekik", link: sp("26arNdrBfYLRF5x2qT1lTS"), klip: "V4QHjfFV6vU", parca: ["Kekik"] },
  { ad: "Yol", alt: "Biz Ney'iz", tur: "single", yil: 2025, kapak: "biz-neyiz-yol", link: spt("0JmSmT7CdLxplDpIh4fEc2"), ile: "Mutlu Keklik", enst: true, klip: "1fYymi10Lts", parca: ["Yol"] },
  { ad: "Hiç", alt: "Biz Ney'iz", tur: "single", yil: 2025, kapak: "biz-neyiz-hic", link: spt("2CgqAiKyfX68R3youiqZ56"), ile: "Mutlu Keklik", enst: true, klip: "Aml9hsDbr1I", parca: ["Hiç"] },
  { ad: "Laçın", tur: "single", yil: 2024, kapak: "lacin", link: sp("0La04llOUz1HRqCAAtY6Bg"), klip: "iSPQbIc07g8", not: "Bir Azerbaycan halk mahnısı; piyano ve vokal.", parca: ["Laçın"] },
  { ad: "Ardıç", tur: "single", yil: 2024, kapak: "ardic", link: sp("3EnuBx81HioEPToWtCtHM6"), parca: ["Ardıç"] },
  { ad: "Renkler", alt: "Bydın Sound", tur: "album", yil: 2024, kapak: "renkler", link: sp("5sPKsALRidJpemUeG0yzn0"), enst: true, klip: "PlFcQsgECxY",
    parca: ["Kırmızı", "Beyaz", "Siyah", "Turuncu", "Pembe", "Yeşil", "Mavi", "Sarı", "Mor"] },
  { ad: "Kalp Atışım", tur: "single", yil: 2024, kapak: "kalp-atisim", link: sp("0J0NmFtyc4Z9Enx54w30q9"), klip: "d7M1sQgb3D4", parca: ["Kalp atışım"] },
  { ad: "7 Gen", tur: "album", yil: 2024, kapak: "7-gen", link: sp("5wGuWobUIa9wa4xx3rsWnG"), enst: true, klip: "n6psWPyQ00o", not: "Haftanın yedi gününe yedi solo piyano.",
    parca: ["Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar", "Pazartesi"] },
  { ad: "5 Gen Nergis", tur: "single", yil: 2024, kapak: "5-gen-nergis", link: sp("0ne9LtI1Es1K9lbAjSCNG3"), klip: "uKrbufEiheo", parca: ["5 Gen Nergis"] },
  { ad: "6 Gen", tur: "ep", yil: 2023, kapak: "6-gen", link: sp("2DXKj4biAHezPcqM7zD4Kk"), enst: true, klip: "rSYuv3QkKMI", not: "Hang drum sesleri.",
    parca: ["Kalbin Kabı", "Nikbin", "Tahayyül", "Teberru", "Debdebe", "Furuat"] },
  { ad: "5 Gen Akustik", alt: "Nergis", tur: "single", yil: 2023, kapak: "5-gen-akustik", link: sp("3zsPlvS4tYOo6VyVEAYUnv"), klip: "EiUejr08-RY", parca: ["5 Gen (Akustik) Nergis"] },
  { ad: "Yonca", tur: "single", yil: 2022, kapak: "yonca", link: sp("4wGOGUUvoemDL5JTfTUX04"), parca: ["Yonca"] },
  { ad: "Coin Moin", tur: "single", yil: 2022, kapak: "coin-moin", link: sp("50U6fJwhZOweAmXAdA993X"), klip: "uYtPCr63tks", parca: ["Coin Moin"] },
  { ad: "Gençgen", tur: "album", yil: 2021, kapak: "gencgen", link: sp("1S48av5yVlIhhaegsplDQJ"), not: "2007–2016 arası yazdığı şarkıların toplandığı albüm.",
    parca: ["Ela", "Son Güvendiğim", "Rüya", "Kırık Ayna", "Halim", "Müsadenle", "S.G. versiyon", "Ya Rab", "Diyem", "Post", "Hayrane", "MiraYariM"] },
  { ad: "4 Gen", tur: "ep", yil: 2021, kapak: "4-gen", link: sp("04K2mAypFReakfUPaJEJ9I"), klip: "N71bYxniBz4",
    parca: ["Bundan Sonra Böyle", "Geç Kaldın", "Fazla Gurur", "Yaktım"] },
  { ad: "Üç Gen", tur: "single", yil: 2021, kapak: "uc-gen", link: sp("5nClUMtvH5tWk9FnKIteXs"), klip: "nOFDh8IQTLA", not: "ÜÇ-GEN projesinin ilk halkası.",
    parca: ["Haydar Haydar", "Kara Toprak", "Gel Gör Beni"] },
];

// Başkaları için söz / müzik / düzenleme (beat) yaptığı eserler. Künyeler YouTube açıklamalarından.
// kapak: Spotify kapağı (img/kapak) ya da YouTube karesi (img/yt). link Spotify yoksa YouTube.
export const yapimlar = [
  { sanatci: "Ayşegül Topaç", eser: "Sayfa 38", yil: 2022, rol: ["Söz", "Müzik", "Yapım"], kapak: "kapak/sayfa-38", link: sp("7nL9gjiDSYi1kqk7I0af9b"), spotify: true,
    not: "Şiir albümü. “Gurbet” ve “Son Fasıl” şarkılarının söz ve müziği; Bydin Sound etiketiyle." },
  { sanatci: "Ayşegül Topaç", eser: "Sayfa 39 · İzahat", yil: 2023, rol: ["Müzik"], kapak: "kapak/sayfa-39", link: sp("3c1NBWLk3Qb5AloTcFUIyw"), spotify: true,
    not: "Keman: Deniz Yazıcı. Bydin Sound 2023." },
  { sanatci: "Ayşegül Topaç", eser: "Sayfa 40 · Sabr", yil: null, rol: ["Müzik"], kapak: "kapak/sayfa-40", link: sp("0s3lirIlc6AQt4pvg9YZKz"), spotify: true,
    not: "Sayfa serisinin üçüncü şiir albümü." },
  { sanatci: "Ebrulimuharrem", eser: "Yağmur Yağar İnceden", yil: 2015, rol: ["Düzenleme"], kapak: "kapak/yagmur-yagar", link: sp("3yKpOnleiqTLxtGuhWF8ew"), spotify: true,
    not: "Funky arabesk yorum; Bydin Sound düzenlemesi. Remiksi 2017'de geldi." },
  { sanatci: "Emrah Güven", eser: "Sadakat", yil: 2014, rol: ["Söz", "Müzik"], kapak: "yt/be9rHvlOUl4", link: yt("be9rHvlOUl4") },
  { sanatci: "Emre Oral Burç", eser: "Meşakkat", yil: 2014, rol: ["Söz", "Müzik", "Düzenleme"], kapak: "yt/UapNC2gvmko", link: yt("UapNC2gvmko"),
    not: "Klasik gitar: Süha Doğan · Ney: Talay Doğan." },
  { sanatci: "Murat Maytahan", eser: "Almıyor Aklım", yil: 2014, rol: ["Söz", "Müzik", "Düzenleme"], kapak: "yt/8kS2rforHmU", link: yt("8kS2rforHmU") },
  { sanatci: "Murat Maytahan", eser: "Hasret Kaldım", yil: 2014, rol: ["Düzenleme", "Mix"], kapak: "yt/eaSKlsdRs-8", link: yt("eaSKlsdRs-8"),
    not: "Söz: İbrahim Tatlıses · Müzik: Sait Büyükçınar." },
  { sanatci: "Nuri Elçi", eser: "Yol Göster", yil: 2014, rol: ["Söz", "Müzik"], kapak: "yt/j2ikLcgZLK8", link: yt("j2ikLcgZLK8") },
  { sanatci: "Nuri Elçi", eser: "Aşk Makamı", yil: 2013, rol: ["Söz", "Müzik"], kapak: "yt/1U-xRSmI2Ms", link: yt("1U-xRSmI2Ms") },
  { sanatci: "Nuri Elçi", eser: "Bi Kalp", yil: 2020, rol: ["Söz", "Müzik", "Düzenleme"], kapak: "yt/KbOFmymMxXI", link: yt("KbOFmymMxXI") },
  { sanatci: "Nisan", eser: "Mazallah", yil: 2012, rol: ["Söz", "Müzik"], kapak: "yt/U-H3ziQl6No", link: yt("U-H3ziQl6No") },
  { sanatci: "Nisan feat. Aydın Baş", eser: "Tadımı Tuzumu", yil: 2012, rol: ["Söz", "Müzik"], kapak: "yt/TDRnNqMtG_k", link: yt("TDRnNqMtG_k") },
  { sanatci: "Güvenç Yıldırım", eser: "Ben Beni Özledim", yil: 2016, rol: ["Aranje"], kapak: "yt/m3Lqdusif1E", link: yt("m3Lqdusif1E") },
  { sanatci: "Popcu Ali", eser: "Mutlu musun · Piyano", yil: 2015, rol: ["Aranje", "Piyano"], kapak: "yt/LnUPLGREXzU", link: yt("LnUPLGREXzU") },
  { sanatci: "Sezen Aksu eseri", eser: "Bile Bile · Beat", yil: 2021, rol: ["Beat"], kapak: "yt/NCB7d74Qv2A", link: yt("NCB7d74Qv2A"),
    not: "Söyleyecekler için hazırlanan altyapı; istenen tonda gönderiliyor." },
  { sanatci: "Geniş Aile: Yapıştır", eser: "Film müziği", yil: 2015, rol: ["Düzenleme", "Gitar"], kapak: "yt/_2y18SO_UtA", link: yt("_2y18SO_UtA"),
    not: "Müzik: Alper Çakıcı · Düzenleme: Muharrem Karaer & Aydın Baş." },
];

// Klip kareleri (kendi kliplerinden alınmış durağan kareler)
export const kareler = [
  { src: "lacin-2", sarki: "Laçın", yil: 2024, yt: "iSPQbIc07g8" },
  { src: "ozlemek-2", sarki: "Özlemek Sarılmak Kadar Kısa", yil: 2025, yt: "jfGaVCqs8ck" },
  { src: "yaktim-1", sarki: "Yaktım", yil: 2021, yt: "N71bYxniBz4" },
  { src: "kalp-1", sarki: "Kalp Atışım", yil: 2024, yt: "d7M1sQgb3D4" },
  { src: "bizneyiz-1", sarki: "Biz Ney'iz · Yol", yil: 2025, yt: "1fYymi10Lts" },
  { src: "lacin-4", sarki: "Laçın", yil: 2024, yt: "iSPQbIc07g8" },
  { src: "ozlemek-3", sarki: "Özlemek Sarılmak Kadar Kısa", yil: 2025, yt: "jfGaVCqs8ck" },
  { src: "kalp-4", sarki: "Kalp Atışım", yil: 2024, yt: "d7M1sQgb3D4" },
  { src: "furuat", sarki: "Furuat", yil: 2023, yt: "AcLhfTcHtlQ" },
  { src: "yaktim-2", sarki: "Yaktım", yil: 2021, yt: "N71bYxniBz4" },
  { src: "kalp-5", sarki: "Kalp Atışım", yil: 2024, yt: "d7M1sQgb3D4" },
  { src: "ozlemek-4", sarki: "Özlemek Sarılmak Kadar Kısa", yil: 2025, yt: "jfGaVCqs8ck" },
];

export const klipler = [
  { yt: "iSPQbIc07g8", ad: "Laçın", yil: 2024, sure: "1:54" },
  { yt: "jfGaVCqs8ck", ad: "Özlemek Sarılmak Kadar Kısa", yil: 2025, sure: "3:41" },
  { yt: "d7M1sQgb3D4", ad: "Kalp Atışım", yil: 2024, sure: "3:35" },
  { yt: "N71bYxniBz4", ad: "Yaktım", yil: 2021, sure: "2:50" },
  { yt: "1fYymi10Lts", ad: "Biz Ney'iz · Yol", yil: 2025, sure: "2:51" },
  { yt: "cNzXtd9SS88", ad: "Bundan Sonra Böyle", yil: 2021, sure: "3:09" },
  { yt: "nOFDh8IQTLA", ad: "Gel Gör Beni", yil: 2021, sure: "3:38" },
  { yt: "C7nbfAVtMWs", ad: "Haydar Haydar", yil: 2021, sure: "3:26" },
  { yt: "Fw5_j2ghQps", ad: "Kara Toprak", yil: 2021, sure: "3:50" },
  { yt: "uYtPCr63tks", ad: "Coin Moin", yil: 2022, sure: "2:05" },
  { yt: "VhHzZArPPqI", ad: "Geç Kaldın · EbruliMuharrem", yil: 2022, sure: "2:58" },
  { yt: "AcLhfTcHtlQ", ad: "Furuat", yil: 2023, sure: "2:54" },
  { yt: "b5gzJfHNfV8", ad: "Nikbin", yil: 2023, sure: "2:57" },
  { yt: "uKrbufEiheo", ad: "Nergis", yil: 2024, sure: "2:20" },
  { yt: "Aml9hsDbr1I", ad: "Biz Ney'iz · Hiç", yil: 2025, sure: "3:33" },
  { yt: "n6psWPyQ00o", ad: "7 Gen · Solo Piyano", yil: 2024, sure: "23:05" },
];

// Dersler — Akustik Evim'in profilindeki hizmetlerden. Fiyat, gün ve adres kullanıcıdan gelecek.
export const dersler = {
  canli: {
    baslik: "Canlı Dersler",
    adres: "Seydişehir",
    ozet: "Akustik Evim stüdyosunda, birebir ve yüz yüze. Enstrüman elinde, kulak sahnede.",
    liste: [
      { ad: "Piyano", ikon: "piyano", seviye: "Başlangıç → İleri", metin: "Klasik altyapıdan pop eşliğe; nota, armoni ve kendi şarkını çalmak." },
      { ad: "Şan & Vokal", ikon: "mikrofon", seviye: "Her seviye", metin: "Nefes, rezonans, repertuvar. Stüdyoda kendi sesini kayıtta dinleyerek çalış." },
      { ad: "Gitar", ikon: "gitar", seviye: "Başlangıç → Orta", metin: "Klasik ve akustik gitar; akor, ritim kalıpları, şarkı eşlikleri." },
      { ad: "Hang Drum & Handpan", ikon: "hang", seviye: "Başlangıç", metin: "Ritim, dokunuş ve doğaçlama. Ders sırasında enstrüman stüdyoda hazır." },
      { ad: "Yetenek Sınavlarına Hazırlık", ikon: "nota", seviye: "Sınav dönemi", metin: "Konservatuvar ve güzel sanatlar sınavları için solfej, dikte, ritim ve şarkı." },
      { ad: "Vokal Kayıt Seansı", ikon: "dalga", seviye: "Proje", metin: "Şarkını stüdyoda kaydet; düzenleme, mix ve mastering ile birlikte." },
    ],
  },
  online: {
    baslik: "Online Dersler",
    ozet: "Nerede olursan ol; görüntülü, birebir ve ders sonrası kayıt dosyalarıyla.",
    liste: [
      { ad: "Online Piyano", ikon: "piyano", seviye: "Her seviye", metin: "Kamera açısı ve ekran paylaşımıyla adım adım; haftalık ödev parçaları." },
      { ad: "Vokal Teknik", ikon: "mikrofon", seviye: "Her seviye", metin: "Isınma rutinleri, entonasyon ve yorum. Ses kayıtlarına yazılı geri bildirim." },
      { ad: "Armoni & Müzik Teorisi", ikon: "nota", seviye: "Başlangıç → İleri", metin: "Akor yapıları, makam ve tonalite; duyduğunu kâğıda dökmek." },
      { ad: "Kulak Eğitimi", ikon: "kulak", seviye: "Her seviye", metin: "Aralık, akor ve ritim duyumu. Sınav öncesi yoğun program." },
      { ad: "Beat & Aranje", ikon: "dalga", seviye: "Orta", metin: "Fikirden altyapıya: DAW, enstrüman seçimi, düzenleme mantığı." },
      { ad: "Mix & Mastering", ikon: "kulaklik", seviye: "Orta → İleri", metin: "Kendi projen üzerinde; EQ, dinamik, alan ve yayın seviyesi." },
    ],
  },
};

// Satılık aletler — ŞİMDİLİK KATEGORİ. Gerçek ilan (fotoğraf, fiyat, durum) Aydın Baş'tan gelince doldurulacak.
export const satilik = [
  { ad: "Hang Drum / Handpan", ikon: "hang", metin: "Farklı dizilerde, akortlu ve bakımlı." },
  { ad: "Klasik & Akustik Gitar", ikon: "gitar", metin: "Ders ve sahne için ayarı yapılmış gitarlar." },
  { ad: "Klavye & Synthesizer", ikon: "piyano", metin: "Stüdyodan çıkan dijital piyano ve synth'ler." },
  { ad: "Kalimba", ikon: "kalimba", metin: "Yeni başlayanlar için tatlı bir ilk enstrüman." },
  { ad: "Ney & Nefesliler", ikon: "ney", metin: "Biz Ney'iz ekibinin önerdiği ölçülerde." },
  { ad: "Stüdyo Ekipmanı", ikon: "kulaklik", metin: "Mikrofon, kulaklık, ses kartı ve monitör." },
];

export const hakkinda = {
  paragraflar: [
    "1987'de Seydişehir'de doğdu. Sahneye köy düğünlerinde çıktı; hem solistti hem enstrüman çalıyordu. İlk stüdyo deneyimini 2002'de, Türk popüne yön veren isimlerden Ersay Üner ile yaşadı.",
    "Çocukluğundan beri peşinde olduğu müziği daha geniş bir bakışla kurmak için 2005'te Klasik Batı Müziği okudu; piyano ve armoni eğitimini Prof. Dr. Yusif Mirişli ile tamamladı.",
    "2010'da kendi stüdyosu Bydin Sound'u kurdu. Film, belgesel, reklam, popüler ve klasik müzik projelerine imza attı. 2014'te “Şükür Allaha” ile Londra'da yaşayan, funky arabesk yapan EbruliMuharrem'le tanıştı; yurt içinde ve dışında birlikte çalıştılar.",
    "2021'de ÜÇ-GEN'le başlayan kendi serisini 4 Gen, 5 Gen, 6 Gen, 7 Gen ve Gençgen ile sürdürüyor; 8 Gen yolda. Bugün Akustik Evim'de ders veriyor, kayıt alıyor, başkalarının şarkılarına söz, müzik ve düzenleme yazıyor. Kendini kısaca “music designer” diye tanımlıyor.",
  ],
  zaman: [
    { yil: "1987", metin: "Seydişehir'de doğdu." },
    { yil: "2002", metin: "Ersay Üner ile ilk stüdyo çalışması." },
    { yil: "2005", metin: "Klasik Batı Müziği; Prof. Dr. Yusif Mirişli ile piyano ve armoni." },
    { yil: "2010", metin: "Bydin Sound stüdyosu kuruldu." },
    { yil: "2014", metin: "EbruliMuharrem ile yurt içi ve yurt dışı projeler." },
    { yil: "2015", metin: "Geniş Aile: Yapıştır film müziğinde düzenleme ve gitarlar." },
    { yil: "2021", metin: "ÜÇ-GEN ile kendi serisi başladı; Gençgen ve 4 Gen." },
    { yil: "2022", metin: "Ayşegül Topaç'ın şiir albümü Sayfa 38'in yapımı." },
    { yil: "2024", metin: "7 Gen solo piyano, Renkler, Laçın, Kalp Atışım." },
    { yil: "2025", metin: "Mutlu Keklik ile Biz Ney'iz: Yol ve Hiç." },
    { yil: "2026", metin: "Frekans albümü; 8 Gen hazırlıkta." },
  ],
  sayilar: [
    { deger: 24, ek: "+", etiket: "yıl müzik" },
    { deger: 23, ek: "", etiket: "kendi yayını" },
    { deger: 29, ek: ",3 B", etiket: "Instagram takipçisi" },
    { deger: 300, ek: " B+", etiket: "YouTube izlenmesi" },
  ],
};
