/* =========================================================
   HABERLER & ETKİNLİKLER SAYFASI (html/haberler.html)
   Veri: js/haber-veri.js (window.HABER_VERI)   Stil: css/haberler.css

   - Her kayıt bir <article>; başlığı bir aç/kapa düğmesi (aria-expanded).
   - Ana sayfadan gelen bağlantılar: #haber-<id>, #etkinlik-<id>, #duyuru-<id>
     → ilgili kayıt açılır, ekrana kaydırılır ve odak başlığına taşınır.
   - #haberler, #etkinlikler, #duyurular → ilgili bölüme gidilir.
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const veri = window.HABER_VERI;
    if (!veri) return;

    const kacis = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    // Veri yolları site köküne göre yazılır; bu sayfa html/ klasöründe
    const yol = p => /^https?:/.test(p) ? p : (p.indexOf('html/') === 0 ? p.slice(5) : '../' + p);
    const azHareket = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.body.classList.contains('engelsiz-mod');

    function baglantilarHTML(liste) {
        if (!liste || !liste.length) return '';
        return `<ul class="hb-baglantilar">${liste.map(b => {
            const dis = b.dis || /^https?:/.test(b.href);
            return `<li><a href="${kacis(yol(b.href))}"${dis ? ' target="_blank" rel="noopener noreferrer"' : ''}>${kacis(b.metin)}${dis ? '<span class="sr-only"> (yeni sekmede açılır)</span>' : ''}</a></li>`;
        }).join('')}</ul>`;
    }

    function ogeHTML(tur, o) {
        const id = `${tur}-${o.id}`;
        let gorsel = '';
        let meta = '';
        let detayUst = '';
        if (tur === 'haber') {
            gorsel = `<img class="hb-kucuk-resim" src="${kacis(yol(o.resim))}" alt="" width="160" height="110" loading="lazy">`;
            meta = `<span class="category-tag ${kacis(o.kategoriRenk)}">${kacis(o.kategori)}</span> <time>${kacis(o.tarih)}</time>`;
            detayUst = `<figure class="hb-resim"><img src="${kacis(yol(o.resim))}" alt="${kacis(o.resimAlt || '')}" loading="lazy"></figure>`;
        } else {
            gorsel = `<div class="date-box hb-tarih-kutu" aria-hidden="true"><span class="day">${kacis(o.gun)}</span><span class="month">${kacis(o.ay)}</span></div>`;
            if (tur === 'etkinlik') {
                meta = `<time>${kacis(o.tarih)}</time>`;
                detayUst = `<dl class="hb-bilgi">
                    <div><dt>Tarih</dt><dd>${kacis(o.tarih)}</dd></div>
                    <div><dt>Saat</dt><dd>${kacis(o.saat)}</dd></div>
                    <div><dt>Yer</dt><dd>${kacis(o.yer)}</dd></div>
                </dl>`;
            } else {
                meta = `<time>${kacis(o.tarih)}</time> <span aria-hidden="true">·</span> ${kacis(o.birim)}`;
            }
        }
        const altBilgi = tur === 'etkinlik'
            ? `<p class="hb-yer"><span aria-hidden="true">📍</span> ${kacis(o.yer)} <span aria-hidden="true">|</span> <span aria-hidden="true">🕒</span> ${kacis(o.saat)}</p>` : '';
        return `
            <article class="hb-oge hb-${tur}" id="${id}" aria-labelledby="${id}-baslik">
                <div class="hb-oge-ust">
                    ${gorsel}
                    <div class="hb-oge-metin">
                        <p class="hb-meta">${meta}</p>
                        <h3 id="${id}-baslik"><button type="button" class="hb-ac" aria-expanded="false" aria-controls="${id}-detay">
                            <span class="hb-ac-metin">${kacis(o.baslik)}</span>
                            <span class="hb-ac-ipucu"><span class="hb-ac-yazi">Ayrıntılar</span><span class="hb-ok" aria-hidden="true"></span></span>
                        </button></h3>
                        ${altBilgi}
                        <p class="hb-ozet">${kacis(o.ozet)}</p>
                    </div>
                </div>
                <div class="hb-detay" id="${id}-detay" hidden>
                    ${detayUst}
                    ${o.icerik.map(p => `<p>${kacis(p)}</p>`).join('')}
                    ${baglantilarHTML(o.baglantilar)}
                </div>
            </article>`;
    }

    const alanlar = { haber: 'hb-haberler', etkinlik: 'hb-etkinlikler', duyuru: 'hb-duyurular' };
    const kaynak = { haber: veri.haberler, etkinlik: veri.etkinlikler, duyuru: veri.duyurular };
    Object.keys(alanlar).forEach(tur => {
        const el = document.getElementById(alanlar[tur]);
        if (el) el.innerHTML = kaynak[tur].map(o => ogeHTML(tur, o)).join('');
    });

    function ac(dugme, durum) {
        const detay = document.getElementById(dugme.getAttribute('aria-controls'));
        if (!detay) return;
        dugme.setAttribute('aria-expanded', String(durum));
        dugme.querySelector('.hb-ac-yazi').textContent = durum ? 'Kapat' : 'Ayrıntılar';
        detay.hidden = !durum;
        dugme.closest('.hb-oge').classList.toggle('acik', durum);
    }

    document.addEventListener('click', e => {
        const dugme = e.target.closest('.hb-ac');
        if (!dugme) return;
        const acilacak = dugme.getAttribute('aria-expanded') !== 'true';
        ac(dugme, acilacak);
        // Açık kaydın adresi paylaşılabilsin (sayfa kaymadan)
        const id = dugme.closest('.hb-oge').id;
        if (acilacak) history.replaceState(null, '', '#' + id);
    });

    // Sayfa içi gezinme bağlantıları (Haberler / Etkinlikler / Duyurular)
    document.querySelectorAll('.hb-sayfa-ici a').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const hash = a.getAttribute('href');
            history.replaceState(null, '', hash);
            hashGit(hash);
        });
    });

    function hashGit(hash) {
        const ad = decodeURIComponent((hash || '').replace(/^#/, ''));
        if (!ad) return;
        const hedef = document.getElementById(ad);
        if (!hedef) return;
        const davranis = azHareket() ? 'auto' : 'smooth';
        if (hedef.classList.contains('hb-oge')) {
            const dugme = hedef.querySelector('.hb-ac');
            ac(dugme, true);
            hedef.classList.add('vurgulu');
            window.setTimeout(() => hedef.classList.remove('vurgulu'), 2500);
            hedef.scrollIntoView({ behavior: davranis, block: 'start' });
            dugme.focus({ preventScroll: true });
        } else {
            // Bölüm: başlığına odaklan
            const baslik = hedef.querySelector('h2') || hedef;
            if (!baslik.hasAttribute('tabindex')) baslik.setAttribute('tabindex', '-1');
            hedef.scrollIntoView({ behavior: davranis, block: 'start' });
            baslik.focus({ preventScroll: true });
        }
    }

    // İçerik JS ile oluştuğu için tarayıcının kendi kaydırması işe yaramaz; burada yapılır
    if (window.location.hash) window.setTimeout(() => hashGit(window.location.hash), 60);
    window.addEventListener('hashchange', () => hashGit(window.location.hash));
});
