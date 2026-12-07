document.addEventListener("DOMContentLoaded", () => {

    const yurtVerileri = [
        {
            baslik: "TDV Ümraniye Kız Öğrenci Yurdu",
            kisaAciklama: "Kampüse yakın, yeşillikler içinde modern ve güvenli bir yaşam alanı.",
            gorsel: "../images/kiz-yurdu-gorsel.jpg",
            ozellikler: [
                "1, 3, 4 ve 6 kişilik banyolu standart ve tek kişilik suit oda seçenekleri",
                "7/24 güvenlik personeli, kameralar ve parmak izi okuma sistemiyle üst düzey güvenlik",
                "Odalarda kişisel çalışma masası, dolap ve mini buzdolabı standart donanım",
                "Her katta 4 adet etüt salonu, mescit, ütü ve valiz odaları",
                "9.000 m² peyzajlı bahçe, 2 adet basketbol/voleybol sahası ve yürüyüş parkuru",
                "MEB onaylı ücretsiz kurslar, sosyal seminerler ve oryantasyon gezileri"
            ]
        },
        {
            baslik: "TDV Elmalıkent Erkek Öğrenci Yurdu",
            kisaAciklama: "Öğrencilerin tüm temel barınma, akademik çalışma ve sosyal ihtiyaçlarına göre tasarlandı.",
            gorsel: "../images/erkek-yurdu-gorsel.jpg",
            ozellikler: [
                "Ergonomik tasarımlı, ferah ve aydınlık öğrenci odaları",
                "Kesintisiz sıcak su, yüksek hızlı Wi-Fi ve merkezi ısıtma sistemi",
                "Öğrencilerin sessiz bir ortamda ders çalışabileceği donanımlı etüt ve okuma salonları",
                "Ortak dinlenme alanları ve öğrenci etkileşimini artıran sosyal aktivite salonları",
                "Üniversite yerleşkelerine kolay ulaşım sağlayan merkezi güzergah avantajı",
                "Profesyonel temizlik hizmeti ve ücretli çamaşırhane imkânı"
            ]
        },
        {
            baslik: "Yemekhane ve Beslenme Hizmetleri",
            kisaAciklama: "Sağlıklı, hijyenik ve öğrenci bütçesini gözeten beslenme olanakları.",
            gorsel: "../images/yemekhane-gorsel.jpg",
            ozellikler: [
                "Hafta içi her gün sabah kahvaltısı ve akşam yemeği olmak üzere 2 öğün hizmet",
                "Hafta sonları ve resmi tatillerde geç kahvaltı (brunch) ve akşam yemeği servisi",
                "Diyetisyen kontrolünde hazırlanan sağlıklı, kalori dengeli ve çeşitli menüler",
                "Tam Burslu öğrencilere yurt ücretinde %30 indirim (Kahvaltı ve akşam yemeği dâhil)",
                "%50 İndirimli öğrencilere yurt ücretinde kontenjan dahilinde %15 indirim (Yemek hariç)",
                "Gençlik ve Spor Bakanlığı beslenme ve barınma yardımlarından faydalanma imkânı"
            ]
        }
    ];

    const konaklamaKapsayici = document.getElementById('konaklama-kapsayici');

    if (konaklamaKapsayici) {
        let htmlIcerik = `
            <section class="content-section" aria-labelledby="konaklama-baslik">
                <h2 id="konaklama-baslik">Yurt, Konaklama ve Beslenme İmkânları</h2>
                <p>İstanbul 29 Mayıs Üniversitesi öğrencileri, Türkiye Diyanet Vakfı (TDV) bünyesinde hizmet veren yüksek standartlı öğrenci konukevlerinde güvenli, huzurlu ve konforlu bir üniversite yaşamı deneyimler.</p>

                <div class="yurt-listesi">
        `;

        yurtVerileri.forEach((yurt, index) => {
            // Çift/Tek sayıya göre resim ve metnin yerini değiştiriyoruz (Şık bir çapraz tasarım)
            const rowDirection = index % 2 !== 0 ? 'reverse' : 'normal';

            htmlIcerik += `
                <div class="yurt-blok ${rowDirection}">
                    <div class="yurt-gorsel-alani" style="background-image: url('${yurt.gorsel}');" role="img" aria-label="${yurt.baslik} - görsel"></div>
                    <div class="yurt-metin-alani">
                        <h3>${yurt.baslik}</h3>
                        <p class="yurt-spot">${yurt.kisaAciklama}</p>
                        <ul class="yurt-ozellik-listesi">
            `;

            yurt.ozellikler.forEach(ozellik => {
                htmlIcerik += `<li><span class="liste-ikon" aria-hidden="true">✓</span> ${ozellik}</li>`;
            });

            htmlIcerik += `
                        </ul>
                    </div>
                </div>
            `;
        });

        htmlIcerik += `
                </div>
            </section>
        `;

        konaklamaKapsayici.innerHTML = htmlIcerik;
    }
});
