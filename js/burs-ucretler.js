document.addEventListener("DOMContentLoaded", () => {

    // 1. BURS VE İNDİRİM VERİLERİ (2026-2027 Resmi PDF Verileri)
    const bursVerileri = [
        { ikon: "🥇", baslik: "Öğrenim Bursları", metin: "Lisans ve ön lisans programlarının 'Burslu' kontenjanlarına yerleşen öğrencilere eğitim süresince sağlanan %100 eğitim muafiyetidir." },
        { ikon: "💸", baslik: "TDV Nakit Başarı Bursları", metin: "Sıralama derecesine göre ilk 100'e ayda 30.000 TL, 101-200 arasına 25.000 TL olmak üzere; 50.000'inci sıraya kadar kademeli olarak aylık 4.000 TL'ye varan ve yılda 9 ay boyunca ödenen nakit destektir." },
        { ikon: "🎯", baslik: "İlk Tercih İndirimleri", metin: "Ücretli/%50 indirimli kontenjanlara ilk 3 tercihinden yerleşenlere %20, 4. veya 5. tercihinden yerleşenlere %10 ek indirim uygulanır. (Bilgi/Belge Yön. ve Felsefe için bu oranlar %30 ve %15'tir)." },
        { ikon: "🤝", baslik: "Kardeş İndirimi", metin: "Üniversitemizde aynı anda öğrenim gören veya mezun olan kardeşlerin her birine, ödeyeceği öğrenim ücreti üzerinden ayrıca %15 oranında indirim uygulanır." },
        { ikon: "🛏️", baslik: "Yurt ve Barınma Olanakları", metin: "Tam burslu öğrencilere yurt ücretlerinde %30 indirim (yemek dahil); %50 indirimli öğrencilere ise kontenjan dahilinde %15 yurt indirimi sağlanır." },
        { ikon: "⭐", baslik: "Özel Muafiyetler", metin: "Şehit/Gazi yakınları ile Depremzede kontenjanından yerleşenler ve Milli Sporcular eğitim-öğretim ücretinden tamamen muaftır (%100 Burslu)." }
    ];

    // 2. FAKÜLTE VE BÖLÜM ÜCRETLERİ (2026-2027 PDF - Ayrıştırılmış Hali)
    // tabanFiyat = İndirimsiz (%100) Yıllık Ücret
    // yariFiyat = PDF'te belirtilen %50 İndirimli Yıllık Ücret
    // tercihIndirimiOrani = İlk 3 tercih için uygulanacak ekstra indirim yüzdesi
    const fakulteUcretleri = [
        {
            fakulte: "İlahiyat Fakültesi",
            bolumler: [
                { ad: "İlahiyat", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.20, ozelNot: "İlk 10.000'e giren adaylara %100 indirim (Ücretsiz) uygulanır." }
            ]
        },
        {
            fakulte: "Edebiyat Fakültesi",
            bolumler: [
                { ad: "Psikoloji", tabanFiyat: 760000, yariFiyat: 380000, tercihIndirimiOrani: 0.20 },
                { ad: "İngiliz Dili ve Edebiyatı", tabanFiyat: 730000, yariFiyat: 365000, tercihIndirimiOrani: 0.20 },
                { ad: "İngilizce Mütercim ve Tercümanlık", tabanFiyat: 730000, yariFiyat: 365000, tercihIndirimiOrani: 0.20 },
                { ad: "Arapça Mütercim ve Tercümanlık", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.20 },
                { ad: "Tarih", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.20 },
                { ad: "Türk Dili ve Edebiyatı", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.20 },
                { ad: "Felsefe", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.30 },
                { ad: "Bilgi ve Belge Yönetimi", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.30 }
            ]
        },
        {
            fakulte: "Eğitim Fakültesi",
            bolumler: [
                { ad: "Okul Öncesi Öğretmenliği", tabanFiyat: 600000, yariFiyat: 300000, tercihIndirimiOrani: 0.20 },
                { ad: "Özel Eğitim Öğretmenliği", tabanFiyat: 600000, yariFiyat: 300000, tercihIndirimiOrani: 0.20 },
                { ad: "Sınıf Öğretmenliği", tabanFiyat: 600000, yariFiyat: 300000, tercihIndirimiOrani: 0.20 },
                { ad: "İngilizce Öğretmenliği", tabanFiyat: 600000, yariFiyat: 300000, tercihIndirimiOrani: 0.20 },
                { ad: "Türkçe Öğretmenliği", tabanFiyat: 600000, yariFiyat: 300000, tercihIndirimiOrani: 0.20 },
                { ad: "İlköğretim Matematik Öğretmenliği", tabanFiyat: 600000, yariFiyat: 300000, tercihIndirimiOrani: 0.20 },
                { ad: "Rehberlik ve Psikolojik Danışmanlık (PDR)", tabanFiyat: 600000, yariFiyat: 300000, tercihIndirimiOrani: 0.20 }
            ]
        },
        {
            fakulte: "İktisadi ve İdari Bilimler Fakültesi",
            bolumler: [
                { ad: "Ekonomi", tabanFiyat: 680000, yariFiyat: 340000, tercihIndirimiOrani: 0.20 },
                { ad: "Siyaset Bilimi ve Uluslararası İlişkiler", tabanFiyat: 680000, yariFiyat: 340000, tercihIndirimiOrani: 0.20 },
                { ad: "Yönetim Bilişim Sistemleri (YBS)", tabanFiyat: 680000, yariFiyat: 340000, tercihIndirimiOrani: 0.20 },
                { ad: "Sosyal Hizmet", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.20 }
            ]
        },
        {
            fakulte: "Hukuk Fakültesi",
            bolumler: [
                { ad: "Hukuk", tabanFiyat: 910000, yariFiyat: 455000, tercihIndirimiOrani: 0.20 }
            ]
        },
        {
            fakulte: "Mühendislik ve Doğa Bilimleri Fakültesi",
            bolumler: [
                { ad: "Bilgisayar Mühendisliği", tabanFiyat: 920000, yariFiyat: 460000, tercihIndirimiOrani: 0.20 },
                { ad: "Elektrik-Elektronik Mühendisliği", tabanFiyat: 920000, yariFiyat: 460000, tercihIndirimiOrani: 0.20 },
                { ad: "Yapay Zekâ Mühendisliği", tabanFiyat: 920000, yariFiyat: 460000, tercihIndirimiOrani: 0.20 }
            ]
        },
        {
            fakulte: "Bilişim Teknolojileri Meslek Yüksekokulu",
            bolumler: [
                { ad: "Bilgisayar Programcılığı", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.20 },
                { ad: "Büyük Veri Analistliği", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.20 },
                { ad: "Kurumsal Bilişim Uzmanlığı", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.20 },
                { ad: "Yapay Zeka Operatörlüğü", tabanFiyat: 510000, yariFiyat: 255000, tercihIndirimiOrani: 0.20 }
            ]
        },
        {
            fakulte: "Yabancı Diller Yüksekokulu",
            bolumler: [
                { ad: "Zorunlu Hazırlık Sınıfları (İlgili Bölüme Göre Değişebilir)", tabanFiyat: 520000, yariFiyat: 260000, tercihIndirimiOrani: 0.20 }
            ]
        }
    ];

    const formatTR = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 });

    // 3. HTML'E BASMA
    const bursKapsayici = document.getElementById('burs-kapsayici');

    if (bursKapsayici) {

        // BURS KARTLARI BÖLÜMÜ
        // Not: Kartlar salt bilgilendirme amaçlı; gereksiz klavye durağı oluşturmaması
        // için tabindex="0" kaldırıldı (hiçbir etkileşimi yoktu).
        let htmlIcerik = `
            <section class="content-section" aria-labelledby="burs-baslik">
                <h2 id="burs-baslik">Burs ve İndirim Olanakları (2026-2027)</h2>
                <p>İstanbul 29 Mayıs Üniversitesi olarak öğrencilerimizin başarısını Türkiye Diyanet Vakfı'nın güçlü desteğiyle ödüllendiriyoruz.</p>
                <div class="burs-grid">
        `;

        bursVerileri.forEach(burs => {
            htmlIcerik += `
                <div class="burs-card">
                    <div class="burs-icon" aria-hidden="true">${burs.ikon}</div>
                    <h3>${burs.baslik}</h3>
                    <p>${burs.metin}</p>
                </div>`;
        });
        htmlIcerik += `</div></section>`;

        // AÇILIR MENÜ (AKORDEON) ÜCRETLER BÖLÜMÜ
        htmlIcerik += `
            <section class="content-section" aria-labelledby="ucret-baslik">
                <h2 id="ucret-baslik">Lisans ve Ön Lisans Programları Yıllık Eğitim Ücretleri</h2>
                <p>İlgili fakülteye tıklayarak altındaki bölümleri, yıllık taban ücretleri ve 29 Mayıs Üniversitesi'nin uyguladığı güncel indirim oranlarına göre hesaplanmış fiyatları inceleyebilirsiniz.</p>

                <div class="accordion-container">
        `;

        fakulteUcretleri.forEach((fakulte, fIndex) => {
            const panelId = `ucret-panel-${fIndex}`;
            htmlIcerik += `
                <details class="accordion-item">
                    <summary class="accordion-header" aria-controls="${panelId}">
                        <span class="fakulte-adi">${fakulte.fakulte}</span>
                        <span class="accordion-icon" aria-hidden="true">▾</span>
                    </summary>
                    <div class="accordion-content" id="${panelId}">
            `;

            fakulte.bolumler.forEach(bolum => {
                const indirim50 = bolum.yariFiyat;
                const tercihIndirimOraniYuzde = bolum.tercihIndirimiOrani * 100;
                const tercihIndirimliFiyat = indirim50 * (1 - bolum.tercihIndirimiOrani);

                let ozelNotHtml = bolum.ozelNot ? `<div class="ozel-not"><span aria-hidden="true">💡</span> ${bolum.ozelNot}</div>` : "";

                htmlIcerik += `
                        <div class="bolum-fiyat-karti">
                            <h3 class="bolum-adi">${bolum.ad}</h3>
                            <div class="fiyat-satirlari">
                                <div class="fiyat-satir ucretli">
                                    <span>Yıllık Ücret (İndirimsiz):</span>
                                    <strong>${formatTR.format(bolum.tabanFiyat)}</strong>
                                </div>
                                <div class="fiyat-satir indirimli">
                                    <span>%50 Burslu / İndirimli Kontenjan:</span>
                                    <strong>${formatTR.format(indirim50)}</strong>
                                </div>
                                <div class="fiyat-satir tercih">
                                    <span>İlk 3 Tercih İndirimli (%${tercihIndirimOraniYuzde}):</span>
                                    <strong>${formatTR.format(tercihIndirimliFiyat)}</strong>
                                </div>
                                ${ozelNotHtml}
                            </div>
                        </div>
                `;
            });

            htmlIcerik += `
                    </div>
                </details>
            `;
        });

        htmlIcerik += `
                </div>
                <div class="bilgi-notu">
                    <strong><span aria-hidden="true">📌</span> Ödeme Kolaylığı:</strong> Belirtilen fiyatlara KDV dahildir. Ödemeler peşin veya 6 taksitle yapılabilir. Peşin ödenmesi durumunda tutar üzerinden <strong>%6 indirim</strong> uygulanır.
                </div>
            </section>
        `;

        bursKapsayici.innerHTML = htmlIcerik;
    }
});
