document.addEventListener("DOMContentLoaded", () => {

    // 1. KABUL ŞARTLARI VERİLERİ
    const kabulVerileri = [
        {
            baslik: "Geçerli Uluslararası ve Ulusal Sınavlar",
            kriterler: [
                { ad: "TR-YÖS (Türkiye Yurt Dışından Öğrenci Kabul Sınavı)", puan: "Min. 300 / 500 Puan" },
                { ad: "SAT 1 (Scholastic Aptitude Test)", puan: "Min. 1000 Puan (Matematik min. 500)" },
                { ad: "ACT (American College Testing)", puan: "Min. 21 Puan" },
                { ad: "GCE (General Certificate of Education) A-Level", puan: "En az 2 derste A seviyesi" },
                { ad: "İstanbul 29 Mayıs Üniversitesi YÖS", puan: "Min. 50 / 100 Puan" }
            ]
        },
        {
            baslik: "Kabul Edilen Lise Diplomaları",
            kriterler: [
                { ad: "Lise Bitirme Not Ortalaması (Sınavı Olmayan Ülkeler İçin)", puan: "Min. 60 / 100 Ortalama" },
                { ad: "Uluslararası Bakalorya (IB)", puan: "Min. 28 Puan" },
                { ad: "Abitur Diploması (Almanya)", puan: "1 ile 4 Puan Arası (1 en yüksek)" },
                { ad: "Fransız Bakaloryası", puan: "Min. 12 / 20 Puan" },
                { ad: "Matura Diploması", puan: "1 ile 3 Puan Arası" }
            ]
        },
        {
            baslik: "Dil Yeterlilik Şartları",
            kriterler: [
                { ad: "Türkçe Programlar: TÖMER / Yunus Emre Enstitüsü", puan: "B2 veya C1 Seviyesi" },
                { ad: "İngilizce Programlar: TOEFL IBT (YÖK Onaylı)", puan: "Min. 75 Puan" },
                { ad: "İngilizce Programlar: PTE Academic", puan: "Min. 55 Puan" },
                { ad: "Arapça Programlar: İLİTAM / ARÖMER", puan: "Min. 70 Puan veya Muafiyet Sınavı" }
            ]
        }
    ];

    // 2. GEREKLİ BELGELER VERİSİ
    const belgeVerileri = [
        "Online Başvuru Formu (Sistem üzerinden doldurulmuş ve imzalanmış)",
        "Pasaportun kimlik bilgilerini içeren sayfasının fotokopisi",
        "Lise Diploması (Türkçe veya İngilizce tercümeli, Noter veya Konsolosluk onaylı)",
        "Resmi Not Dökümü / Transkript (Tercümeli ve onaylı)",
        "Lise Denklik Belgesi (T.C. Milli Eğitim Bakanlığı veya Türk Elçiliklerinden alınır)",
        "Varsa Sınav Sonuç Belgesi (TR-YÖS, SAT, ACT vb.)",
        "Varsa Dil Yeterlilik Belgesi (TÖMER, TOEFL vb.)",
        "2 Adet Biyometrik Fotoğraf"
    ];

    // 3. HTML'E BASMA
    const kapsayici = document.getElementById('uluslararasi-kapsayici');

    if (kapsayici) {

        // Akordeon Bölümü
        let htmlIcerik = `
            <section class="content-section" aria-labelledby="kabul-baslik">
                <h2 id="kabul-baslik">Başvuru ve Kabul Kriterleri</h2>
                <p>Üniversitemiz lisans ve ön lisans programlarına uluslararası öğrenci kontenjanından başvurabilmek için aşağıdaki sınav, diploma ve dil yeterlilik şartlarından uygun olanı sağlamanız gerekmektedir.</p>

                <div class="accordion-container">
        `;

        kabulVerileri.forEach((grup, gIndex) => {
            const panelId = `kabul-panel-${gIndex}`;
            htmlIcerik += `
                <details class="accordion-item">
                    <summary class="accordion-header" aria-controls="${panelId}">
                        <span class="fakulte-adi">${grup.baslik}</span>
                        <span class="accordion-icon" aria-hidden="true">▾</span>
                    </summary>
                    <div class="accordion-content" id="${panelId}">
                        <div class="fiyat-satirlari">
            `;

            grup.kriterler.forEach(kriter => {
                htmlIcerik += `
                            <div class="fiyat-satir">
                                <span>${kriter.ad}</span>
                                <strong>${kriter.puan}</strong>
                            </div>
                `;
            });

            htmlIcerik += `
                        </div>
                    </div>
                </details>
            `;
        });

        htmlIcerik += `
                </div>
            </section>
        `;

        // Belgeler Bölümü (Grid Kart Yapısı)
        // Not: Kartlar salt bilgilendirme amaçlı olduğundan gereksiz klavye durağı
        // oluşturan tabindex="0" kaldırıldı.
        htmlIcerik += `
            <section class="content-section" aria-labelledby="belge-baslik">
                <h2 id="belge-baslik">Kayıt İçin Gerekli Belgeler</h2>
                <p>Kabul mektubu aldıktan sonra, kesin kayıt işlemlerini tamamlamak için aşağıdaki belgeleri Uluslararası Öğrenci Ofisine teslim etmelisiniz.</p>

                <ul class="belge-grid" style="list-style: none;">
        `;

        belgeVerileri.forEach(belge => {
            htmlIcerik += `
                    <li class="belge-karti">
                        <span class="belge-ikon" aria-hidden="true">📄</span>
                        <p>${belge}</p>
                    </li>
            `;
        });

        htmlIcerik += `
                </ul>

                <div class="bilgi-notu">
                    <strong><span aria-hidden="true">🌍</span> TDV Özel İlahiyat Bursu:</strong> Türkiye Diyanet Vakfı tarafından desteklenen kontenjanlara kabul edilen uluslararası öğrenciler; %100 öğrenim bursu, ücretsiz barınma ve gidiş-dönüş uçak bileti imkânlarından faydalanmaktadır.
                </div>
            </section>
        `;

        kapsayici.innerHTML = htmlIcerik;
    }
});
