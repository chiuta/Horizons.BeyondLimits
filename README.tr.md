# Horizons. Beyond Limits

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.1 (önceki: v2.2.9) · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı (kaynaklar kademeli olarak ekleniyor) · **Çevrimdışı:** tam (ağ gerekmez)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Büyük Patlama'dan Evrenin sonuna kadar bir zaman haritası: 91 olay, 8 alan, 12 çağ.

**Canlı:** https://chiuta.github.io/Horizons.BeyondLimits/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Horizons. Beyond Limits, geçmiş hakkında makul bir kesinlikle bilinenleri geleceğe ilişkin öngörülerle birleştiren, her birinin kendi güven düzeyi bulunan tek dosyalık bir HTML uygulamasıdır. Ana haritanın yanı sıra alternatif dallar, 2B/3B bir zaman sarmalı ile Evrenin doğası, paradokslar ve Dünya dışı yaşam üzerine bölümler sunar; bunlar yanıt olarak değil, birbiriyle yarışan senaryolar olarak sunulur. Uygulama, İngilizce benzer bir proje olan futuretimeline.net'i ilan edilmiş örneği olarak belirtir; buradaki içerik özgündür.

## Özellikler

- **Değiştirilebilir ölçek ve kaynaklar (v2.1.0):** karşılaştırmalı zaman çizelgesi artık “yıl önce” ve “yıl sonra” eksenleri için **logaritmik ⇄ doğrusal** ölçek sunar (doğrusal ölçek, insanlık tarihinin neredeyse tamamının “şimdi”nin yanına nasıl sıkıştığını gösterir; görmek için yakınlaştırın; “Büyük Patlama'dan bu yana saniye” ekseni logaritmik kalır, çünkü doğrusal bir eksen 50 büyüklük mertebesini kapsardı). Olay kartları ve zaman çizelgesi ayrıntısı, yalnızca doğrulandıkları yerde **bibliyografik kaynakları** gösterir: **26 geçmiş olaydan 10'unun** kaynağı vardır (v2.2.0 bunu **26'dan 25'e** çıkarır: Guth 1981, Cyburt et al. 2016, Barkana & Loeb 2001, Rubin & Ford 1970 / Riess et al. 1998, Bromm & Larson 2004, Robertson et al. 2023, Burbidge et al. 1957, Gomes et al. 2005, Dodd et al. 2017, Zaremba-Niedzwiedzka et al. 2017, Mallick et al. 2016, Zeder 2011, Woods 2010, Allen 2009, Waters et al. 2016 + IUGS 2024; yalnızca “Bilimsel Devrim”in hâlâ doğrulanmış bir kaynağı yoktur); ilk 10 kaynak (Büyük Patlama ve CMB için Planck 2018, Güneş Sistemi için Bouvier & Wadhwa 2010, Ay'ı oluşturan çarpışma için Canup & Asphaug 2001, Büyük Oksidasyon için Lyons et al. 2014, Kambriyen için ICS çizelgesi, Kretase sonu yok oluşu için Renne et al. 2013, Homo sapiens için Hublin et al. 2017, NASA Apollo 11, Web için CERN). Diğer 16 geçmiş olayda “Kaynak henüz eklenmedi (doğrulanacak)” yazar; gelecek olayları öngörü/senaryodur ve kaynak satırı yoktur. Alıntılar düz metindir (bağlantı yok, hiçbir şey indirilmez).
- **Karşılaştırmalı zaman çizelgesi (v2.0.0):** tek bir logaritmik eksende üç zaman ölçeği (kozmik, jeolojik ve yaşam, insan); sürekli yakınlaştırma, sürükleyerek/klavyeyle kaydırma ve üç eksen: geçmiş (yıl önce), Büyük Patlama'dan bu yana (saniye) ve gelecek (yıl sonra). Konumlar haritanın olay verilerinden hesaplanır (yaklaşık); SVG dışa aktarma. Kullanıcı tanımlı olay koleksiyonları bu sürümün parçası değildir.
- Zaman haritası: 91 olay, 8 alan, 12 çağ; çağ seçimi ve ayrıntı kartları.
- Bir "🎲 Bana rastgele bir gelecek göster" düğmesi (rastgele bir gelecek).
- "Alternatif Dallar": alternatif yörüngeler, bazıları ana haritaya yeniden bağlanır.
- "Zaman Sarmalı": 2B veya 3B görünümde zaman sarmalı (sürükleme, yakınlaştırma, bir düğüme dokunma), "Görünümü sıfırla" ile birlikte.
- "Evrenin Doğası ve Amacı": filtreli olarak senaryolar, karşı senaryolar, senaryo olmayanlar ve imkânsızlıklar.
- "Paradokslar", "Dünya Dışı Yaşam ve Gelişmiş Uygarlıklar", "Tematik Rotalar" ve "Sözlük".
- **Markdown dışa aktarma:** "⬇ Haritayı dışa aktar (.md)" düğmesi (8 dile çevrilmiştir) 91 olayın tamamını, çağlara göre, geçerli dilde ve etkin alan filtresine uyarak indirir; sonunda spekülasyon uyarısı bulunur; dosya tarayıcıda yerel olarak oluşturulur. Olayların içeriği yalnızca Rumence ve İngilizce olarak vardır; diğer dillerde dosya, harita gibi Rumence metni korur.
- **Yazdırma:** yazdırma stil sayfaları (beyaz arka plan, siyah metin; gezinme çubuğu, denetimler ve yıldızlar olmadan; kartlar sayfalara bölünmez). Seçili çağ ile senaryolar, paradokslar ve sözlük bölümleri yazdırılır; haritanın tamamı için Markdown dışa aktarmayı kullanın.
- Kısayol: `/` odağı arama alanına taşır.
- Arama, açık/koyu tema (☀ düğmesi) ve 8 dilde bir arayüz: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.
- Dil menüsünde ve sekmelerde klavye ile gezinme (oklar, Home, End, Enter, Boşluk, Esc).

## Yeni özellikler (1.1.0)

- **CSV dışa aktarma** (Markdown dışa aktarmanın yanındaki "⬇ Haritayı dışa aktar (.csv)" düğmesi): aynı olaylar, Markdown dışa aktarmayla aynı sırada ve aynı alan filtresiyle, geçerli dilde; sütunlar: çağ, alan, tarih, güven, başlık, açıklama (başlık çevrilmiştir). BOM'lu UTF-8 (Excel/LibreOffice'te doğru açılır), virgül ayırıcı, `=`, `+`, `-` veya `@` ile başlayacak hücrelerin önüne kesme işareti eklenir (formül koruması). Olayların içeriği yalnızca Rumence ve İngilizce olarak vardır (Markdown'da olduğu gibi).
- **Kartlarda QR kodu** (olaylarda, dallarda ve senaryolarda ⧉ düğmesinin yanındaki ▦ düğmesi): kod, genel adresi (`https://chiuta.github.io/Horizons.BeyondLimits/` veya sayfa HTTPS üzerinden sunuluyorsa geçerli sayfanınki) ile uygulamanın açılışta çözümlediği kalıcı `#card-title` bağlantısını içerir (zaten mevcut). Adres ayrıca kopyalanabilir. Yerel olarak oluşturulur; yalnızca QR modülüyle görünür.
- **Yazım hatalarına toleranslı yerel arama** (ağ yok, fff-kit'in `search` modülü): tam eşleşme yoksa (mevcut alt dize araması değişmeden kalır), sözcüklere ve yazıma göre en fazla 6 yakın eşleşme gösterilir (BM25, sözcük biçimleri, eksik/yer değiştirmiş harfler); bunların tam eşleşme olmadığı açık bir notla belirtilir. Örn. "Big Bangul", "nucleosynthesys". Bu sözcüksel bir aramadır, anlamsal kavrama **değildir**: yazımca birbirine benzemeyen eş anlamlıları bulmaz. Dizin ilk gereksinimde oluşturulur (geçerli dile göre RO veya EN; FR/IT/ES/PT/DE'de içerik hâlâ Rumencedir).
- **Şeffaflık** (alt bilgideki sürüme basarak): ağ (0 harici istek), depolama (anahtar yok), SHA-256'lı dosya.
- Yazdırma: yeni düğmeler yazdırma stil sayfasında gizlenir.

Yeni metinler uygulamanın 8 dilindedir (RO, EN, FR, IT, ES, PT, DE, HU); FR/IT/ES/PT/DE/HU çevirileri makine tarafından üretilmiştir, **anadili konuşanlarca denetlenmemiştir**.

## "fff-kit" kiti

`index.html` içine yapıştırılan modüller: `core`, `label`, `bundle`, `qr`, `search` (uygulamanın üzerine yaklaşık 140 kB). Bunlar olmadan da uygulama aynı şekilde çalışır (test edildi), ancak QR düğmeleri ve yakın eşleşmeler olmaz; CSV dışa aktarma kalır.

## Testler

`node tests/fff-r8.test.mjs` (Playwright, ağ engelli; 36 denetim): CSV'nin mevcut Markdown dışa aktarmayla satır satır karşılaştırılması (başlıklar, açıklamalar, sıra, filtre), bağımsız bir CSV ayrıştırıcı, formül koruması, QR'nin geri çözülmesi ve adresinin yeni bir sayfada açılması (kart ekranda görünür), EN/DE'de yazım hatalı arama, anlamsız bir dizge (yanlış sonuç yok), 8 dil, axe-core 0 ihlal (açık/koyu, iletişim kutusu, yakın sonuçlar), 360 px, kit olmadan.

## Kullanım kılavuzu

1. Dil menüsünden dili seçin (English, Română vb.).
2. Başlamak için "Haritayı keşfet ↓" veya "🎲 Bana rastgele bir gelecek göster" düğmesine basın.
3. "Zamanın ölçeği"nden bir çağ seçin ve ayrıntılar için bir kart açın.
4. Bölümler arasında geçiş yapmak için "→ Zaman çizelgesi", "→ Alternatif Dallar", "→ 3B Sarmal", "→ Evrenin Doğası", "→ Paradokslar", "→ Dünya Dışı Yaşam", "→ Tematik Rotalar", "→ Sözlük" bağlantılarını kullanın.
5. Sarmalda 2B ile 3B arasında geçiş yapın; 3B'de sürükleyip yakınlaştırın, "Görünümü sıfırla" görünümü geri yükler.
6. Evren bölümünde Tümü / Senaryolar / Karşı senaryolar / Senaryo olmayanlar / İmkânsızlıklar ile filtreleyin.
7. Temayı ☀ / ☾ düğmesiyle değiştirin.
8. Menüler ve sekmeler: oklar, Home/End, etkinleştirmek için Enter veya Boşluk, kapatmak için Esc.

## Gizlilik ve ağ

- Sayfada bir CSP ilkesi vardır (`default-src 'none'`, betik yalnızca `sha256` karmasıyla izinli, betikler için `'unsafe-inline'` yok; satır içi stiller, `data:` görselleri); başka sunucularla bağlantı yoktur.
- Uygulama `localStorage`, `sessionStorage` veya IndexedDB kullanmaz ve ağ isteği yapmaz (`fetch`, CDN veya harici betik yok); dil ve tema seçimleri ziyaretler arasında saklanmaz.
- Yalnızca tıklamayla açılan, futuretimeline.net ve Buy Me a Coffee'ye giden bağlantılar içerir.

## Uyarı

Kurgu / spekülasyon: gelecek haritaları ekstrapolasyon ve spekülasyondur, doğrulanmış öngörüler değildir. Önümüzdeki on yıllara ilişkin öngörüler mevcut eğilimleri ekstrapole eder; bin yıllara ve uzak çağlara ilişkin olanlar spekülatiftir; Evrenin doğası ve Dünya dışı yaşam bölümleri birbiriyle yarışan açıklayıcı çerçeveler sunar (sınır fiziği, felsefe, teoloji, kurgu; “Karanlık Orman” bir bilimkurgu romanından gelir). Aynı beyan uygulamanın alt bilgisinde de yer alır. Eğitici/bilgilendirici içerik; başvuru niteliğindeki bilimsel kaynakların yerini tutmaz.

## Yerel / çevrimdışı kullanım

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet gerekmez. Depodaki `og-image*.png` görselleri yalnızca paylaşım önizlemeleri için kullanılır.

## Lisans

MIT — `LICENSE` dosyasına bakın. © 2026 Alexandru-Ionuț Chiuță (Alexio). Dosyaya dâhil edilen üçüncü taraf kitaplıkları kendi lisanslarını korur.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Horizons. Beyond Limits, Büyük Patlama'dan evrenin sonuna kadar tek dosyalık bir HTML zaman haritasıdır: 91 olay, 8 alan, 12 çağ, alternatif dallar, 2B/3B bir zaman sarmalı ile evrenin doğası, paradokslar ve Dünya dışı yaşam üzerine bölümler. 8 arayüz dili. Hiçbir şey depolamaz ve ağ isteği yapmaz; yalnızca futuretimeline.net'e (ilan edilen örneği) ve Buy Me a Coffee'ye bağlantı verir.

## Denetim

Denetim: 2026-10-10 — "ağ yok / depolama yok" beyanı doğrulandı (0 `fetch`/XHR/WebSocket, 0 `localStorage`; tek URL'ler `<a>` bağlantıları ve OG meta etiketleridir). Özellikle açık temada (çağ vurguları, ikincil metin) renk karşıtlığı düzeltildi; her iki temada, masaüstü ve mobilde axe ile doğrulandı. Lisans hâlâ bildirilmemiş durumdadır.

## Geçmiş / Değişiklik günlüğü

### 1.3.6 — 2026-10-23

- fff-kit 1.2.0 denetimi: i18n-eşlik uyarısı yanlış pozitiftir (anahtarlar çalışma zamanında tamamlanır); `fff.config.json` içinde gerekçeli bir istisna olarak belgelendi. İşlevsel değişiklik yok.

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Dokunma hedefleri/metin uygulamada düzeltildi.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gasbına karşı koruma.

### 1.3.2 — 2026-10-22
- Mobil: metin en az 12 px'tir; dar ekranlarda düğmeler ve alanlar daha büyük dokunma hedeflerine sahiptir.

- **19 Ekim 2026 (v1.2.0)** — yeni: "Ay'daki ilk insanlar" kartında (Apollo 11), "↗ TerRa" bağlantısı Dünya'nın 20 Temmuz 1969, 20:17:40 UTC anındaki 2B haritasını açar (7 dil).

- **14 Ekim 2026 (v1.1.0)** — yeni: CSV dışa aktarma, kartlarda QR kodu, yazım hatalarına toleranslı yerel arama, "Şeffaflık" penceresi (fff-kit: core, label, bundle, qr, search); `tests/fff-r8.test.mjs`. CSP: betik karması yeniden hesaplandı.

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- **11 Ekim 2026** (7. tur) — kopyalama düğmelerinin dokunma hedefi en az 28×28 px'tir (önceden 18×14; 360 px'te 24 px'in altında 104 hedef); "Bana rastgele bir gelecek göster" (ve bağlantılardan atlamalar) seçilen kartı daha güçlü ve daha uzun süre (3,6 sn) vurgular ve odağı ona taşır; sarmal göstergesinin asgari yüksekliği 28 px'tir; 0 hata, 1280×800 ve 360×740'ta axe 0 ihlal.
- **11 Ekim 2026** — haritanın Markdown dışa aktarması (alana göre filtrelenmiş, geçerli dilde), yazdırma stil sayfaları, arama için `/` kısayolu, betik için karmalı CSP (`script-src` içinde `'unsafe-inline'` yok); CSP etkinken test edildi (0 hata, 1280×800 ve 360×740'ta axe-core 0 ihlal).
- **11 Ekim 2026** — tarih etiketleri ("4,5 milyar yıl önce", "1 milyon yıl" vb.) artık 7 dilin tümünde yerelleştirilmiştir (önceden Rumence ve İngilizce arayüzde görünüyordu); ☰ menüsü dil/tema seçildikten sonra, aramada Enter'a basılınca, dışarı tıklanınca veya Esc ile kapanır; başarı bildirimleri ♥ düğmesinin üzerine taşındı, ikiyle sınırlandı, tıklamayla kapanır ve daha hızlıdır; senaryoların "durum" metni artık 360 px ekrandan taşmaz.
- Erişilebilirlik ve güvenlik: içerik tek bir `main` bölgesine sarıldı (tek bir banner), alt bilgi ve yardımcı paneller bölgelerin içindedir; bir CSP meta etiketi eklendi. axe-core: 1280×800 ve 360×740'ta 0 ihlal. Uygulamanın sürüm numarası yoktur.

1.1.0'daki yenilikler: zaman çizelgesinin CSV dışa aktarması (Markdown dışa aktarmayla aynı filtreler), her kartta kalıcı bağlantısına işaret eden bir QR kodu, yalnızca tam arama sonuç bulmadığında gösterilen yerel, yazım hatalarına toleranslı bir "yakın eşleşmeler" araması (sözcüksel, anlamsal değil) ve "Şeffaflık" iletişim kutusu. FR/IT/ES/PT/DE'deki makine çevirisi dizgeler anadili konuşanlarca denetlenmemiştir.
