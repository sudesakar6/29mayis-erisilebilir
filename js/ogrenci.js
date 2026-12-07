document.addEventListener("DOMContentLoaded", () => {

    // 1. ADAY ÖĞRENCİ VERİLERİ
    const adayVerileri = [
        { resim: "../images/kampus-genel.jpg", baslik: "Burs Olanakları ve Eğitim Ücretleri", altBilgi: "📅 2026-2027", etiket: "MALİ İŞLER", renk: "pink", link: "burs-ve-ucretler.html" },
        { resim: "../images/kampus-ogrenci.jpg", baslik: "Taban Puanlar ve Kontenjanlar", altBilgi: "📊 YKS 2026", etiket: "KONTENJAN", renk: "blue", link: "taban-puanlar.html" },
        { resim: "../images/kampus-yesil.jpg", baslik: "Yurt ve Konaklama İmkânları", altBilgi: "🛏️ Kampüs Yaşamı", etiket: "KAMPÜS", renk: "teal", link: "yurt-konaklama.html" },
        { resim: "../images/kampus-kutuphane.jpg", baslik: "Uluslararası Öğrenci Kabul Şartları", altBilgi: "🌍 International", etiket: "KABUL", renk: "pink", link: "uluslararasi-kabul.html" }
    ];

    // 2. MEVCUT ÖĞRENCİ VERİLERİ (İkonlu Grid)
    const mevcutOgrenciVerileri = [
        { ikon: "🪪", baslik: "Öğrenci Bilgi Sistemi (OBS)", link: "https://obs.29mayis.edu.tr/" },
        // detay: js/ogrenci-isleri.js içindeki bilgi penceresini açar
        { ikon: "📜", baslik: "Yönetmelik ve Yönergeler", detay: "yonetmelik" },
        { ikon: "💻", baslik: "Uzaktan Eğitim (Microsoft Teams)", detay: "uzem" },
        { ikon: "🌐", baslik: "Bologna Bilgi Sistemi", detay: "bologna" },
        { ikon: "✈️", baslik: "Erasmus+ ve Hibe Miktarları", detay: "erasmus" },
        { ikon: "♿", baslik: "Engelsiz Öğrenci Birimi", link: "engelsiz-ogrenci-birimi.html" }
    ];

    // 3. KAMPÜS YAŞAMI VERİLERİ
    const kampusYasamiVerileri = [
        { resim: "../images/kampus-ogrenci.jpg", ikon: "🎭", baslik: "Öğrenci Toplulukları", metin: "63 öğrenci topluluğuyla akademik, kültür-sanat, spor ve gönüllülük alanlarında yıl boyu süren etkinlikler. İlgi alanınıza uygun bir topluluğa katılabilir ya da kendi topluluğunuzu kurabilirsiniz.", link: "ogrenci-topluluklari.html", linkMetni: "Toplulukları İncele" },
        { resim: "../images/yemekhane-gorsel.jpg", ikon: "🍽️", baslik: "Yemekhane ve Kafeterya", metin: "Kampüs yemekhanesinde hafta içi her gün öğle yemeği sunulur; günlük menüyü, kalori bilgilerini ve haftalık listeyi inceleyin.", link: "yemekhane.html", linkMetni: "Menüyü Gör" },
        { resim: "../images/kiz-yurdu-gorsel.jpg", ikon: "🛏️", baslik: "Yurt ve Konaklama", metin: "Kız ve erkek öğrencilere yönelik yurt seçenekleriyle kampüse yakın, güvenli bir yaşam alanı.", link: "yurt-konaklama.html", linkMetni: "Yurtları İncele" },
        { resim: "../images/kampus-kutuphane.jpg", ikon: "📚", baslik: "Kütüphane ve Çalışma Alanları", metin: "İSAM Kütüphanesi'nin zengin koleksiyonu, sessiz çalışma salonları ve grup çalışma alanlarıyla derslerinize rahatça hazırlanın.", link: "kutuphane.html", linkMetni: "Kütüphaneyi İncele" }
    ];

    const kampusDestekVerileri = [
        { ikon: "🧠", baslik: "Psikolojik Danışmanlık (PDRO)", detay: "pdr" },
        { ikon: "♿", baslik: "Engelsiz Kampüs", link: "engelsiz-ogrenci-birimi.html" },
        { ikon: "🚍", baslik: "Kampüse Ulaşım", link: "iletisim.html#ulasim" }
    ];

    // İkonlu kart üretici (sayfası olmayan kartlar bağlantı değil, Tab sırasına girmez)
    function ikonluKartHTML(islem) {
        if (islem.detay) {
            return `<button type="button" class="akademik-card" data-detay="${islem.detay}" aria-haspopup="dialog">
                <span class="card-icon" aria-hidden="true">${islem.ikon}</span>
                <span class="kart-baslik">${islem.baslik}</span>
            </button>`;
        }
        if (islem.link === '#') {
            return `<div class="akademik-card is-placeholder">
                <span class="card-icon" aria-hidden="true">${islem.ikon}</span>
                <h3>${islem.baslik}</h3>
            </div>`;
        }
        const digerSekmede = islem.link.includes('http');
        const yeniSekmeOzellikleri = digerSekmede ? ' target="_blank" rel="noopener noreferrer"' : '';
        const yeniSekmeNotu = digerSekmede ? '<span class="sr-only"> (yeni sekmede açılır)</span>' : '';
        return `<a href="${islem.link}" class="akademik-card"${yeniSekmeOzellikleri}>
                <span class="card-icon" aria-hidden="true">${islem.ikon}</span>
                <h3>${islem.baslik}${yeniSekmeNotu}</h3>
            </a>`;
    }

    // 4. HTML'E BASMA İŞLEMİ
    const ogrenciKapsayici = document.getElementById('ogrenci-kapsayici');

    if (ogrenciKapsayici) {

        // A) ADAY ÖĞRENCİ BÖLÜMÜ
        // Not: "International" kelimesi görsel olarak İngilizce bırakıldı; ekran okuyucuların
        // doğru telaffuz etmesi için lang="en" ile işaretlendi.
        let adayHTML = `
            <section class="content-section">
                <h2>Aday Öğrenci</h2>
                <p>Üniversitemize katılmayı planlayan aday öğrencilerimiz için kayıt, burs ve kampüs yaşamı bilgileri.</p>
                <div class="resimli-kart-grid">
        `;

        adayVerileri.forEach(kart => {
            const altBilgiHTML = kart.altBilgi.replace('International', '<span lang="en">International</span>');
            adayHTML += `
                <a href="${kart.link}" class="gorsel-kart">
                    <div class="gorsel-kart-resim" style="background-image: url('${kart.resim}');" aria-hidden="true"></div>
                    <div class="gorsel-kart-govde">
                        <h3>${kart.baslik}</h3>
                    </div>
                    <div class="gorsel-kart-alt">
                        <span class="kart-tarih">${altBilgiHTML}</span>
                        <div class="kart-sag-taraf">
                            <span class="kart-etiket ${kart.renk}">${kart.etiket}</span>
                            <span class="kart-incele" aria-hidden="true">&rarr;</span>
                        </div>
                    </div>
                </a>`;
        });
        adayHTML += `</div></section>`;

        // B) TAKVİM VE DERS PROGRAMI AFİŞLERİ
        // Not: "Programları Aç" düğmesi js/ders-programi.js tarafından modala bağlanır.
        let takvimHTML = `
            <section class="content-section">
                <h2>Takvim ve Programlar</h2>
                <p>Eğitim dönemi tarihlerine ve haftalık ders programlarına ulaşın.</p>

                <div class="takvim-container" style="margin-bottom: 1.5rem;">
                    <div class="takvim-info">
                        <span class="takvim-icon" aria-hidden="true">📅</span>
                        <div>
                            <h3>2026-2027 Akademik Takvim</h3>
                            <p>Güz, Bahar ve Yaz dönemleri sınav ve kayıt tarihlerini inceleyin.</p>
                        </div>
                    </div>
                    <button id="btn-takvim-ac" class="takvim-btn" type="button" aria-haspopup="dialog" data-akademik-takvim>Takvimi İncele</button>
                </div>

                <div class="takvim-container alt-renk">
                    <div class="takvim-info">
                        <span class="takvim-icon" aria-hidden="true">🗓️</span>
                        <div>
                            <h3>Haftalık Ders Programları</h3>
                            <p>Fakülte ve bölümlere ait güncel ders programlarını görüntüleyin.</p>
                        </div>
                    </div>
                    <button id="btn-program-ac" class="takvim-btn alt-renk-buton" type="button" aria-haspopup="dialog">Programları Aç</button>
                </div>
            </section>
        `;

        // C) MEVCUT ÖĞRENCİ İŞLEMLERİ
        let mevcutHTML = `
            <section class="content-section">
                <h2>Öğrenci İşleri</h2>
                <p>Öğrencilerimizin akademik ve idari işlemlerine hızlı erişim.</p>
                <div class="akademik-grid">
        `;

        mevcutOgrenciVerileri.forEach(islem => { mevcutHTML += ikonluKartHTML(islem); });
        mevcutHTML += `</div></section>`;

        // D) KAMPÜS YAŞAMI
        let kampusHTML = `
            <section class="content-section" id="kampus-yasami" aria-labelledby="kampus-yasami-baslik">
                <h2 id="kampus-yasami-baslik">Kampüs Yaşamı</h2>
                <p>29 Mayıs'ta üniversite hayatı derslikle sınırlı değil. Toplulukları, yemekhanesi, yurtları ve kütüphanesiyle kampüsümüz öğrenmenin, üretmenin ve dostlukların merkezi.</p>
                <ul class="yasam-grid">
        `;
        kampusYasamiVerileri.forEach(kart => {
            const linkHTML = kart.link
                ? `<a href="${kart.link}" class="yasam-link">${kart.linkMetni} <span aria-hidden="true">&rarr;</span></a>`
                : '';
            kampusHTML += `
                <li class="yasam-kart">
                    <div class="yasam-kart-resim" style="background-image: url('${kart.resim}');" aria-hidden="true"></div>
                    <div class="yasam-kart-govde">
                        <h3><span aria-hidden="true">${kart.ikon}</span> ${kart.baslik}</h3>
                        <p>${kart.metin}</p>
                        ${linkHTML}
                    </div>
                </li>`;
        });
        kampusHTML += `</ul>
                <h3 class="yasam-alt-baslik">Destek ve Ulaşım</h3>
                <div class="akademik-grid">`;
        kampusDestekVerileri.forEach(islem => { kampusHTML += ikonluKartHTML(islem); });
        kampusHTML += `</div></section>`;

        ogrenciKapsayici.innerHTML = adayHTML + takvimHTML + mevcutHTML + kampusHTML;

        // Başka sayfadan #kampus-yasami ile gelindiyse: bölüm JS ile sonradan oluştuğu için
        // tarayıcının kendi kaydırması çalışmaz, elle kaydır.
        if (window.location.hash) {
            const hedef = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
            if (hedef) {
                if (!hedef.hasAttribute('tabindex')) hedef.setAttribute('tabindex', '-1');
                hedef.scrollIntoView({ block: 'start' });
                hedef.focus({ preventScroll: true });
            }
        }

        // E) AKADEMİK TAKVİM MODALI: js/akademik-takvim.js (ortak modül) tarafından oluşturulur.
    }
});
