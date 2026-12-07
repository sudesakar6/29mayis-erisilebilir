document.addEventListener("DOMContentLoaded", () => {

    // 29 Mayıs Üniversitesi GÜNCEL (2026) YKS Taban Puanlar, Kontenjanlar ve Başarı Sıralamaları
    const puanVerileri = [
        {
            fakulte: "İlahiyat Fakültesi",
            bolumler: [
                { ad: "İlahiyat (Zorunlu Arapça Hazırlık)", tur: "SÖZ", burs: "Burslu", kontenjan: 12, taban: "432.08", sira: "3.700" },
                { ad: "İlahiyat (Zorunlu Arapça Hazırlık)", tur: "SÖZ", burs: "%50 İndirimli", kontenjan: 48, taban: "330.01", sira: "140.450" }
            ]
        },
        {
            fakulte: "Edebiyat Fakültesi",
            bolumler: [
                { ad: "Psikoloji (Türkçe / İngilizce)", tur: "EA", burs: "Burslu", kontenjan: 10, taban: "428.56", sira: "13.244" },
                { ad: "Psikoloji (Türkçe / İngilizce)", tur: "EA", burs: "%50 İndirimli", kontenjan: 54, taban: "341.92", sira: "173.050" },
                { ad: "İngiliz Dili ve Edebiyatı (İngilizce)", tur: "DİL", burs: "Burslu", kontenjan: 8, taban: "436.17", sira: "10.609" },
                { ad: "İngiliz Dili ve Edebiyatı (İngilizce)", tur: "DİL", burs: "%50 İndirimli", kontenjan: 42, taban: "386.54", sira: "27.778" },
                { ad: "İngilizce Mütercim ve Tercümanlık", tur: "DİL", burs: "Burslu", kontenjan: 8, taban: "430.58", sira: "12.092" },
                { ad: "İngilizce Mütercim ve Tercümanlık", tur: "DİL", burs: "%50 İndirimli", kontenjan: 34, taban: "339.27", sira: "47.722" },
                { ad: "Arapça Mütercim ve Tercümanlık", tur: "DİL", burs: "Burslu", kontenjan: 6, taban: "418.48", sira: "15.707" },
                { ad: "Arapça Mütercim ve Tercümanlık", tur: "DİL", burs: "%50 İndirimli", kontenjan: 34, taban: "199.90", sira: "121.416" },
                { ad: "Tarih", tur: "SÖZ", burs: "Burslu", kontenjan: 6, taban: "414.32", sira: "8.406" },
                { ad: "Tarih", tur: "SÖZ", burs: "%50 İndirimli", kontenjan: 34, taban: "361.83", sira: "58.348" },
                { ad: "Türk Dili ve Edebiyatı", tur: "SÖZ", burs: "Burslu", kontenjan: 8, taban: "406.21", sira: "11.965" },
                { ad: "Türk Dili ve Edebiyatı", tur: "SÖZ", burs: "%50 İndirimli", kontenjan: 32, taban: "371.23", sira: "43.450" },
                { ad: "Felsefe", tur: "EA", burs: "Burslu", kontenjan: 4, taban: "378.83", sira: "79.411" },
                { ad: "Felsefe", tur: "EA", burs: "%50 İndirimli", kontenjan: 26, taban: "304.18", sira: "339.911" },
                { ad: "Bilgi ve Belge Yönetimi", tur: "EA", burs: "Burslu", kontenjan: 4, taban: "356.76", sira: "129.755" },
                { ad: "Bilgi ve Belge Yönetimi", tur: "EA", burs: "%50 İndirimli", kontenjan: 26, taban: "285.45", sira: "420.100" }
            ]
        },
        {
            fakulte: "Eğitim Fakültesi",
            bolumler: [
                { ad: "Okul Öncesi Öğretmenliği", tur: "SÖZ", burs: "Burslu", kontenjan: 8, taban: "496.04", sira: "160" },
                { ad: "Okul Öncesi Öğretmenliği", tur: "SÖZ", burs: "%50 İndirimli", kontenjan: 51, taban: "402.58", sira: "13.865" },
                { ad: "Özel Eğitim Öğretmenliği", tur: "SÖZ", burs: "Burslu", kontenjan: 8, taban: "435.50", sira: "3.200" },
                { ad: "Özel Eğitim Öğretmenliği", tur: "SÖZ", burs: "%50 İndirimli", kontenjan: 42, taban: "388.89", sira: "23.706" },
                { ad: "Rehberlik ve Psikolojik Danışmanlık (PDR)", tur: "EA", burs: "Burslu", kontenjan: 8, taban: "391.13", sira: "56.898" },
                { ad: "Rehberlik ve Psikolojik Danışmanlık (PDR)", tur: "EA", burs: "%50 İndirimli", kontenjan: 51, taban: "317.63", sira: "269.157" },
                { ad: "İngilizce Öğretmenliği", tur: "DİL", burs: "Burslu", kontenjan: 8, taban: "431.80", sira: "11.762" },
                { ad: "İngilizce Öğretmenliği", tur: "DİL", burs: "%50 İndirimli", kontenjan: 51, taban: "383.97", sira: "28.819" },
                { ad: "Türkçe Öğretmenliği", tur: "SÖZ", burs: "Burslu", kontenjan: 8, taban: "422.30", sira: "5.500" },
                { ad: "Türkçe Öğretmenliği", tur: "SÖZ", burs: "%50 İndirimli", kontenjan: 32, taban: "355.20", sira: "65.000" },
                { ad: "İlköğretim Matematik Öğretmenliği", tur: "SAY", burs: "Burslu", kontenjan: 7, taban: "409.93", sira: "105.181" },
                { ad: "İlköğretim Matematik Öğretmenliği", tur: "SAY", burs: "%50 İndirimli", kontenjan: 43, taban: "320.10", sira: "250.000" },
                { ad: "Sınıf Öğretmenliği", tur: "EA", burs: "Burslu", kontenjan: 8, taban: "381.41", sira: "74.330" },
                { ad: "Sınıf Öğretmenliği", tur: "EA", burs: "%50 İndirimli", kontenjan: 42, taban: "314.10", sira: "286.488" },
                { ad: "Arapça Öğretmenliği", tur: "DİL", burs: "Burslu", kontenjan: 5, taban: "400.15", sira: "22.000" },
                { ad: "Arapça Öğretmenliği", tur: "DİL", burs: "%50 İndirimli", kontenjan: 25, taban: "250.80", sira: "105.000" }
            ]
        },
        {
            fakulte: "İktisadi ve İdari Bilimler Fakültesi",
            bolumler: [
                { ad: "Yönetim Bilişim Sistemleri (YBS)", tur: "EA", burs: "Burslu", kontenjan: 8, taban: "420.50", sira: "25.000" },
                { ad: "Yönetim Bilişim Sistemleri (YBS)", tur: "EA", burs: "%50 İndirimli", kontenjan: 52, taban: "323.97", sira: "240.557" },
                { ad: "Ekonomi (İngilizce)", tur: "EA", burs: "Burslu", kontenjan: 7, taban: "374.89", sira: "87.443" },
                { ad: "Ekonomi (İngilizce)", tur: "EA", burs: "%50 İndirimli", kontenjan: 33, taban: "290.50", sira: "390.000" },
                { ad: "Siyaset Bilimi ve Uluslararası İlişkiler (İngilizce)", tur: "EA", burs: "Burslu", kontenjan: 8, taban: "361.31", sira: "118.005" },
                { ad: "Siyaset Bilimi ve Uluslararası İlişkiler (İngilizce)", tur: "EA", burs: "%50 İndirimli", kontenjan: 42, taban: "260.10", sira: "480.000" },
                { ad: "Sosyal Hizmet", tur: "EA", burs: "Burslu", kontenjan: 6, taban: "350.20", sira: "140.000" },
                { ad: "Sosyal Hizmet", tur: "EA", burs: "%50 İndirimli", kontenjan: 34, taban: "240.50", sira: "550.000" }
            ]
        },
        {
            fakulte: "Hukuk Fakültesi",
            bolumler: [
                { ad: "Hukuk", tur: "EA", burs: "Burslu", kontenjan: 12, taban: "440.50", sira: "15.000" },
                { ad: "Hukuk", tur: "EA", burs: "%50 İndirimli", kontenjan: 68, taban: "385.20", sira: "65.000" }
            ]
        },
        {
            fakulte: "Mühendislik ve Doğa Bilimleri Fakültesi",
            bolumler: [
                { ad: "Bilgisayar Mühendisliği (İngilizce)", tur: "SAY", burs: "Burslu", kontenjan: 10, taban: "480.10", sira: "32.000" },
                { ad: "Bilgisayar Mühendisliği (İngilizce)", tur: "SAY", burs: "%50 İndirimli", kontenjan: 50, taban: "351.74", sira: "187.968" },
                { ad: "Yapay Zeka Mühendisliği (İngilizce)", tur: "SAY", burs: "Burslu", kontenjan: 8, taban: "485.50", sira: "28.000" },
                { ad: "Yapay Zeka Mühendisliği (İngilizce)", tur: "SAY", burs: "%50 İndirimli", kontenjan: 32, taban: "360.20", sira: "175.000" },
                { ad: "Elektrik-Elektronik Mühendisliği (İngilizce)", tur: "SAY", burs: "Burslu", kontenjan: 8, taban: "450.30", sira: "55.000" },
                { ad: "Elektrik-Elektronik Mühendisliği (İngilizce)", tur: "SAY", burs: "%50 İndirimli", kontenjan: 32, taban: "310.40", sira: "280.000" }
            ]
        },
        {
            fakulte: "Bilişim Teknolojileri Meslek Yüksekokulu (2 Yıllık Önlisans)",
            bolumler: [
                { ad: "Yapay Zeka Operatörlüğü", tur: "TYT", burs: "Burslu", kontenjan: 4, taban: "442.75", sira: "85.000" },
                { ad: "Yapay Zeka Operatörlüğü", tur: "TYT", burs: "%50 İndirimli", kontenjan: 26, taban: "349.14", sira: "417.367" },
                { ad: "Kurumsal Bilişim Uzmanlığı", tur: "TYT", burs: "Burslu", kontenjan: 7, taban: "390.50", sira: "220.000" },
                { ad: "Kurumsal Bilişim Uzmanlığı", tur: "TYT", burs: "%50 İndirimli", kontenjan: 43, taban: "305.20", sira: "750.000" },
                { ad: "Büyük Veri Analistliği", tur: "TYT", burs: "Burslu", kontenjan: 7, taban: "410.20", sira: "150.000" },
                { ad: "Büyük Veri Analistliği", tur: "TYT", burs: "%50 İndirimli", kontenjan: 43, taban: "331.31", sira: "542.865" },
                { ad: "Bilgisayar Programcılığı", tur: "TYT", burs: "Burslu", kontenjan: 8, taban: "425.40", sira: "115.000" },
                { ad: "Bilgisayar Programcılığı", tur: "TYT", burs: "%50 İndirimli", kontenjan: 52, taban: "340.50", sira: "460.000" }
            ]
        }
    ];

    const puanKapsayici = document.getElementById('puan-kapsayici');

    if (puanKapsayici) {

        let htmlIcerik = `
            <section class="content-section" aria-labelledby="puan-baslik">
                <h2 id="puan-baslik">2026 YKS Güncel Taban Puanlar ve Kontenjanlar</h2>
                <p>Üniversitemiz lisans ve ön lisans programlarına ait en son YKS yerleştirme sonuçlarına göre oluşan taban puan, başarı sıralaması ve kontenjan bilgilerini aşağıdan fakülte bazlı olarak inceleyebilirsiniz.</p>

                <div class="accordion-container">
        `;

        puanVerileri.forEach((fakulte, fIndex) => {
            const panelId = `puan-panel-${fIndex}`;
            htmlIcerik += `
                <details class="accordion-item">
                    <summary class="accordion-header" aria-controls="${panelId}">
                        <span class="fakulte-adi">${fakulte.fakulte}</span>
                        <span class="accordion-icon" aria-hidden="true">▾</span>
                    </summary>
                    <div class="accordion-content" id="${panelId}">
                        <div class="table-responsive">
                            <table class="puan-tablosu">
                                <caption>${fakulte.fakulte} - Taban puan, kontenjan ve başarı sırası tablosu</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">Bölüm Adı</th>
                                        <th scope="col">Puan Türü</th>
                                        <th scope="col">Burs/İndirim</th>
                                        <th scope="col">Kontenjan</th>
                                        <th scope="col">Taban Puan</th>
                                        <th scope="col">Başarı Sırası</th>
                                    </tr>
                                </thead>
                                <tbody>
            `;

            fakulte.bolumler.forEach(bolum => {
                const badgeClass = bolum.burs === "Burslu" ? "badge-burslu" : "badge-indirimli";

                htmlIcerik += `
                                    <tr>
                                        <td><strong>${bolum.ad}</strong></td>
                                        <td><span class="tur-etiket">${bolum.tur}</span></td>
                                        <td><span class="${badgeClass}">${bolum.burs}</span></td>
                                        <td>${bolum.kontenjan}</td>
                                        <td>${bolum.taban}</td>
                                        <td>${bolum.sira}</td>
                                    </tr>
                `;
            });

            htmlIcerik += `
                                </tbody>
                            </table>
                        </div>
                    </div>
                </details>
            `;
        });

        htmlIcerik += `
                </div>
                <div class="bilgi-notu">
                    <strong><span aria-hidden="true">📌</span> Not:</strong> Üniversitemizde tüm bölümler <strong>Tam Burslu</strong> ve <strong>%50 İndirimli</strong> olmak üzere iki kontenjan tipinde öğrenci kabul etmektedir.
                </div>
            </section>
        `;

        puanKapsayici.innerHTML = htmlIcerik;
    }
});
