/* =========================================================
   İLETİŞİM SAYFASI
   Veriler: https://www.29mayis.edu.tr/tr/iletisim ve /tr/iletisim/ulasim (14 Kasım 2026)
   Erişilebilirlik notları:
   - Telefon / e-posta bağlantıları tel: ve mailto: ile doğrudan aranabilir/yazılabilir
   - Harita iframe'inin title'ı var; haritayı göremeyenler için adres metin olarak ve
     "Google Haritalar'da aç" bağlantısı olarak da veriliyor (WCAG 1.1.1)
   - Otobüs tablosundaki yıldız (*) işaretleri anlamlı metne çevrildi (WCAG 1.3.1)
   - Form: görünür etiketler, zorunlu alan işareti, hata özeti + alan bazlı hata mesajları,
     aria-invalid / aria-describedby, autocomplete (WCAG 3.3.1, 3.3.2, 1.3.5)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

    const ANA_EPOSTA = '29mayis@29mayis.edu.tr';

    const hizliIletisim = [
        { ikon: '📞', baslik: 'Telefon', deger: '+90 216 474 08 60', link: 'tel:+902164740860', not: 'Santral', renk: '' },
        { ikon: '✉️', baslik: 'E-posta', deger: ANA_EPOSTA, link: 'mailto:' + ANA_EPOSTA, not: 'Genel iletişim', renk: 'yesil' },
        { ikon: '📠', baslik: 'Faks', deger: '+90 216 474 08 75', link: '', not: 'Genel faks hattı', renk: 'lacivert' },
        { ikon: '🔐', baslik: 'KEP Adresi', deger: '29mayis@hs03.kep.tr', link: '', not: 'Kayıtlı Elektronik Posta', renk: 'kirmizi' }
    ];

    const anaYerleske = {
        ad: 'Ümraniye Elmalıkent Ana Yerleşkesi',
        adres: 'Elmalıkent Mah. Elmalıkent Cad. No:4 34764 Ümraniye / İstanbul',
        telefon: ['+90 216 474 08 60'],
        faks: '+90 216 474 08 75',
        eposta: ANA_EPOSTA,
        haritaSorgu: 'İstanbul 29 Mayıs Üniversitesi Elmalıkent Yerleşkesi'
    };

    const digerKonumlar = [
        {
            ad: 'ARÖMER, SÜREM ve TÜRÖMER',
            adres: 'Elmalıkent Mah. Elmalıkent Cad. No:4 34764 Ümraniye / İstanbul',
            telefon: [['ARÖMER', '+90 216 988 12 33'], ['SÜREM', '+90 216 474 08 61'], ['TÜRÖMER', '+90 216 474 08 60']],
            eposta: 'surem@29mayis.edu.tr',
            haritaSorgu: 'İstanbul 29 Mayıs Üniversitesi Elmalıkent Yerleşkesi'
        },
        {
            ad: 'TDV Kız Öğrenci Yurdu',
            adres: 'İnkılap Mah. Dr. Fazıl Küçük Cad. No:6 34764 Ümraniye / İstanbul',
            telefon: [['Hat 1', '+90 501 747 74 50'], ['Hat 2', '+90 501 747 74 51']],
            eposta: '29mayis.kizyurdu@tdvyurt.com.tr',
            haritaSorgu: 'TDV 29 Mayıs Kız Öğrenci Yurdu Ümraniye'
        }
    ];

    const otobusHatlari = [
        ['9', 'Adem Yavuz Mah. – Üsküdar', 2], ['9K', 'Taşdelen – Kadıköy', 2], ['9T', 'Şahinbey – Altunizade Metrobüs', 2],
        ['10', 'Ü. Eğt. Arş. Hastanesi – Ataşehir / Bostancı', 1], ['11', 'Yenidoğan – Altunizade Metrobüs', 2], ['11A', 'Alemdağ – Üsküdar', 2],
        ['11ÇB', 'Kavacık / Çavuşbaşı – Ümraniye', 1], ['11ÜS', 'Sultanbeyli – Üsküdar', 2], ['11NM', 'Özyeğin Üni. – Altunizade Metrobüs', 2],
        ['11K', 'Kazım Karabekir Mahallesi – Üsküdar', 3], ['13H', 'Evtaş Blokları – Ümraniye Metro / Ü. Eğt. Arş. Hastanesi', 1], ['14YK', 'Yenidoğan / Şile Yolu – Ayrılıkçeşme', 2],
        ['15B', 'Topağacı Mahallesi / Güzeltepe – Üsküdar', 3], ['15BK', 'Dereseki / Beykoz – Kadıköy', 2], ['15TK', 'Tokatköy – Kadıköy', 2], ['MR9', 'Çamlık – Ayrılıkçeşme', 2]
    ];
    const durakAciklama = {
        1: 'Yalnızca Üsküdar yönü',
        2: 'Her iki yön',
        3: 'Hastane önünden'
    };

    const ozelArac = [
        ['Bağlarbaşı istikametinden', 'Bağlarbaşı\'ndan Ümraniye istikametine sol şeritten devam edilir. “F.S.M. Köprüsü-Ümraniye-Çekmeköy-Sancaktepe-Şile” tabelası takip edilerek Şile Otobanı\'na çıkılır. İkinci tünelden (Tantavi) sonra “Ümraniye Eğt. ve Arşt. Hastanesi-Belediye” yol ayrımından sağa, yolun sonunda “K. Karabekir-Elmalıkent” istikametine sola dönülür. Köprünün altından geçip Gülten Sokak, Hanzade Sokak ve Mandıra Caddesi izlenir; kavşaktan sola dönerek Atatürk Caddesi\'nden sağdaki Üniversite Caddesi\'ne girilir. 250 metre sonra yerleşke sağdadır.'],
        ['D-100 (E5) Edirne / Topkapı istikametinden', '15 Temmuz Şehitler Köprüsü\'nü geçerek 3 km sonra “Sancaktepe-Çekmeköy-Çamlıca-Şile” sapağından çıkılır ve Şile Otobanı\'na bağlanılır. Buradan sonrası Bağlarbaşı istikametindeki tarifle aynıdır: Tantavi tünelinden sonra hastane ayrımından sağa, Elmalıkent yönüne sola; Atatürk Caddesi üzerinden Üniversite Caddesi\'ne girilir, 250 metre sonra yerleşke sağdadır.'],
        ['Şile / Çekmeköy istikametinden', 'Şile Otobanı\'ndan “Ümraniye-Atakent-Eğt. ve Arşt. Hastanesi-K. Karabekir” istikametine devam edilir. “Eğt. ve Arşt. Hastanesi-K. Karabekir-Elmalıkent” tabelasından çıkılarak Elmalıkent Caddesi\'ne geçilir. Sağdaki yerleşke duvarı takip edilerek Atatürk Caddesi\'ne çıkılır; 500 metre sonra Üniversite Caddesi\'ne sağa dönülür. 250 metre sonra yerleşke sağdadır.'],
        ['TEM (E80) Edirne / Kavacık istikametinden', 'Fatih Sultan Mehmet Köprüsü\'nden sonra “Çamlıca-Ümraniye-Üsküdar” çıkışından sağa dönerek Şile Otobanı\'na çıkılır. Buradan sonrası Şile / Çekmeköy istikametindeki tarifle aynıdır.']
    ];

    // ---------- Yardımcılar ----------
    const yeniSekme = '<span class="sr-only"> (yeni sekmede açılır)</span>';
    const telLink = (no) => `<a href="tel:${no.replace(/\s/g, '')}">${no}</a>`;
    const haritaURL = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);

    function bilgiListesi(k) {
        const tel = k.telefon.map(t => Array.isArray(t) ? `${t[0]}: ${telLink(t[1])}` : telLink(t)).join('<br>');
        return `<dl class="bilgi-listesi">
            <div><dt><span class="bilgi-ikon" aria-hidden="true">📍</span>Adres</dt><dd>${k.adres}</dd></div>
            <div><dt><span class="bilgi-ikon" aria-hidden="true">📞</span>Telefon</dt><dd>${tel}</dd></div>
            ${k.faks ? `<div><dt><span class="bilgi-ikon" aria-hidden="true">📠</span>Faks</dt><dd>${k.faks}</dd></div>` : ''}
            <div><dt><span class="bilgi-ikon" aria-hidden="true">✉️</span>E-posta</dt><dd><a href="mailto:${k.eposta}">${k.eposta}</a></dd></div>
        </dl>`;
    }

    const kapsayici = document.getElementById('iletisim-kapsayici');
    if (!kapsayici) return;

    // A) Hızlı iletişim
    const hizliHTML = `
        <section class="content-section" aria-labelledby="hizli-baslik">
            <h2 id="hizli-baslik">Bize Ulaşın</h2>
            <p>Üniversitemizin genel iletişim kanalları. Telefon ve e-posta bağlantılarına dokunarak doğrudan arayabilir veya yazabilirsiniz.</p>
            <ul class="hizli-iletisim-grid" role="list">
                ${hizliIletisim.map(k => {
                    const ic = `<span class="hizli-kart-ikon" aria-hidden="true">${k.ikon}</span>
                        <span class="hizli-kart-baslik">${k.baslik}</span>
                        <span class="hizli-kart-deger">${k.deger.replace('@', '@<wbr>')}</span>
                        <span class="hizli-kart-not">${k.not}</span>`;
                    return `<li>${k.link ? `<a class="hizli-kart ${k.renk}" href="${k.link}">${ic}</a>` : `<div class="hizli-kart ${k.renk}">${ic}</div>`}</li>`;
                }).join('')}
            </ul>
        </section>`;

    // B) Ana yerleşke + harita
    const anaHTML = `
        <section class="content-section" id="harita" aria-labelledby="yerleske-baslik">
            <h2 id="yerleske-baslik" tabindex="-1">Adres ve Harita</h2>
            <div class="yerleske-blok">
                <div class="yerleske-bilgi">
                    <h3>${anaYerleske.ad}</h3>
                    ${bilgiListesi(anaYerleske)}
                    <a class="harita-link" href="${haritaURL(anaYerleske.haritaSorgu)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">🗺️</span> Google Haritalar'da aç${yeniSekme}</a>
                </div>
                <div class="yerleske-harita">
                    <iframe title="${anaYerleske.ad} konumunu gösteren Google harita" src="https://maps.google.com/maps?q=${encodeURIComponent(anaYerleske.haritaSorgu)}&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>
        </section>`;

    // C) Diğer konumlar
    const digerHTML = `
        <section class="content-section" aria-labelledby="diger-baslik">
            <h2 id="diger-baslik">Diğer Birimler ve Yurt</h2>
            <div class="konum-grid">
                ${digerKonumlar.map(k => `
                    <article class="konum-kart" aria-labelledby="konum-${k.eposta.split('@')[0].replace(/\W/g, '')}">
                        <h3 id="konum-${k.eposta.split('@')[0].replace(/\W/g, '')}">${k.ad}</h3>
                        ${bilgiListesi(k)}
                        <a class="harita-link" href="${haritaURL(k.haritaSorgu)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">🗺️</span> Haritada aç<span class="sr-only">: ${k.ad}</span>${yeniSekme}</a>
                    </article>`).join('')}
            </div>
        </section>`;

    // D) Ulaşım
    const ulasimHTML = `
        <section class="content-section" id="ulasim" aria-labelledby="ulasim-baslik">
            <h2 id="ulasim-baslik" tabindex="-1">Ulaşım</h2>
            <p>Elmalıkent Ana Yerleşkesi'ne toplu taşıma ve özel araçla nasıl gelebileceğinizi aşağıdaki başlıkları açarak inceleyebilirsiniz.</p>

            <details class="ulasim-panel" open>
                <summary>🚇 Toplu Taşıma ile Ulaşım</summary>
                <div class="ulasim-govde">
                    <h3>Metro ve yürüyüş</h3>
                    <p>Üsküdar–Çekmeköy metrosunda <strong>Ümraniye Çarşı</strong> durağında inin ve <strong>3 numaralı çıkıştan</strong> (Kaymakamlık ve Belediye çıkışı) Tunaboyu Sokağı'na çıkın. Belediye ve Kaymakamlık tabelalarını takip ederek Fatih Sultan Mehmet Caddesi boyunca ilerleyin ve Kaymakamlık–Belediye yerleşkesinin içinden geçin. Köprüyü geçtikten sonra Elmalıkent Caddesi boyunca devam edin; yolun sonunda sola dönüp Üniversite Caddesi'nde yaklaşık 150 metre yürüyün. Yerleşke solunuzda kalır.</p>

                    <h3>Otobüs hatları</h3>
                    <div class="otobus-tablo-alani" role="region" tabindex="0" aria-labelledby="otobus-tablo-baslik">
                        <table class="otobus-tablo">
                            <caption id="otobus-tablo-baslik">Yerleşke yakınındaki duraklardan geçen otobüs hatları</caption>
                            <thead><tr><th scope="col">Hat</th><th scope="col">Güzergâh</th><th scope="col">Ümraniye Devlet Hastanesi durağı</th></tr></thead>
                            <tbody>
                                ${otobusHatlari.map(([hat, guz, tip]) => `<tr><th scope="row"><span class="hat-no">${hat}</span></th><td>${guz}</td><td>${durakAciklama[tip]}</td></tr>`).join('')}
                            </tbody>
                        </table>
                    </div>
                    <p class="tablo-notu"><strong>Her iki yön:</strong> sefer, iki istikamette de Ümraniye Devlet Hastanesi durağından geçer. <strong>Yalnızca Üsküdar yönü:</strong> yalnızca Üsküdar istikametine giden seferler bu duraktan geçer. <strong>Hastane önünden:</strong> sefer, Ümraniye Devlet Hastanesi önünden geçer.</p>
                </div>
            </details>

            <details class="ulasim-panel">
                <summary>🚗 Özel Araç ile Ulaşım</summary>
                <div class="ulasim-govde">
                    ${ozelArac.map(([baslik, tarif]) => `<h3>${baslik}</h3><p>${tarif}</p>`).join('')}
                </div>
            </details>
        </section>`;

    // E) İletişim formu
    const formHTML = `
        <section class="content-section" id="form" aria-labelledby="form-baslik">
            <h2 id="form-baslik" tabindex="-1">İletişim Formu</h2>
            <p>Soru, öneri ve talepleriniz için formu doldurun. <span class="zorunlu" aria-hidden="true">*</span> işaretli alanlar zorunludur.</p>
            <div class="form-blok">
                <form class="iletisim-formu" id="iletisim-formu" novalidate>
                    <div id="form-geri-bildirim" class="form-geri-bildirim" tabindex="-1"></div>

                    <div class="form-alan">
                        <label for="f-ad">Adınız ve soyadınız <span class="zorunlu" aria-hidden="true">*</span></label>
                        <input id="f-ad" name="ad" type="text" autocomplete="name" required aria-describedby="f-ad-hata">
                        <span class="alan-hata" id="f-ad-hata"></span>
                    </div>
                    <div class="form-alan">
                        <label for="f-eposta">E-posta adresiniz <span class="zorunlu" aria-hidden="true">*</span></label>
                        <input id="f-eposta" name="eposta" type="email" autocomplete="email" inputmode="email" required aria-describedby="f-eposta-ipucu f-eposta-hata">
                        <span class="alan-ipucu" id="f-eposta-ipucu">Örnek: ad.soyad@ornek.com</span>
                        <span class="alan-hata" id="f-eposta-hata"></span>
                    </div>
                    <div class="form-alan tam">
                        <label for="f-konu">Mesajınızın konusu <span class="zorunlu" aria-hidden="true">*</span></label>
                        <input id="f-konu" name="konu" type="text" required aria-describedby="f-konu-hata">
                        <span class="alan-hata" id="f-konu-hata"></span>
                    </div>
                    <div class="form-alan tam">
                        <label for="f-mesaj">Mesajınız <span class="zorunlu" aria-hidden="true">*</span></label>
                        <textarea id="f-mesaj" name="mesaj" required aria-describedby="f-mesaj-ipucu f-mesaj-hata"></textarea>
                        <span class="alan-ipucu" id="f-mesaj-ipucu">En az 20 karakter yazın.</span>
                        <span class="alan-hata" id="f-mesaj-hata"></span>
                    </div>
                    <div class="onay-alani">
                        <input id="f-kvkk" name="kvkk" type="checkbox" required aria-describedby="f-kvkk-hata">
                        <div>
                            <label for="f-kvkk"><a href="https://www.29mayis.edu.tr/tr/kvkk" target="_blank" rel="noopener noreferrer">KVKK Aydınlatma Metni${yeniSekme}</a>'ni okudum, kişisel verilerimin bu talep kapsamında işlenmesini kabul ediyorum. <span class="zorunlu" aria-hidden="true">*</span></label>
                            <span class="alan-hata" id="f-kvkk-hata"></span>
                        </div>
                    </div>
                    <div class="form-alt">
                        <button type="submit" class="gonder-btn">Gönder</button>
                        <p class="form-bilgi-notu">Gönder'e bastığınızda mesajınız, e-posta uygulamanızda ${ANA_EPOSTA} adresine hazır olarak açılır.</p>
                    </div>
                </form>

                <aside class="form-yan-kart" aria-labelledby="yan-baslik">
                    <h3 id="yan-baslik">Doğru birime ulaşın</h3>
                    <ul>
                        <li><span aria-hidden="true">🎓</span><span>Kayıt ve not işlemleri için <a href="https://obs.29mayis.edu.tr/" target="_blank" rel="noopener noreferrer">Öğrenci Bilgi Sistemi${yeniSekme}</a></span></li>
                        <li><span aria-hidden="true">🏛️</span><span>Resmî başvurular için <a href="https://www.cimer.gov.tr/" target="_blank" rel="noopener noreferrer">CİMER${yeniSekme}</a> veya KEP adresimiz</span></li>
                        <li><span aria-hidden="true">♿</span><span>Engelli öğrencilere yönelik destekler için <a href="engelsiz-ogrenci-birimi.html">Engelsiz Öğrenci Birimi</a></span></li>
                    </ul>
                </aside>
            </div>
        </section>`;

    kapsayici.innerHTML = hizliHTML + anaHTML + digerHTML + ulasimHTML + formHTML;

    // ---------- Üst menüden gelen bağlantılar (#harita, #ulasim, #form) ----------
    // İçerik JS ile sonradan çizildiği için tarayıcı açılışta hedefe kendisi kaydıramaz;
    // ilgili bölüme kaydırıp başlığına odak taşıyoruz (ekran okuyucu ve klavye kullanıcıları için).
    function hedefeGit() {
        const bolum = location.hash && document.getElementById(location.hash.slice(1));
        if (!bolum || !bolum.matches(".content-section")) return;
        const baslik = bolum.querySelector("h2");
        bolum.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        if (baslik) baslik.focus({ preventScroll: true });
    }
    window.addEventListener("hashchange", hedefeGit);
    window.requestAnimationFrame(hedefeGit);

    // ---------- Form doğrulama ----------
    const form = document.getElementById('iletisim-formu');
    const geriBildirim = document.getElementById('form-geri-bildirim');
    const kurallar = [
        ['f-ad', (v) => v.trim().length >= 3 || 'Adınızı ve soyadınızı yazın (en az 3 karakter).'],
        ['f-eposta', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Geçerli bir e-posta adresi yazın. Örnek: ad.soyad@ornek.com'],
        ['f-konu', (v) => v.trim().length >= 3 || 'Mesajınızın konusunu yazın.'],
        ['f-mesaj', (v) => v.trim().length >= 20 || 'Mesajınız en az 20 karakter olmalıdır.'],
        ['f-kvkk', (v, el) => el.checked || 'Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretleyin.']
    ];

    function alanKontrol(id, kural) {
        const el = document.getElementById(id);
        const sonuc = kural(el.value, el);
        const hata = document.getElementById(id + '-hata');
        if (sonuc === true) {
            el.removeAttribute('aria-invalid');
            hata.textContent = '';
            return null;
        }
        el.setAttribute('aria-invalid', 'true');
        hata.textContent = sonuc;
        return { id, mesaj: sonuc };
    }

    // Hatalı alan düzeltilirken mesajı anında kaldır
    kurallar.forEach(([id, kural]) => {
        const el = document.getElementById(id);
        el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => {
            if (el.getAttribute('aria-invalid') === 'true') alanKontrol(id, kural);
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const hatalar = kurallar.map(([id, kural]) => alanKontrol(id, kural)).filter(Boolean);

        if (hatalar.length) {
            geriBildirim.className = 'hata-ozeti';
            geriBildirim.setAttribute('role', 'alert');
            geriBildirim.innerHTML = `<h3>Form gönderilemedi: ${hatalar.length} alanı düzeltmeniz gerekiyor</h3>
                <ul>${hatalar.map(h => `<li><a href="#${h.id}">${h.mesaj}</a></li>`).join('')}</ul>`;
            geriBildirim.focus();
            return;
        }

        const ad = form.ad.value.trim();
        const govde = `${form.mesaj.value.trim()}\n\n—\nGönderen: ${ad}\nE-posta: ${form.eposta.value.trim()}`;
        geriBildirim.className = 'basari-mesaji';
        geriBildirim.setAttribute('role', 'status');
        geriBildirim.textContent = `Teşekkürler ${ad}. Mesajınız e-posta uygulamanızda açılıyor; göndermek için oradaki "Gönder" düğmesine basın.`;
        geriBildirim.focus();
        window.location.href = `mailto:${ANA_EPOSTA}?subject=${encodeURIComponent(form.konu.value.trim())}&body=${encodeURIComponent(govde)}`;
    });

    // Hata özetindeki bağlantılar ilgili alana odaklansın
    geriBildirim.addEventListener('click', (e) => {
        const a = e.target.closest('a[href^="#f-"]');
        if (!a) return;
        e.preventDefault();
        document.getElementById(a.getAttribute('href').slice(1)).focus();
    });
});
