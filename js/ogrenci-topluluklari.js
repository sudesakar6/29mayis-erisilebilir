/* =========================================================
   ÖĞRENCİ TOPLULUKLARI SAYFASI (html/ogrenci-topluluklari.html)
   Öğrenci sayfasında Kampüs Yaşamı → "Öğrenci Toplulukları" kartındaki bağlantıyla açılır.
   Veri: js/ogrenci-topluluklari-veri.js (window.OGRENCI_TOPLULUKLARI)
   - Sağdaki QR alanı geniş ekranda sayfa kaydırılırken yerinde kalır (position: sticky).
   - Arama ve alan seçimi odağı yerinden oynatmaz; sonuç sayısı role="status" ile duyurulur (WCAG 3.2.2, 4.1.3).
   ========================================================= */
(function () {
    'use strict';

    const kacis = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    // Türkçe karakterleri sadeleştirerek karşılaştır ("çeviri" = "ceviri", "İdeal" = "ideal")
    const sade = (s) => String(s).toLocaleLowerCase('tr')
        .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/i̇/g, 'i')
        .replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u');

    const YENI_SEKME = '<span class="sr-only"> (yeni sekmede açılır)</span>';
    const dis = (href, metin, ek = '') =>
        `<a href="${kacis(href)}" target="_blank" rel="noopener noreferrer">${metin}${ek}${YENI_SEKME}</a>`;

    function kulupHTML(k) {
        const ig = k.ig
            ? `<a class="ot-ig" href="https://www.instagram.com/${kacis(k.ig)}/" target="_blank" rel="noopener noreferrer">@${kacis(k.ig)}<span class="sr-only">, ${kacis(k.ad)} Instagram hesabı</span>${YENI_SEKME}</a>`
            : '<span class="ot-ig-yok">Instagram hesabı yok</span>';
        return `<li class="ot-kulup" data-ad="${kacis(sade(k.ad))}">
                <span class="ot-kulup-ad">${kacis(k.ad)}</span>
                <span class="ot-kulup-bilgi">Kuruluş: ${k.kurulus}</span>
                ${ig}
            </li>`;
    }

    function html() {
        const V = window.OGRENCI_TOPLULUKLARI;
        if (!V) return '';
        const sayi = V.kulupler.length;
        const yeni = V.kulupler.filter(k => k.kurulus === 2026).length;

        let gruplar = '';
        V.kategoriler.forEach(kat => {
            const liste = V.kulupler.filter(k => k.k === kat.id);
            if (!liste.length) return;
            gruplar += `
                <section class="ot-grup" data-kategori="${kat.id}" aria-labelledby="ot-grup-${kat.id}">
                    <h3 id="ot-grup-${kat.id}"><span aria-hidden="true">${kat.ikon}</span> ${kacis(kat.ad)} <span class="ot-grup-sayi">(<span data-sayi>${liste.length}</span> kulüp)</span></h3>
                    <ul class="ot-liste">${liste.map(kulupHTML).join('')}</ul>
                </section>`;
        });

        const secenekler = V.kategoriler.map(kat => `<option value="${kat.id}">${kacis(kat.ad)}</option>`).join('');
        const u = V.uygulama || {};
        const uygulamaBaglanti = u.baglanti
            ? `<a class="ot-qr-buton" href="${kacis(u.baglanti)}" target="_blank" rel="noopener noreferrer">Uygulamayı aç${YENI_SEKME}</a>`
            : '';

        return `
                <div class="ot-duzen">
                    <div class="ot-ana">
                        <p>Öğrenci kulüpleri; akademik, kültürel, sanatsal, sosyal ve sportif alanlarda kendinizi geliştirmenizi, ilgi alanlarınızı keşfetmenizi ve farklı bölümlerden arkadaşlarla birlikte etkinlik düzenlemenizi sağlar. Kulüp çalışmaları organizasyon, iletişim, ekip çalışması ve liderlik becerilerinizi de güçlendirir.</p>

                        <ul class="ot-ozet" aria-label="Kısaca öğrenci toplulukları">
                            <li><strong>${sayi}</strong> <span>kulüp (${kacis(V.donem)})</span></li>
                            <li><strong>${V.kategoriler.length}</strong> <span>ilgi alanı</span></li>
                            <li><strong>${yeni}</strong> <span>kulüp 2026'da kuruldu</span></li>
                        </ul>

                        <h2>Nasıl katılırım?</h2>
                        <ol class="ot-adimlar">
                            <li>Aşağıdaki listeden ilginizi çeken kulübü bulun; ada göre arayabilir ya da alan seçebilirsiniz.</li>
                            <li>Kulübün Instagram hesabından duyurularını ve etkinliklerini takip edin, üyelik için kulüple iletişime geçin.</li>
                            <li>Bütün kulüp etkinlikleri için SKS'nin ${dis(V.etkinlikTakvimi, 'etkinlik takvimine')} ve ${dis(V.instagramSks, 'Instagram hesabına')} bakabilirsiniz.</li>
                            <li>Kendi kulübünüzü kurmak isterseniz ${dis(V.yonerge, 'Öğrenci Etkinlikleri Yönergesi', '<span class="sr-only"> (PDF)</span>')} doğrultusunda SKS'ye başvurun; başvuru formları ${dis(V.formlar, 'SKS Formlar')} sayfasındadır.</li>
                        </ol>
                        <p class="ot-iletisim">Kulüplerle ilgili soru ve talepleriniz için Sağlık, Kültür ve Spor Daire Başkanlığı: <a href="mailto:${kacis(V.eposta)}">${kacis(V.eposta)}</a></p>

                        <h2 id="ot-liste-baslik">Kulüp listesi</h2>
                        <form class="ot-filtre" role="search" aria-labelledby="ot-liste-baslik" onsubmit="return false;">
                            <div class="ot-alan">
                                <label for="ot-ara">Kulüp ara</label>
                                <input type="search" id="ot-ara" autocomplete="off" placeholder="Örn. robotik, hukuk, müzik" aria-describedby="ot-sonuc">
                            </div>
                            <div class="ot-alan">
                                <label for="ot-kategori">İlgi alanı</label>
                                <select id="ot-kategori" aria-describedby="ot-sonuc">
                                    <option value="">Tüm alanlar</option>${secenekler}
                                </select>
                            </div>
                        </form>
                        <p id="ot-sonuc" class="ot-sonuc" role="status">${sayi} kulüp listeleniyor.</p>
                        <div class="ot-gruplar">${gruplar}</div>
                        <p class="ot-kaynak">Kaynak: ${dis(V.kaynak, 'SKS Öğrenci Kulüpleri listesi')} (${kacis(V.donem)} eğitim-öğretim yılı, ${kacis(V.alinmaTarihi)} tarihinde alındı). Alanlara göre gruplama bu sitede yapılmıştır.</p>
                    </div>

                    <aside class="ot-qr" aria-labelledby="ot-qr-baslik">
                        <div class="ot-qr-kart">
                            <h2 id="ot-qr-baslik"><span aria-hidden="true">📱</span> Mobil Uygulama</h2>
                            <p>Kulüpleri ve kampüs yaşamını cebinizden takip edin. Telefonunuzun kamerasını koda doğru tutun.</p>
                            <div class="ot-qr-gorsel">
                                <img src="${kacis(u.qr || '')}" width="200" height="200" alt="${kacis(u.ad || 'Mobil uygulama')} uygulamasını açan QR kod">
                                <div class="ot-qr-yer" hidden><span aria-hidden="true">▦</span> QR kod buraya eklenecek</div>
                            </div>
                            ${uygulamaBaglanti}
                        </div>
                    </aside>
                </div>`;
    }

    function baslat() {
        const bolum = document.getElementById('topluluk-kapsayici');
        if (!bolum) return;
        bolum.innerHTML = html();

        // QR görseli yoksa yer tutucu göster
        const img = bolum.querySelector('.ot-qr-gorsel img');
        const yer = bolum.querySelector('.ot-qr-yer');
        const yerTutucu = () => { img.hidden = true; yer.hidden = false; };
        if (img) {
            img.addEventListener('error', yerTutucu);
            if (img.complete && img.naturalWidth === 0) yerTutucu();
        }

        const ara = bolum.querySelector('#ot-ara');
        const kat = bolum.querySelector('#ot-kategori');
        const sonuc = bolum.querySelector('#ot-sonuc');
        const gruplar = [...bolum.querySelectorAll('.ot-grup')];
        let zamanlayici;

        function suz() {
            const q = sade(ara.value.trim());
            const k = kat.value;
            let toplam = 0;
            gruplar.forEach(g => {
                const kategoriUygun = !k || g.dataset.kategori === k;
                let n = 0;
                g.querySelectorAll('.ot-kulup').forEach(li => {
                    const uygun = kategoriUygun && (!q || li.dataset.ad.includes(q));
                    li.hidden = !uygun;
                    if (uygun) n++;
                });
                g.hidden = n === 0;
                g.querySelector('[data-sayi]').textContent = n;
                toplam += n;
            });
            const alanAdi = k ? kat.options[kat.selectedIndex].text + ' alanında ' : '';
            sonuc.textContent = toplam
                ? `${alanAdi}${toplam} kulüp listeleniyor.`
                : 'Aramanıza uygun kulüp bulunamadı. Farklı bir sözcük deneyin ya da “Tüm alanlar”ı seçin.';
        }

        ara.addEventListener('input', () => { clearTimeout(zamanlayici); zamanlayici = setTimeout(suz, 300); });
        ara.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && ara.value) { e.stopPropagation(); ara.value = ''; suz(); }
        });
        kat.addEventListener('change', suz);
    }

    document.addEventListener('DOMContentLoaded', baslat);
})();
