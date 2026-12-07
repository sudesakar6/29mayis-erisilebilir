/* =========================================================
   HABER, ETKİNLİK VE DUYURU VERİLERİ (tek kaynak)
   Kullanan: js/ana-sayfa.js (ana sayfa özetleri)
             js/haberler.js  (html/haberler.html ayrıntılı sayfa)
   - "id" adres satırında kullanılır: html/haberler.html#haber-<id>,
     #etkinlik-<id>, #duyuru-<id>. Yalnızca küçük harf, rakam ve tire.
   - "resim" yolları site köküne göredir (sayfa kendi önekini ekler).
   - "icerik" paragraf dizisidir; "baglantilar" isteğe bağlıdır.
   - Metinler tasarım prototipi için hazırlanmış örnek içeriklerdir.
   ========================================================= */
window.HABER_VERI = {
    haberler: [
        {
            id: 'siber-nabiz',
            ana: true,
            resim: 'images/kampus-genel.jpg',
            resimAlt: 'Ümraniye yerleşkesinin dış görünümü',
            gun: '15', ay: 'Ekim', tarih: '15 Ekim 2026',
            kategori: 'AKADEMİK', kategoriRenk: 'red',
            baslik: 'Yapay Zeka Destekli Oltalama Analiz Platformu "Siber Nabız" Üniversitemizde Geliştirildi',
            ozet: 'Öğrencilerimiz tarafından kuluçka merkezinde geliştirilen ve siber güvenlik alanında yenilikçi çözümler sunan proje, ulusal yarışmalarda finale kalmayı başardı.',
            icerik: [
                'Üniversitemiz kuluçka merkezinde çalışmalarını sürdüren öğrenci ekibimiz, oltalama (phishing) saldırılarını yapay zekâ ile analiz eden "Siber Nabız" platformunu geliştirdi. Platform, şüpheli e-posta ve bağlantıları inceleyerek kullanıcıya risk düzeyini anlaşılır bir dille raporluyor.',
                'Sistem; bağlantı adreslerindeki taklit alan adlarını, sahte gönderici bilgilerini ve aciliyet hissi uyandıran ifadeleri birlikte değerlendiriyor. Her analizin sonunda kullanıcıya, mesajın neden şüpheli bulunduğunu adım adım açıklayan bir özet sunuluyor; böylece platform yalnızca uyarı vermekle kalmıyor, kullanıcıların farkındalığını da artırıyor.',
                'Proje, ulusal ölçekte düzenlenen öğrenci teknoloji yarışmalarında finale kalmaya hak kazandı. Ekip, önümüzdeki dönemde platformu üniversite personeline yönelik farkındalık eğitimlerinde de kullanmayı hedefliyor.',
                'Proje ekibine ve danışman öğretim üyelerimize başarılarından dolayı teşekkür ediyor, finaldeki yarışmalarında başarılar diliyoruz.'
            ]
        },
        {
            id: 'yayin-liderlik',
            resim: 'images/kampus-kutuphane.jpg',
            resimAlt: 'Kütüphanenin okuma salonu ve kitap rafları',
            gun: '18', ay: 'Ekim', tarih: '18 Ekim 2026',
            kategori: 'AKADEMİK', kategoriRenk: 'red',
            baslik: "Yüksek Etkili Yayın Yoğunluğunda Türkiye'de Lider",
            ozet: 'Öğretim üyesi başına düşen yüksek etkili yayın sayısında üniversitemiz, vakıf üniversiteleri arasında ilk sırada yer aldı.',
            icerik: [
                'Akademik performans göstergelerine göre üniversitemiz, öğretim üyesi başına düşen yüksek etkili yayın sayısında vakıf üniversiteleri arasında ilk sırada yer aldı.',
                'Değerlendirmede uluslararası indekslerde taranan dergilerdeki yayınlar, bu yayınlara yapılan atıflar ve disiplinler arası çalışmalar dikkate alındı. Sosyal bilimler, ilahiyat ve iktisat alanlarındaki yayınlar başarıya en çok katkı sağlayan alanlar oldu.',
                'Kütüphanemizin zengin ihtisas koleksiyonu ve araştırma desteği hizmetleri, bu başarının arkasındaki önemli etkenler arasında yer alıyor.'
            ],
            baglantilar: [{ metin: 'Kütüphane ve araştırma desteği', href: 'html/kutuphane.html' }]
        },
        {
            id: 'power-bi-rapor',
            resim: 'images/kampus-yesil.jpg',
            resimAlt: 'Yerleşkedeki yeşil alanlar ve yürüyüş yolları',
            gun: '17', ay: 'Ekim', tarih: '17 Ekim 2026',
            kategori: 'KAMPÜS', kategoriRenk: 'teal',
            baslik: 'Power BI ile Hazırlanan Yeni Kampüs Analiz Raporu Yayımlandı',
            ozet: 'Yemekhane, kütüphane ve ulaşım verilerinin bir araya getirildiği rapor, kampüs hizmetlerinin planlanmasına ışık tutuyor.',
            icerik: [
                'Kampüs hizmetlerine ait veriler, Power BI ile hazırlanan etkileşimli bir analiz raporunda bir araya getirildi. Raporda yemekhane yoğunluğu, kütüphane doluluk oranları ve servis kullanımı gibi göstergeler yer alıyor.',
                'Rapordan elde edilen bulgular doğrultusunda yemekhanenin yoğun saatlerinde ek servis hattı açılması ve kütüphane çalışma salonlarının sınav dönemlerinde daha uzun süre açık tutulması planlanıyor.',
                'Raporun öğrencilerle paylaşılan özet sürümünde, grafiklerin yanında metin açıklamalarına da yer verildi; böylece içerik ekran okuyucu kullanan öğrenciler için de erişilebilir hâle getirildi.'
            ]
        },
        {
            id: 'erasmus-dijital',
            resim: 'images/kampus-ogrenci.jpg',
            resimAlt: 'Yerleşkede birlikte yürüyen öğrenciler',
            gun: '15', ay: 'Ekim', tarih: '15 Ekim 2026',
            kategori: 'AKADEMİK', kategoriRenk: 'red',
            baslik: 'Dijital Dönüşümde Dev Erasmus+ Projesi',
            ozet: 'Avrupa’daki ortak üniversitelerle yürütülecek proje, dijital beceriler alanında öğrenci ve personel hareketliliğini destekleyecek.',
            icerik: [
                'Üniversitemizin ortak olduğu Erasmus+ projesi, yükseköğretimde dijital dönüşüm alanında Avrupa’daki üniversitelerle iş birliği yapılmasını amaçlıyor.',
                'Proje kapsamında öğrencilere veri okuryazarlığı, dijital içerik üretimi ve erişilebilir tasarım konularında kısa dönemli eğitim programları düzenlenecek; akademik ve idari personel için de deneyim paylaşımı ziyaretleri gerçekleştirilecek.',
                'Erasmus+ başvuru koşulları, hibe miktarları ve başvuru takvimi hakkında ayrıntılı bilgiye Öğrenci sayfasındaki Erasmus+ bölümünden ulaşabilirsiniz.'
            ],
            baglantilar: [{ metin: 'Erasmus+ başvuru bilgileri ve hibe miktarları', href: 'html/ogrenci.html#detay-erasmus' }]
        },
        {
            id: 'kritik-teknolojiler',
            resim: 'images/kampus-genel.jpg',
            resimAlt: 'Ümraniye yerleşkesinin dış görünümü',
            gun: '12', ay: 'Ekim', tarih: '12 Ekim 2026',
            kategori: 'AKADEMİK', kategoriRenk: 'red',
            baslik: 'Kritik Teknolojilerde İnsan Kaynağı Hamlesi',
            ozet: 'Yapay zekâ, siber güvenlik ve veri bilimi alanlarında yeni sertifika programları ve seçmeli dersler açılıyor.',
            icerik: [
                'Kritik teknolojiler alanında nitelikli insan kaynağı yetiştirmek amacıyla yapay zekâ, siber güvenlik ve veri bilimi alanlarında yeni sertifika programları hazırlandı.',
                'Programlar tüm bölümlerdeki öğrencilere açık olacak ve seçmeli ders olarak da alınabilecek. Derslerin bir bölümü uzaktan eğitimle, uygulamalı oturumlar ise bilişim laboratuvarında yürütülecek.',
                'Başvuru takvimi ve kontenjanlar, akademik takvimle birlikte Öğrenci İşleri Daire Başkanlığı tarafından duyurulacak.'
            ],
            baglantilar: [{ metin: 'Uzaktan eğitim bilgileri', href: 'html/ogrenci.html#detay-uzem' }]
        }
    ],

    etkinlikler: [
        {
            id: 'siber-guvenlik-zirvesi',
            gun: '20', ay: 'EKİM', tarih: '20 Ekim 2026',
            saat: '10:00', yer: 'Merkez Konferans Salonu',
            baslik: 'Siber Güvenlik Zirvesi',
            ozet: 'Kamu, özel sektör ve akademiden konuşmacıların katılımıyla siber tehditler ve korunma yolları ele alınacak.',
            icerik: [
                'Siber Güvenlik Zirvesi’nde güncel siber tehditler, oltalama saldırılarından korunma yolları ve kurumların güvenlik kültürü oluşturma deneyimleri ele alınacak.',
                'Program; açılış konuşmaları, iki panel ve öğrenci projelerinin tanıtıldığı bir sergi bölümünden oluşacak. Öğrencilerimizin geliştirdiği "Siber Nabız" platformu da sergide tanıtılacak.',
                'Etkinlik tüm öğrenci ve personelimize açıktır; katılım ücretsizdir. Salon tekerlekli sandalye ile erişilebilir durumdadır; işaret dili tercümanı talebi için etkinlikten en az üç gün önce Engelsiz Öğrenci Birimi ile iletişime geçebilirsiniz.'
            ],
            baglantilar: [{ metin: 'Engelsiz Öğrenci Birimi', href: 'html/engelsiz-ogrenci-birimi.html' }]
        },
        {
            id: 'ybs-kariyer-paneli',
            gun: '25', ay: 'EKİM', tarih: '25 Ekim 2026',
            saat: '14:30', yer: 'İİBF Seminer Salonu',
            baslik: 'Yönetim Bilişim Sistemleri Kariyer Paneli',
            ozet: 'Sektör temsilcileri, YBS mezunlarının kariyer seçeneklerini ve aranan yetkinlikleri anlatacak.',
            icerik: [
                'Yönetim Bilişim Sistemleri Kariyer Paneli’nde iş analistliği, veri analistliği, ürün yönetimi ve kurumsal yazılım danışmanlığı gibi kariyer yolları sektör temsilcileri tarafından anlatılacak.',
                'Panelin ikinci bölümünde öğrenciler; staj başvurusu, özgeçmiş hazırlama ve iş görüşmelerine hazırlık konularında konuşmacılara doğrudan soru sorabilecek.',
                'Etkinlik tüm bölümlerin öğrencilerine açıktır. Katılımcılara etkinlik sonunda katılım belgesi verilecektir.'
            ]
        },
        {
            id: 'dijital-urun-semineri',
            gun: '02', ay: 'KASIM', tarih: '2 Kasım 2026',
            saat: '13:00', yer: 'Bilişim Laboratuvarı',
            baslik: 'Dijital Ürün Yönetimi Semineri',
            ozet: 'Bir dijital ürünün fikir aşamasından yayına kadar nasıl yönetildiği uygulamalı örneklerle anlatılacak.',
            icerik: [
                'Dijital Ürün Yönetimi Semineri’nde bir ürünün fikir aşamasından yayına alınmasına kadar geçen süreç; kullanıcı araştırması, önceliklendirme ve ölçümleme başlıklarıyla uygulamalı olarak ele alınacak.',
                'Seminerde erişilebilir ürün tasarımına da yer verilecek; katılımcılar örnek bir arayüzü WCAG ilkelerine göre değerlendirme fırsatı bulacak.',
                'Laboratuvar kapasitesi 40 kişiyle sınırlıdır. Katılım için kendi dizüstü bilgisayarınızı getirmeniz önerilir.'
            ]
        }
    ],

    duyurular: [
        {
            id: 'guz-ders-kayitlari',
            gun: '16', ay: 'EKİM', tarih: '16 Ekim 2026',
            birim: 'Öğrenci İşleri Daire Başkanlığı',
            baslik: '2026-2027 Güz Yarıyılı Ders Kayıtları Başladı',
            ozet: 'Ders kayıtları Öğrenci Bilgi Sistemi üzerinden yapılmaktadır; danışman onayını takip etmeyi unutmayın.',
            icerik: [
                '2026-2027 Eğitim-Öğretim Yılı Güz Yarıyılı ders kayıtları Öğrenci Bilgi Sistemi (OBS) üzerinden başlamıştır.',
                'Öğrencilerimizin ders seçimlerini tamamladıktan sonra danışman onayını takip etmeleri gerekmektedir. Danışman onayı verilmeyen kayıtlar kesinleşmiş sayılmaz.',
                'Ders ekleme-bırakma tarihleri ve diğer önemli tarihler için akademik takvimi inceleyebilirsiniz. Kayıtla ilgili sorularınız için Öğrenci İşleri Daire Başkanlığı ile iletişime geçebilirsiniz.'
            ],
            baglantilar: [
                { metin: 'Öğrenci Bilgi Sistemi (OBS)', href: 'https://obs.29mayis.edu.tr/', dis: true },
                { metin: 'Akademik takvim', href: 'html/ogrenci.html' }
            ]
        },
        {
            id: 'cift-anadal-yandal',
            gun: '12', ay: 'EKİM', tarih: '12 Ekim 2026',
            birim: 'Öğrenci İşleri Daire Başkanlığı',
            baslik: 'Çift Anadal ve Yandal Başvuru Sonuçları İlanı',
            ozet: 'Başvuru sonuçları açıklandı; kazanan öğrencilerin kayıt işlemlerini belirtilen tarihler içinde tamamlaması gerekir.',
            icerik: [
                '2026-2027 Güz Yarıyılı çift anadal ve yandal programlarına yapılan başvuruların değerlendirme sonuçları açıklanmıştır. Sonuçlar Öğrenci Bilgi Sistemi’nde görüntülenebilir.',
                'Programa kabul edilen öğrencilerin kayıt işlemlerini ilan edilen tarihler içinde tamamlamaları gerekmektedir. Süresi içinde kayıt yaptırmayan öğrencilerin yerine yedek listeden sırasıyla öğrenci çağrılacaktır.',
                'Çift anadal ve yandal programlarına ilişkin koşullar ilgili yönergede yer almaktadır.'
            ],
            baglantilar: [
                { metin: 'Yönetmelik ve yönergeler', href: 'html/ogrenci.html#detay-yonetmelik' },
                { metin: 'Öğrenci Bilgi Sistemi (OBS)', href: 'https://obs.29mayis.edu.tr/', dis: true }
            ]
        },
        {
            id: 'erasmus-dil-sinavi',
            gun: '08', ay: 'EKİM', tarih: '8 Ekim 2026',
            birim: 'Uluslararası İlişkiler Koordinatörlüğü',
            baslik: 'Erasmus+ Yabancı Dil Sınavı (İngilizce) Duyurusu',
            ozet: 'Erasmus+ öğrenim ve staj hareketliliğine başvuracak öğrenciler için İngilizce yeterlik sınavı yapılacak.',
            icerik: [
                '2026 Proje Dönemi Erasmus+ öğrenim ve staj hareketliliğine başvurmak isteyen öğrenciler için Yabancı Diller Yüksekokulu tarafından İngilizce yeterlik sınavı düzenlenecektir.',
                'Başvuru için sınavdan en az 70 puan alınması gerekmektedir. Değerlendirmede akademik başarı ile dil puanı eşit ağırlıkta (%50 + %50) dikkate alınır.',
                'Engelli öğrencilerimiz, sınav sırasında ihtiyaç duydukları düzenlemeler (ek süre, büyük puntolu kâğıt vb.) için sınavdan önce Engelsiz Öğrenci Birimi’ne başvurabilir.'
            ],
            baglantilar: [
                { metin: 'Erasmus+ başvuru bilgileri ve hibe miktarları', href: 'html/ogrenci.html#detay-erasmus' },
                { metin: 'Engelsiz Öğrenci Birimi', href: 'html/engelsiz-ogrenci-birimi.html' }
            ]
        }
    ]
};
