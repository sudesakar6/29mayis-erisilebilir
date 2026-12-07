document.addEventListener("DOMContentLoaded", () => {

    // 1. VERİLERİ JS İÇİNE GÖMÜYORUZ
    const arastirmaMerkezleri = [
        { ad: "ARÖMER", aciklama: "Arapça Öğretimi Uyg. ve Araş. Merkezi", ikon: "📖" },
        { ad: "EFSAM", aciklama: "Ekonomik ve Finansal Sistemler Merkezi", ikon: "📈" },
        { ad: "KURAMER", aciklama: "Kur'an-ı Kerim Araştırmaları Merkezi", ikon: "🕌" },
        { ad: "SÜREM", aciklama: "Sürekli Eğitim Uyg. ve Araş. Merkezi", ikon: "🔄" },
        { ad: "TÜRÖMER", aciklama: "Türkçe Öğretimi Uyg. ve Araş. Merkezi", ikon: "🇹🇷" },
        { ad: "AÇMER", aciklama: "Aile Çalışmaları Uyg. ve Araş. Merkezi", ikon: "👨‍👩‍👧‍👦" },
        { ad: "PAMER", aciklama: "Politik Araştırmalar Merkezi", ikon: "🌍" },
        { ad: "KUDAM", aciklama: "Kudüs Araştırmaları Merkezi", ikon: "🕊️" }
    ];

    const laboratuvarlar = [
        { ad: "Bilgisayar Laboratuvarı", ikon: "💻" },
        { ad: "Psikoloji Çalışmaları Laboratuvarı", ikon: "🧠" },
        { ad: "Ekonomi-Finans Laboratuvarı", ikon: "📊" },
        { ad: "Çeviri Teknolojileri Laboratuvarı", ikon: "⌨️" },
        { ad: "Konferans Çevirisi Laboratuvarı", ikon: "🎧" },
        { ad: "Fen Laboratuvarı", ikon: "🔬" },
        { ad: "Elektronik Laboratuvarı", ikon: "🔌" }
    ];

    // 2. HTML'E BASMA
    const arastirmaKapsayici = document.getElementById('arastirma-kapsayici');

    if (arastirmaKapsayici) {

        // Not: Gerçek alt sayfalar hazır olana kadar bu kartlar bağlantı değil, tıklanamayan
        // kart (div)dır; klavye kullanıcısı boş bağlantılarda durmaz.
        let merkezlerHTML = `
            <section class="content-section" aria-labelledby="merkezler-baslik">
                <h2 id="merkezler-baslik">Araştırma Merkezleri (UAM)</h2>
                <p>Üniversitemiz bünyesinde spesifik alanlarda bilimsel çalışmalar yürüten ve eğitimler düzenleyen merkezlerimiz.</p>
                <div class="arastirma-grid">
        `;

        arastirmaMerkezleri.forEach(merkez => {
            merkezlerHTML += `
                <div class="arastirma-card is-placeholder">
                    <span class="card-icon" aria-hidden="true">${merkez.ikon}</span>
                    <div class="card-text">
                        <h3>${merkez.ad}</h3>
                        <p>${merkez.aciklama}</p>
                    </div>
                </div>`;
        });
        merkezlerHTML += `</div></section>`;

        // Laboratuvarlar Bölümü
        let labHTML = `
            <section class="content-section" aria-labelledby="lab-baslik">
                <h2 id="lab-baslik">Laboratuvar Altyapısı</h2>
                <p>Öğrencilerimiz ve akademisyenlerimiz için kurulan modern uygulamalı araştırma laboratuvarları.</p>
                <div class="arastirma-grid lab-grid">
        `;

        laboratuvarlar.forEach(lab => {
            labHTML += `<div class="arastirma-list-item is-placeholder"><span aria-hidden="true">${lab.ikon}</span> <span>${lab.ad}</span></div>`;
        });
        labHTML += `</div></section>`;

        // BAP ve Projeler Bölümü
        const projelerHTML = `
            <section class="content-section" aria-labelledby="projeler-baslik">
                <h2 id="projeler-baslik">Projeler ve Akademik Çıktılar</h2>
                <div class="projeler-container">
                    <div class="proje-box is-placeholder">
                        <span class="proje-icon" aria-hidden="true">🔬</span>
                        <h3>Bilimsel Araştırma Projeleri (BAP)</h3>
                        <p>Üniversitemiz tarafından desteklenen akademik projelere ait yönergeler ve süreçler.</p>
                    </div>
                    <div class="proje-box is-placeholder">
                        <span class="proje-icon" aria-hidden="true">📂</span>
                        <h3>Açık Erişim ve Görünürlük</h3>
                        <p>Üniversitemizin akademik yayın arşivi ve uluslararası görünürlük raporları.</p>
                    </div>
                </div>
            </section>
        `;

        arastirmaKapsayici.innerHTML = merkezlerHTML + labHTML + projelerHTML;
    }
});
