# İstanbul 29 Mayıs Üniversitesi – Erişilebilir Web Sitesi

Bu proje, İstanbul 29 Mayıs Üniversitesi web sitesinin **herkes tarafından kullanılabilir** olacak biçimde
yeniden tasarlanmış bir örneğidir. Tasarım ve kodlama boyunca **WCAG 2.2 AA** başarı ölçütleri ve
**POUR** ilkeleri (Algılanabilir, Kullanılabilir, Anlaşılabilir, Sağlam) esas alınmıştır.

Site; görme, işitme, hareket ve bilişsel engeli olan kullanıcıların yanı sıra yalnızca klavye kullananlar,
ekran okuyucu kullananlar, yaşlı kullanıcılar ve mobil cihazdan girenler düşünülerek hazırlanmıştır.

> Son güncelleme: **6 Aralık 2026**

---

## İçindekiler

1. [Öne çıkan özellikler](#öne-çıkan-özellikler)
2. [Çalıştırma](#çalıştırma)
3. [Klasör yapısı](#klasör-yapısı)
4. [Sayfalar](#sayfalar)
5. [Her sayfada ortak bileşenler](#her-sayfada-ortak-bileşenler)
6. [Engelsiz Sürüm](#engelsiz-sürüm)
7. [Klavye ile kullanım](#klavye-ile-kullanım)
8. [Sesli komut](#sesli-komut)
9. [Özellikler ayrıntılı](#özellikler-ayrıntılı)
10. [WCAG 2.2 / POUR eşlemesi](#wcag-22--pour-eşlemesi)
11. [Test ve doğrulama](#test-ve-doğrulama)
12. [Veri kaynakları ve güncelleme](#veri-kaynakları-ve-güncelleme)
13. [Bilinen kısıtlar](#bilinen-kısıtlar)
14. [Sürüm notları](#sürüm-notları)

---

## Öne çıkan özellikler

- **Engelsiz Sürüm:** Tek düğmeyle (veya sesle) açılan siyah zemin / sarı yazı yüksek kontrast görünümü; tercih sayfalar arasında hatırlanır.
- **Sesli komut:** Türkçe konuşarak sayfa değiştirme, kaydırma, kütüphanede arama, yazı boyutu, görünüm değiştirme; tamamen tarayıcıda çalışır, sunucuya veri gitmez.
- **Tam klavye desteği:** “Ana içeriğe geç” bağlantısı, her öğede görünür odak halkası, pencerelerde odak tuzağı ve Esc ile kapatma.
- **Ders programları:** Öğrenciler için sınıf bazında, öğretim elemanları için kişi bazında haftalık program (resmî siteden alınan veriyle).
- **Akademik kadro:** 9 birim, 34 program, 406 öğretim elemanı; ada göre arama ve fakülte/bölüm seçimi.
- **Web Sitesi Tanıtımı videosu:** Kapatılabilir Türkçe altyazı, bölümlere atlama ve videonun tam metni.
- **Kütüphane:** Erişilebilir arama formu, sonuç sayısının ekran okuyucuya bildirilmesi, sesli komutla arama.
- **Haberler & Etkinlikler:** Ana sayfadaki her haber, etkinlik ve duyurunun ayrıntılı hâli tek sayfada.
- **Öğrenci Toplulukları:** SKS'nin 77 kulübü; arama, ilgi alanına göre süzme ve sayfa kaydırılırken yerinde kalan mobil uygulama QR alanı.
- **Mobil uyum:** 320 piksel genişliğe kadar yatay kaydırma olmadan kullanım (WCAG 1.4.10).

---

## Çalıştırma

1. Bilgisayarda **Node.js** kurulu olmalıdır (ilk çalıştırmada `http-server` paketi otomatik indirilir).
2. Proje klasöründeki **`baslat.bat`** dosyasına çift tıklayın.
3. Site `http://localhost:5500` adresinde açılır. Kapatmak için “Site Sunucusu” penceresini kapatın.

> Site `file:///` ile (HTML dosyasına çift tıklayarak) açılırsa **sesli komut çalışmaz** ve ekranda uyarı görünür;
> tarayıcılar mikrofonu yalnızca `localhost` veya `https` adreslerinde kullandırır. Diğer özellikler çalışır.

Önerilen tarayıcı: **Chrome** veya **Edge** (sesli komut için gerekli). Diğer tüm özellikler Firefox ve Safari'de de çalışır.

---

## Klasör yapısı

```
29mayis-erisilebilir/
├── index.html                      Ana sayfa
├── baslat.bat                      Yerel site sunucusunu başlatır
├── README.md                       Bu dosya
├── html/                           Alt sayfalar (14 sayfa)
├── css/
│   ├── css.css                     Ortak stiller (üst çubuk, menü, alt bilgi, Engelsiz Sürüm, odak halkası)
│   ├── ana-sayfa.css               Ana sayfa, ana görsel ve geçişi, haber kartları
│   ├── sesli-komut.css             Mikrofon düğmesi, durum balonu, yardım penceresi
│   ├── site-tanitim.css            Web Sitesi Tanıtımı düğmesi ve video penceresi
│   ├── akademik-takvim.css         Ortak pencere (modal) görünümü + akademik takvim
│   ├── akademik-kadro.css          Akademik kadro arama ve kişi kartları
│   ├── hoca-programi.css           Öğretim elemanı ders programı penceresi
│   ├── ogrenci.css                 Öğrenci sayfası, öğrenci ders programı, bilgi pencereleri
│   ├── ogrenci-topluluklari.css    Öğrenci Toplulukları sayfası ve sabit QR alanı
│   └── (sayfa adına göre)          kutuphane, haberler, iletisim, yemekhane, engelsiz-ogrenci-birimi
├── js/
│   ├── script.js                   Ortak davranışlar: A11yModal, Engelsiz Sürüm, menüler, hızlı erişim, duyurular
│   ├── sesli-komut.js              Sesli komut modülü (tüm sayfalarda)
│   ├── site-tanitim.js             Tanıtım videosu penceresi        ← site-tanitim-veri.js
│   ├── ders-programi.js            Öğrenci ders programı penceresi  ← ders-programi-veri.js
│   ├── hoca-programi.js            Öğretim elemanı ders programı    ← hoca-programi-veri.js
│   ├── akademik.js                 Akademik sayfası + kadro arama   ← akademik-kadro-veri.js
│   ├── akademik-takvim.js          Akademik takvim penceresi (ortak modül)
│   ├── portal-yemek.js             Alt bardaki Portal penceresi     ← yemek-listesi-veri.js
│   ├── ogrenci-topluluklari.js     Öğrenci Toplulukları sayfası     ← ogrenci-topluluklari-veri.js
│   ├── ana-sayfa.js, haberler.js   Ana sayfa ve haber sayfası       ← haber-veri.js
│   └── (sayfa adına göre)          kurumsal içerik dışındaki her alt sayfanın betiği
├── json/                           Eski haber/etkinlik/duyuru verisi (yedek)
└── images/                         Görseller, logo, tanıtım videoları, altyazı (.vtt), kapak görseli
```

`*-veri.js` dosyaları yalnızca veri içerir; içerik güncellemesi için kod değiştirmek gerekmez
(bkz. [Veri kaynakları ve güncelleme](#veri-kaynakları-ve-güncelleme)).

---

## Sayfalar

| Sayfa | Dosya | İçerik | Öne çıkan erişilebilirlik |
|---|---|---|---|
| Ana Sayfa | `index.html` | Ana görsel, hızlı bağlantılar, haberler, etkinlikler, duyurular | Duraklatılabilen ana görsel, `prefers-reduced-motion`, haber kartlarında tek ve anlamlı bağlantı |
| Kurumsal | `html/kurumsal.html` | Hakkımızda/Tarihçe, Sayılarla 29 Mayıs, Ayrıcalıklarımız | Başlık hiyerarşisi, sayıların metin olarak verilmesi |
| Akademik | `html/akademik.html` | Akademik birimler, **akademik kadro**, **öğretim elemanı ders programları**, akademik takvim | Arama + açılır listeler, canlı bölge duyuruları, erişilebilir pencereler |
| Araştırma | `html/arastirma.html` | Araştırma merkezleri, laboratuvarlar, projeler | Dekoratif simgeler `aria-hidden`, bölüm başlıkları |
| Öğrenci | `html/ogrenci.html` | Aday öğrenci, takvim ve programlar (**öğrenci ders programı**), öğrenci işleri, kampüs yaşamı (Erasmus, UZEM, kulüpler…) | Bilgi pencereleri, tablo semantiği, İngilizce ders adlarında `lang="en"` |
| Taban Puanlar | `html/taban-puanlar.html` | 2026 YKS taban puan, kontenjan ve sıralamalar | `caption`, `th scope` ile gerçek veri tablosu |
| Burs ve Ücretler | `html/burs-ve-ucretler.html` | 2026-2027 burs/indirim ve ücretler | Açılır bölümler (`details`), kontrastı düzeltilmiş rozetler |
| Uluslararası Kabul | `html/uluslararasi-kabul.html` | Başvuru ve kabul kriterleri, belgeler | Gereksiz `tabindex` kaldırıldı, açılır bölümler |
| Yurt ve Konaklama | `html/yurt-konaklama.html` | Yurt, konaklama ve beslenme imkânları | Görsellerde anlamlı alternatif metin |
| Öğrenci Toplulukları | `html/ogrenci-topluluklari.html` | SKS'nin 77 kulübü, katılım bilgisi, mobil uygulama QR alanı (Kampüs Yaşamı kartından açılır) | Arama ve alan seçimi `role="status"` ile duyurulur; QR için metin alternatifi |
| Yemekhane | `html/yemekhane.html` | Günün menüsü ve haftalık liste, kalori bilgisi | Gün düğmeleri `aria-pressed`, seçim `role="status"` ile duyurulur |
| Engelsiz Öğrenci Birimi | `html/engelsiz-ogrenci-birimi.html` | Birim, destekler, komisyon, mevzuat, iletişim | Liste semantiği, yeni sekme uyarıları, doğrudan e-posta/telefon bağlantıları |
| Kütüphane | `html/kutuphane.html` | Tanıtım, **kaynak arama**, hizmetler, iletişim | `role="search"`, sonuç sayısı `role="status"`, `<mark>` ile vurgu, sesli arama |
| Haberler & Etkinlikler | `html/haberler.html` | Ana sayfadaki kayıtların ayrıntılı hâli | Aç/kapa başlıklar (`aria-expanded`), ana sayfadan gelince ilgili kayıt açılır ve odaklanır |
| İletişim | `html/iletisim.html` | Adres ve harita, birimler, **ulaşım**, iletişim formu | Hata özeti + alan bazlı hata, `autocomplete`, harita için metin alternatifi |

---

## Her sayfada ortak bileşenler

- **Üst çubuk:** Logo, **Web Sitesi Tanıtımı**, **29 Mayıs Kimdir?**, 📍 iletişim menüsü ve **Engelsiz Sürüme Geç** düğmeleri. Üst çubuk ve ana menü her sayfada aynı sıradadır (WCAG 3.2.3).
- **“Ana içeriğe geç” bağlantısı:** İlk Tab'da görünür, menüleri atlayarak doğrudan `<main>`'e gider (WCAG 2.4.1).
- **Yer işaretleri (landmark):** `header`, `nav`, `main`, `footer`; menüde bulunulan sayfa `aria-current="page"` ile işaretlidir.
- **Yüzen düğmeler (sağ alt):** Yukarı çık, Engelsiz Sürüm ve **Hızlı Erişim** paneli. Panelde Genel / İdari / Öğrenci sekmeleri ARIA `tablist` desenindedir.
- **Alt bar:** Sistem bağlantıları ve **Portal** penceresi (kurum içi bağlantılar + haftalık yemek listesi).
- **`window.A11yModal` (script.js):** Bütün pencereler (video, takvim, ders programları, portal, hızlı erişim) aynı yöneticiyi kullanır: açılışta odağı içeri taşır, Tab'ı pencere içinde tutar, Esc ile kapatır, kapanınca odağı açan düğmeye geri verir (WCAG 2.1.2, 2.4.3).
- **Durum duyuruları:** Ortak `aria-live` bölgesi ile işlem sonuçları ekran okuyucuya bildirilir (WCAG 4.1.3).
- **Yeni sekme uyarısı:** `target="_blank"` bağlantılara otomatik olarak görünmez “(yeni sekmede açılır)” notu eklenir (WCAG 3.2.5).
- **Mobil menü:** ☰ düğmesi `aria-expanded` ve `aria-controls` taşır; açılınca odak ilk bağlantıya gider, Esc kapatır.

---

## Engelsiz Sürüm

- Üst çubuktaki **Engelsiz Sürüme Geç** düğmesi, sağ alttaki ♿ düğmesi veya “**engelsiz sürüme geç**” sesli komutuyla açılır.
- `body.engelsiz-mod` sınıfı ile bütün sayfa **siyah zemin – sarı yazı** görünüme geçer (sarı #FFFF00 / siyah #000000 ≈ 19.6:1 kontrast); alt bilgi ve gezinme bağlantıları altı çizili, odak halkaları kalın ve sarıdır.
- Ana görsel ve animasyonlar durur; görsellerin üzerine koyu bir katman gelir, böylece üstlerindeki yazılar okunur kalır.
- Tercih `localStorage('engelsizMod')` ile saklanır; diğer sayfalara geçince korunur.
- Düğme `aria-pressed` ile durumunu bildirir; mod değişince ekran okuyucuya “Engelsiz sürüm aktif edildi.” duyurulur.
- Her yeni bileşen (ders programları, video penceresi, kadro kartları…) Engelsiz Sürüm için ayrıca stillendirilmiştir.

---

## Klavye ile kullanım

| Tuş | İşlev |
|---|---|
| **Tab / Shift + Tab** | Sonraki / önceki bağlantı, düğme veya alan |
| **Enter** | Bağlantıyı açar, düğmeye basar, kütüphane aramasını başlatır |
| **Boşluk** | Düğmeye basar, onay kutusunu işaretler, video oynatır/duraklatır |
| **Esc** | Açık pencereyi, menüyü veya yardım penceresini kapatır; odak açan düğmeye döner |
| **Ok tuşları** | Hızlı erişim sekmeleri arasında geçiş; açılır listelerde seçim |
| **Home / End** | Hızlı erişimde ilk / son sekme |
| **Alt + V** | Sesli komutu başlatır |
| **Ctrl + + / Ctrl + −** | Tarayıcı yakınlaştırması (site %200'de bozulmadan çalışır) |

Önerilen deneme akışı: sayfayı açın → **Tab** (“Ana içeriğe geç”) → **Tab** ile üst çubuktaki düğmeler →
**Web Sitesi Tanıtımı** → **Esc** → **Alt + V** ile sesli komut.

---

## Sesli komut

Sesli komut hem **Standart** hem **Engelsiz Sürüm**'de çalışır. Sol alttaki **mikrofon düğmesine** basın veya
**Alt + V** kısayolunu kullanın, ardından komutu Türkçe söyleyin.

- Komutlar **tamamen tarayıcıda** tanınır; hiçbir sunucuya veya yapay zekâ hizmetine istek gönderilmez, API anahtarı gerekmez.
- Konuşma, tarayıcının Web Speech API'si ile (tr-TR) yazıya dökülür. **Chrome veya Edge** gerekir. Desteklemeyen tarayıcılarda (ör. Firefox) mikrofon düğmesi yerine Chrome/Edge öneren kısa bir not görünür.
- Söylenen metin yerel komut tablosunda (36 komut grubu, 200'e yakın ifade) **en uzun eşleşme** ile aranır; eylem ve hedef **beyaz liste** ile doğrulanır, listede olmayan hiçbir şey çalıştırılmaz.
- Listede olmayan bir komut söylenirse “komut anlaşılamadı” denir ve “yardım” önerilir.
- Her işlem hem sesli olarak (speechSynthesis) hem de ekran okuyucular için `aria-live` bölgesinde bildirilir.
- Mikrofon izni yalnızca düğmeye/kısayola basıldığında istenir; reddedilirse Türkçe açıklama gösterilir.
- Yazı boyutu ayarı (%100 – %200, 6 adım) sayfalar arasında korunur.

### Komut listesi

| Ne yapar | Örnek komut |
|---|---|
| Sayfaya gider | “Ana sayfaya git”, “Yemekhane”, “İletişim”, “Akademik”, “Akademik kadro”, “Araştırma”, “Burs ve ücretler”, “Engelsiz öğrenci birimi”, “Kurumsal”, “Kütüphane”, “Öğrenci”, “Taban puanlar”, “Uluslararası kabul”, “Yurt” |
| Kütüphanede örnek kaynak arar (her sayfadan) | “Yapay zekâ ara”, “Ara tarih”, “Kütüphanede iktisat bul” |
| Kütüphane arama sonuçlarını okur / temizler | “Sonuçları oku”, “Aramayı temizle” |
| Haberler & Etkinlikler sayfasına gider | “Haberler”, “Etkinlikler”, “Duyurular” |
| Akademik takvimi açar | “Akademik takvim” |
| Öğretim elemanı ders programlarını açar | “Hoca ders programı”, “Hocaların ders saatleri” |
| Web Sitesi Tanıtımı videosunu açar | “Tanıtım videosu”, “Site tanıtımı” |
| Kaydırır | “Aşağı”, “Yukarı”, “En üste”, “En alta” |
| Önceki sayfaya döner | “Geri git” |
| Sayfa adını / ana başlığı okur | “Neredeyim”, “Başlığı oku” |
| Yazı boyutunu değiştirir | “Yazıyı büyüt”, “Yazıyı küçült”, “Yazı boyutunu sıfırla” |
| Engelsiz Sürüm'ü açar / kapatır | “Engelsiz sürüme geç”, “Yüksek kontrast”, “Standart sürüme geç” |
| Konuşmayı durdurur | “Dur”, “Sus” |
| Komut listesini gösterir ve okur | “Yardım” |

---

## Özellikler ayrıntılı

### Ana sayfa
- Ana görsel 4 fotoğraf arasında geçer; duraklat düğmesi ve nokta düğmeleriyle kontrol edilir (WCAG 2.2.2).
- Görselin son 160 pikseli CSS maskesiyle sayfanın koyu zeminine doğru saydamlaşır; geniş ekranlarda da yanlarda kopukluk kalmaz.
- Haberler bölümü koyu zemin üzerinde köşeleri yuvarlatılmış bir kart olarak, ilk ekranın (100vh) 2rem altından başlar; ilk açılışta görünmez. Engelsiz Sürüm'de kartın çevresinde sarı çerçeve vardır.
- “29 Mayıs'ı keşfet” bağlantısı `#haberler` bölümüne iner.
- Eskiden görselin altında kendiliğinden kayan kart şeridi vardı; sayfayı sadeleştirmek ve hareketli içeriği azaltmak için kaldırıldı.

### Öğrenci ders programı (Öğrenci sayfası → Takvim ve Programlar → **Programları Aç**)
- Akış: **Fakülte / Yüksekokul → Bölüm → Sınıf** (radyo düğmeleri) → haftalık tablo.
- 7 birim, 29 program, 98 sınıf programı, 939 ders; ayrıca “Üniversite Ortak Seçmeli Dersler” açılır bölümü.
- Gerçek veri tablosu: görünmez `caption`, `th scope="col"`/`"row"`; boş hücreler ekran okuyucuya “ders yok” diye okunur.
- Yatay kaydırılan tablo alanı odaklanabilir ve etiketlidir (WCAG 2.1.1, 1.4.10); İngilizce ders adları `lang="en"` (WCAG 3.1.2).
- Son seçim tarayıcıda hatırlanır.

### Öğretim elemanı ders programı (Akademik sayfası → **Öğretim Elemanı Ders Programları**)
- 300 öğretim elemanı, haftada toplam 2.868 ders saati (lisans, ön lisans, yüksek lisans, doktora).
- **Öğretim elemanı ara:** Ad/soyadın iki harfi yazılınca sonuçlar kutunun hemen altında düğme olarak listelenir.
- Ya da **Fakülte → Bölüm → Öğretim elemanı** sırasıyla seçilir; tablo öğrenci programıyla aynı görünümdedir.
- Her derste kod, ad, derslik ve dersin verildiği program/sınıf; üstte bölüm, haftalık saat ve ders günleri özeti.
- Akademik kadrodaki 285 kişi kartında **🗓️ Ders programı** düğmesi bulunur; pencereyi doğrudan o kişiyle açar, kapanınca odak düğmeye döner.
- Kadro sayfasında yer almayan 15 kişi “Diğer öğretim elemanları” grubunda, ders verdikleri programa göre listelenir.

### Akademik kadro (Akademik sayfası → **Akademik Kadro**)
- 9 birim, 34 program, 406 kişi; unvan, doktora kurumu, e-posta, oda ve resmî profil bağlantısı.
- Ada göre arama (sonuçlar arama kutusunun altında) ya da fakülte → bölüm seçimi; yarı zamanlı öğretim elemanları ayrı listelenir.
- Sonuç sayıları `role="status"` ile bildirilir; Esc aramayı temizler.

### Öğrenci toplulukları (`html/ogrenci-topluluklari.html`)
- Yalnızca Öğrenci sayfasında Kampüs Yaşamı → **Öğrenci Toplulukları** kartındaki “Toplulukları İncele” bağlantısıyla açılan ayrı sayfa; menüde ve Hızlı Erişim'de yer almaz. Sayfanın başındaki “Kampüs Yaşamı'na Dön” bağlantısı geri götürür.
- SKS'nin 2026-2027 listesindeki 77 kulüp: ad, kuruluş yılı ve Instagram hesabı (yeni sekmede açılır uyarısıyla). Kulüpler sitede 8 ilgi alanına göre gruplanmıştır (resmî listede kategori yoktur).
- Ada göre arama (Türkçe karakter duyarsız) ve ilgi alanı seçimi; sonuç sayısı `role="status"` ile bildirilir, Esc aramayı temizler.
- Katılım adımları, SKS etkinlik takvimi, Instagram, Öğrenci Etkinlikleri Yönergesi, formlar ve e-posta bağlantıları.
- **Mobil uygulama QR alanı:** geniş ekranda sağda durur ve sayfa kaydırılırken yerinde kalır (`position: sticky`); 960 pikselin altında listenin üstüne geçer.
  - QR kodu eklemek için görseli `images/mobil-uygulama-qr.png` adıyla kaydetmek yeterli. Görsel yokken “QR kod buraya eklenecek” kutusu görünür.
  - `js/ogrenci-topluluklari-veri.js` içindeki `uygulama.baglanti` alanına uygulamanın adresi yazılırsa QR'ı okutamayanlar için “Uygulamayı aç” bağlantısı da çıkar (WCAG 1.1.1). Uygulamanın adı da aynı dosyadaki `uygulama.ad` alanındadır.
  - QR kod Engelsiz Sürüm'de de okunabilmesi için beyaz zemin üzerinde kalır.
  - QR görseli eklenene kadar tarayıcı konsolunda bu görsel için bir “404 bulunamadı” satırı görünür; görsel eklenince kaybolur.

### Akademik takvim
- Öğrenci ve Akademik sayfalarından açılan ortak pencere (`data-akademik-takvim`); tarihler tek dosyadan (`akademik-takvim.js`) güncellenir.

### Kütüphane
- İçerik HTML'de durur; JavaScript kapalıyken de bütün kayıtlar okunabilir.
- Arama odak/bağlam değiştirmez (WCAG 3.2.2); bulunan sözcükler yalnızca renkle değil `<mark>` ile vurgulanır (WCAG 1.4.1).
- Adres satırındaki `?q=` değeri açılışta aranır (başka sayfadan “… ara” sesli komutuyla gelindiğinde).

### Haberler & Etkinlikler
- Her kayıt bir `<article>`; başlığı aç/kapa düğmesi (`aria-expanded`).
- Ana sayfadaki kart bağlantıları `#haber-<id>`, `#etkinlik-<id>`, `#duyuru-<id>` ile gelir: ilgili kayıt açılır, ekrana kaydırılır ve odak başlığına taşınır.

### İletişim ve ulaşım
- Telefon ve e-postalar `tel:` / `mailto:` bağlantıları; harita `iframe`'inin başlığı var, adres ayrıca metin ve “Google Haritalar'da aç” bağlantısı olarak verilir (WCAG 1.1.1).
- Otobüs tablosundaki yıldız işaretleri anlamlı metne çevrildi (WCAG 1.3.1).
- Form: görünür etiketler, zorunlu alan işareti, gönderimde hata özeti + alan bazlı hata mesajları, `aria-invalid`, `aria-describedby`, `autocomplete` (WCAG 3.3.1, 3.3.2, 1.3.5).
- Harita çerçevesine klavyeyle gelindiğinde kapsayıcısında görünür odak halkası çıkar (WCAG 2.4.7).

### Web Sitesi Tanıtımı videosu
- Her sayfanın üst çubuğunda, “29 Mayıs Kimdir?” düğmesinin solunda; 4:55'lik videoyu pencerede açar.
- Video kendiliğinden başlamaz (WCAG 1.4.2); Türkçe altyazı varsayılan açık ve oynatıcıdaki CC düğmesiyle kapatılabilir (WCAG 1.2.2).
- 20 bölüm düğmesi ile istenen yere atlanır; oynayan bölüm `aria-current` ile işaretlenir.
- “Video metnini göster” altında konuşmanın tamamı bölüm başlıklarıyla metin olarak (WCAG 1.2.1, 1.2.8).
- `.vtt` dosyası yüklenemezse (ör. sunucusuz açılışta) altyazı betikten eklenir.

### Engelsiz Öğrenci Birimi
- Birim tanıtımı, sunulan destekler (engelsiz yerleşke, sınavlarda erişilebilirlik, danışmanlık…), komisyon, mevzuat ve iletişim.
- E-posta ve telefon doğrudan tıklanabilir; dış belgeler yeni sekme uyarısıyla.

### Yemekhane ve Portal
- Günün menüsü (bugün listede yoksa sıradaki gün) ve haftalık liste; gün düğmeleri `aria-pressed`.
- Hafta sonu açılışta “sıradaki günün menüsü gösteriliyor”, liste eskimişse “son yayımlanan liste gösteriliyor” notu çıkar; kullanıcı başka güne geçince not gizlenir.
- Alt bardaki **Portal** düğmesi aynı veriyi pencerede gösterir.

### Hızlı erişim kartları
- Destek ve Bilgi İşlem → İletişim formu; Erasmus, UZEM, Akademik Formlar → Öğrenci sayfasındaki ilgili bilgi pencereleri; Kulüpler → Kampüs yaşamı; Kütüphane → Kütüphane sayfası.
- Sitede karşılığı olmayanlar resmî adreslere gider (EBYS, İK, Kalite PDF, YÖKSİS akademik arama) ve “(yeni sekmede açılır)” uyarısı taşır.

---

## WCAG 2.2 / POUR eşlemesi

### 1. Algılanabilir

| Ölçüt | Sitedeki karşılığı |
|---|---|
| 1.1.1 Metin dışı içerik | Anlamlı görsellerde açıklayıcı `alt`; dekoratif görsel ve emoji simgeler `aria-hidden`; harita için metin adres |
| 1.2.1 / 1.2.8 Yalnızca ses-video / Medya alternatifi | Tanıtım videosunun tam metni (bölüm başlıklarıyla) pencerede |
| 1.2.2 Altyazılar | Tanıtım videosunda kapatılabilir Türkçe altyazı (`<track kind="captions">`); diğer videolarda açık altyazı |
| 1.2.5 Sesli betimleme | Site anlatımı ekranda yapılan işlemi sözle tarif eder |
| 1.3.1 Bilgi ve ilişkiler | Başlık hiyerarşisi, landmark'lar, liste/tablo semantiği, `caption` + `th scope`, `fieldset/legend` |
| 1.3.5 Girdi amacı | İletişim formunda `autocomplete` (ad, e-posta) |
| 1.4.1 Rengin kullanımı | Arama vurgusu `<mark>`; seçili sınıf düğmesinde ✓ işareti; durumlar metinle de belirtilir (ör. “Bugün” rozeti) |
| 1.4.2 Ses denetimi | Hiçbir video veya ses kendiliğinden başlamaz |
| 1.4.3 Kontrast (en az) | Beyaz yazıyla başarısız renkler koyulaştırıldı: #18a999 (2.9:1) → #0e7d6b (5.0:1), #f15b6d (3.3:1) → #c1324a (5.5:1), #777 (4.48:1) → #595959 (7.0:1); Engelsiz Sürüm siyah-sarı (19.6:1) |
| 1.4.4 Metni yeniden boyutlandırma | Göreli birimler; sesli komutla %200'e kadar büyütme; tarayıcı yakınlaştırması |
| 1.4.10 Yeniden akış | 320 px genişlikte 15 sayfanın hiçbirinde yatay kaydırma yok |
| 1.4.11 Metin dışı kontrast | İki renkli odak halkası her zeminde ≥ 3:1; form kenarlıkları koyu |

### 2. Kullanılabilir

| Ölçüt | Sitedeki karşılığı |
|---|---|
| 2.1.1 Klavye | Tüm işlevler klavyeyle; kaydırılan tablo alanları odaklanabilir |
| 2.1.2 Klavye tuzağı yok | Pencerelerde kontrollü odak döngüsü, Esc ile çıkış |
| 2.1.4 Tek karakterli kısayollar | Sesli komut kısayolu değiştirici tuşla (Alt + V) |
| 2.2.2 Durdur, duraklat, gizle | Ana sayfa görselinde duraklat düğmesi; fare/odak üzerindeyken durma; `prefers-reduced-motion` ve Engelsiz Sürüm'de hareket yok |
| 2.3.3 Etkileşimden kaynaklı animasyon | `prefers-reduced-motion: reduce` ile geçiş animasyonları kapanır |
| 2.4.1 Blokları atlama | “Ana içeriğe geç” bağlantısı |
| 2.4.2 Sayfa başlığı | Her sayfada “Sayfa – İstanbul 29 Mayıs Üniversitesi” |
| 2.4.3 Odak sırası | Görsel sırayla aynı DOM sırası; pencere kapanınca odak geri döner |
| 2.4.4 Bağlantı amacı | Anlamlı bağlantı metinleri; kart başına tek bağlantı |
| 2.4.6 Başlıklar ve etiketler | Açıklayıcı başlıklar ve görünür form etiketleri |
| 2.4.7 Görünür odak | Testte ~550 odaklanabilir öğenin tamamında görünür odak halkası |
| 2.5.3 Etiketteki ad | Erişilebilir adlar görünen yazıyla başlar (ör. “Ders programı: Prof. Dr. …”) |
| 2.5.8 Hedef boyutu (2.2) | Testte 15 sayfadaki bütün düğme ve bağımsız bağlantılar ≥ 24 px; pencerelerdeki düğmeler ≥ 44 px |

### 3. Anlaşılabilir

| Ölçüt | Sitedeki karşılığı |
|---|---|
| 3.1.1 Sayfanın dili | `<html lang="tr">` |
| 3.1.2 Bölümlerin dili | İngilizce ders adları ve İngilizce metinler `lang="en"` |
| 3.2.2 Girdi | Arama ve seçimler sayfa bağlamını değiştirmez |
| 3.2.3 Tutarlı gezinme | Üst çubuk, menü, hızlı erişim her sayfada aynı |
| 3.2.5 İstek üzerine değişiklik | Yeni sekmede açılan bağlantılar önceden belirtilir |
| 3.3.1 Hata tanımlama | İletişim formunda hata özeti ve alan bazlı hata metinleri |
| 3.3.2 Etiketler veya talimatlar | Görünür etiketler, zorunlu alan işareti, ipucu metinleri |

### 4. Sağlam

| Ölçüt | Sitedeki karşılığı |
|---|---|
| 4.1.2 Ad, rol, değer | Yerel HTML öğeleri; `aria-expanded`, `aria-pressed`, `aria-current`, `aria-haspopup`, `role="dialog"` + `aria-modal` |
| 4.1.3 Durum mesajları | Arama sonuçları, seçimler, mod değişikliği ve sesli komut sonuçları `role="status"` / `aria-live` ile |

---

## Test ve doğrulama

6 Aralık 2026'da yapılan son testler (Chrome, yerel sunucu):

| Test | Kapsam | Sonuç |
|---|---|---|
| axe-core otomatik tarama (WCAG 2.0/2.1/2.2 A ve AA kuralları) | 15 sayfa × 2 görünüm (Standart + Engelsiz) = 30 tarama | **0 ihlal** |
| Yeniden akış (320 px genişlik) | 15 sayfa | **Yatay kaydırma yok** |
| Klavye odağı (Tab ile sayfa sonuna kadar) | 15 sayfa × 2 görünüm, ~550 odaklanabilir öğe | **Tamamında görünür odak** |
| Pencere davranışı (açma, odak tuzağı, Esc, odağın geri dönmesi) | Tanıtım videosu, öğrenci ve öğretim elemanı ders programı, takvim, hızlı erişim | Geçti |
| Hedef boyutu (24 px) | 15 sayfadaki bütün düğme, alan ve bağımsız bağlantılar | **Küçük hedef yok** |
| JavaScript hataları | Bütün sayfalar | Betik hatası yok |

Bu son kontrol sırasında bulunan ve düzeltilen hatalar:
- Ana sayfadaki “29 Mayıs'ı keşfet” bağlantısı yanlış yazılmış bir kimliğe gidiyordu; düzeltildi ve erişilebilir adı görünen yazıyla eşleştirildi.
- Öğrenci sayfasındaki yeşil “Haftalık Ders Programları” kartında açıklama yazısı 4.4:1 kontrastta kalıyordu; 4.5:1'in üstüne çıkarıldı.
- Kütüphane arama kutusu 320 px genişlikte taşıyordu; düzeltildi.
- İletişim sayfasındaki haritaya klavyeyle gelindiğinde odak görünmüyordu; görünür odak halkası eklendi.

Otomatik araçlar erişilebilirlik sorunlarının ancak bir kısmını bulabilir. Gerçek ekran okuyucularla (NVDA, VoiceOver)
ve engelli kullanıcılarla yapılacak kullanıcı testleri önerilir.

---

## Veri kaynakları ve güncelleme

| Dosya | İçerik | Kaynak | Tarih |
|---|---|---|---|
| `js/ders-programi-veri.js` | Öğrenci ders programları (29 program, 939 ders) | 29mayis.edu.tr lisans ders programı | 14 Kasım 2026 |
| `js/hoca-programi-veri.js` | Öğretim elemanı ders programları (300 kişi) | 29mayis.edu.tr lisans, yüksek lisans, doktora ders programları + akademik kadro | 27 Kasım 2026 |
| `js/akademik-kadro-veri.js` | Akademik kadro (406 kişi) | 29mayis.edu.tr akademik kadro | 25 Kasım 2026 |
| `js/iletisim.js` | Adres, telefon, ulaşım, otobüs hatları | 29mayis.edu.tr iletişim ve ulaşım | 14 Kasım 2026 |
| `js/taban-puanlar.js` | 2026 YKS taban puan ve kontenjanlar | Resmî yerleştirme verileri | 2026 |
| `js/burs-ucretler.js` | Burs, indirim ve ücretler | 2026-2027 resmî ücret belgesi | 2026-2027 |
| `js/akademik-takvim.js` | Akademik takvim | 2026-2027 akademik takvim | 2026-2027 |
| `js/yemek-listesi-veri.js` | Haftalık yemek listesi | portal.29mayis.edu.tr haftalık yemek listesi | 7–11 Aralık 2026 |
| `js/ogrenci-topluluklari-veri.js` | Öğrenci kulüpleri (77) ve mobil uygulama QR ayarları | sks.29mayis.edu.tr öğrenci kulüpleri | 6 Aralık 2026 |
| `js/haber-veri.js` | Haber, etkinlik, duyuru | Tasarımı göstermek için hazırlanan içerik | — |
| `js/site-tanitim-veri.js` | Tanıtım videosu bölümleri, metni ve altyazısı | Proje videosu | 26 Kasım 2026 |

Güncelleme için yalnızca ilgili `*-veri.js` dosyası değiştirilir; sayfalar ve pencereler otomatik güncellenir.
Ders programları için resmî sitedeki not geçerlidir: **güncel program için Öğrenci Bilgi Sistemi esas alınır.**

---

## Bilinen kısıtlar

- Sesli komut tarayıcının konuşma tanıma özelliğine bağlıdır; Chrome ve Edge'de çalışır, Firefox'ta çalışmaz. Gürültülü ortamda tanıma doğruluğu düşebilir.
- Kütüphane araması, gerçek katalog yerine sayfadaki örnek kaynak listesinde çalışır.
- Haber içerikleri örnek veridir. Yemek listesi, ders programı, kadro ve iletişim verileri belirtilen tarihlerde resmî siteden alınmıştır; yemek listesi her hafta `js/yemek-listesi-veri.js` dosyasından güncellenir.
- Resmî ders programında 14 öğretim elemanı için aynı saatte farklı dersliklerde iki ders görünmektedir; site bunları kaynakta olduğu gibi gösterir.
- Tanıtım videosunun giriş ve kapanış bölümleri HeyGen ücretsiz planıyla üretildiği için filigranlıdır.
- Site statiktir; iletişim formu gönderimi gösterim amaçlıdır, bir sunucuya veri göndermez.

---

## Sürüm notları

**Aralık 2026**
- Öğretim elemanı ders programı: akademik kadroda birden çok birimde görünen 24 hocanın bölümü düzeltildi (ör. Hediye Gamze Türkmen → Yönetim Bilişim Sistemleri). Artık yarı zamanlı ders verdiği birim değil, kadrolu olduğu birim esas alınır; kadrolu kaydı yoksa en çok ders verdiği birim seçilir.
- Öğrenci Toplulukları sayfası (Kampüs Yaşamı kartından açılır): SKS'nin 77 kulübü, arama ve alan seçimi, kaydırılırken yerinde kalan mobil uygulama QR alanı.
- Yemekhane: portaldaki 7–11 Aralık 2026 listesi eklendi; eski liste için uyarı notu eklendi.
- Ana sayfa: kayan kart şeridi kaldırıldı; ana görselden Haberler'e yumuşak geçiş (koyu zemine kararan görsel + kart görünümlü Haberler bölümü, ilk ekranın altında).
- Son kontrolde bulunan 4 erişilebilirlik hatası düzeltildi (ana sayfa bağlantısı, kontrast, kütüphane taşması, harita odağı).
- Sesli “Yardım” özetine yeni komutlar eklendi.
- README baştan, ayrıntılı olarak yazıldı.

**Kasım 2026**
- Öğretim elemanı ders programları (Akademik sayfası) ve kadro kartlarında “Ders programı” düğmesi.
- Web Sitesi Tanıtımı düğmesi ve erişilebilir video penceresi (her sayfada).
- Akademik kadro: resmî siteden 406 kişi; ders programı tarzı fakülte/bölüm seçimi ve arama.
- Haberler & Etkinlikler sayfası; ana sayfa kartlarından ayrıntıya bağlantı.
- Kütüphane sayfası (önceden kırık bağlantıydı) ve sesli komutla arama.
- Sesli komut Standart Sürüm'e de getirildi.
- Hızlı erişimdeki çalışmayan kartlar (Destek, Erasmus, UZEM, YÖKSİS, Akademik Formlar…) düzeltildi.
- Ana sayfa bölüm başlıklarının okunurluğu artırıldı.
