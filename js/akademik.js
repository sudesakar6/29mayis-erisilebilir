document.addEventListener("DOMContentLoaded", () => {

    // 1. AKADEMİK BİRİMLER
    const akademikBirimler = [
        { ad: "Edebiyat Fakültesi", ikon: "🏛️" },
        { ad: "Eğitim Fakültesi", ikon: "📝" },
        { ad: "Hukuk Fakültesi", ikon: "⚖️" },
        { ad: "İktisadi ve İdari Bilimler Fakültesi", ikon: "📊" },
        { ad: "İlahiyat Fakültesi", ikon: "🕌" },
        { ad: "Mühendislik ve Doğa Bilimleri Fakültesi", ikon: "⚙️" },
        { ad: "Sosyal Bilimler Enstitüsü", ikon: "🎓" },
        { ad: "Bilişim Teknolojileri MYO", ikon: "💻" },
        { ad: "Yabancı Diller Yüksekokulu", ikon: "🌍" }
    ];

    const akademikKapsayici = document.getElementById('akademik-kapsayici');
    if (!akademikKapsayici) return;

    const kacis = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    // Not: Birim kartlarının gerçek alt sayfaları henüz hazır değil; bu yüzden tıklanamayan
    // kart (div) kullanılır ve Tab sırasına girmez.
    let birimlerHTML = `
        <section class="content-section" aria-labelledby="birimler-baslik">
            <h2 id="birimler-baslik">Akademik Birimler</h2>
            <p>Üniversitemiz bünyesinde eğitim veren fakülteler, enstitüler ve yüksekokullar.</p>
            <div class="akademik-grid">`;
    akademikBirimler.forEach(birim => {
        birimlerHTML += `<div class="akademik-card is-placeholder"><span class="card-icon" aria-hidden="true">${birim.ikon}</span><h3>${birim.ad}</h3></div>`;
    });
    birimlerHTML += `</div></section>`;

    // 2. AKADEMİK KADRO (veri: js/akademik-kadro-veri.js)
    const K = window.AKADEMIK_KADRO;
    const kadroHTML = `
        <section class="content-section kd" id="kadro" aria-labelledby="kadro-baslik">
            <h2 id="kadro-baslik">Akademik Kadro</h2>
            <p>Öğretim elemanını adıyla arayabilir ya da fakülte ve bölüm seçerek o bölümün tüm kadrosunu iletişim bilgileriyle görüntüleyebilirsiniz.</p>
            ${K ? `
            <div class="kd-arama">
                <label for="kd-ara">Öğretim elemanı ara</label>
                <input type="search" id="kd-ara" autocomplete="off" spellcheck="false"
                       placeholder="Örn. Gümüş, Türkmen" aria-describedby="kd-ara-ipucu" aria-controls="kd-ara-sonuc">
                <p id="kd-ara-ipucu" class="kd-ipucu">Ad veya soyadın en az iki harfini yazın; tüm fakültelerde aranır.</p>
                <div id="kd-ara-sonuc" class="kd-ara-sonuc" hidden></div>
            </div>

            <form class="kd-filtre" id="kd-filtre" novalidate aria-label="Fakülte ve bölüme göre akademik kadro">
                <div class="kd-alan">
                    <label for="kd-fak">1. Fakülte / Yüksekokul</label>
                    <select id="kd-fak"></select>
                </div>
                <div class="kd-alan">
                    <label for="kd-bol">2. Bölüm / Program</label>
                    <select id="kd-bol" disabled aria-describedby="kd-bol-ipucu"><option value="">Önce fakülte seçin</option></select>
                    <span id="kd-bol-ipucu" class="kd-ipucu">Fakülte seçildiğinde bölümler listelenir.</span>
                </div>
            </form>

            <p id="kd-durum" class="sr-only" role="status" aria-live="polite" aria-atomic="true"></p>

            <div id="kd-liste-alani" class="kd-sonuc" hidden>
                <h3 id="kd-liste-baslik" class="kd-sonuc-baslik"></h3>
                <div id="kd-liste" class="kd-sonuc-govde"></div>
            </div>

            <p class="kd-kaynak">Kaynak: <a href="${kacis(K.kaynak)}" target="_blank" rel="noopener noreferrer">29mayis.edu.tr Akademik Kadro sayfası<span class="sr-only"> (yeni sekmede açılır)</span></a>, ${kacis(K.tarih)} itibarıyla.</p>
            ` : `<p>Akademik kadro bilgileri şu anda yüklenemedi.</p>`}
        </section>`;

    // 3. ÖĞRETİM ELEMANI DERS PROGRAMLARI (veri: js/hoca-programi-veri.js, pencere: js/hoca-programi.js)
    const HP = window.HOCA_PROGRAMI_VERI;
    const hpAnahtar = window.HOCA_PROGRAMI_ANAHTAR;
    const hpVar = new Set(HP && hpAnahtar ? HP.hocalar.map(h => h.k) : []);
    const hocaProgramHTML = HP ? `
        <section class="content-section" id="hoca-programi" aria-labelledby="hoca-programi-baslik">
            <h2 id="hoca-programi-baslik">Öğretim Elemanı Ders Programları</h2>
            <div class="takvim-container">
                <div class="takvim-info">
                    <span class="takvim-icon" aria-hidden="true">🗓️</span>
                    <div>
                        <h3>${kacis(HP.baslik)}</h3>
                        <p>${HP.hocalar.length} öğretim elemanının haftalık ders saatleri: fakülte, bölüm ve öğretim elemanı seçerek ya da adla arayarak görüntüleyin.</p>
                    </div>
                </div>
                <button id="btn-hoca-program-ac" class="takvim-btn" type="button" aria-haspopup="dialog">Programları Aç <span aria-hidden="true">→</span></button>
            </div>
        </section>` : '';

    // Kadro kartında, ders programı olan öğretim elemanı için pencereyi o kişiyle açan düğme
    function programDugmesi(k) {
        if (!hpAnahtar) return '';
        const anahtar = hpAnahtar(k.a);
        if (!hpVar.has(anahtar)) return '';
        const ad = `${k.u ? k.u + ' ' : ''}${k.a}`;
        return `<button type="button" class="kd-program-btn" data-hoca-programi="${kacis(anahtar)}" aria-haspopup="dialog"><span aria-hidden="true">🗓️</span> Ders programı<span class="sr-only">: ${kacis(ad)}</span></button>`;
    }

    const takvimHTML = `
        <section class="content-section" aria-labelledby="takvim-baslik">
            <h2 id="takvim-baslik">Akademik Takvim</h2>
            <div class="takvim-container">
                <div class="takvim-info">
                    <span class="takvim-icon" aria-hidden="true">📅</span>
                    <div>
                        <h3>2026-2027 Eğitim Öğretim Yılı</h3>
                        <p>Güz ve bahar yarıyıllarına ait ders kayıt, sınav ve tatil günlerini içeren akademik takvim.</p>
                    </div>
                </div>
                <button type="button" class="takvim-btn" aria-haspopup="dialog" data-akademik-takvim>Takvimi Görüntüle <span aria-hidden="true">→</span></button>
            </div>
        </section>`;

    akademikKapsayici.innerHTML = birimlerHTML + kadroHTML + hocaProgramHTML + takvimHTML;
    if (!K) return;

    // ---------- Kadro arayüzü ----------
    const fakSec = document.getElementById('kd-fak');
    const bolSec = document.getElementById('kd-bol');
    const bolIpucu = document.getElementById('kd-bol-ipucu');
    const listeAlan = document.getElementById('kd-liste-alani');
    const listeBaslik = document.getElementById('kd-liste-baslik');
    const liste = document.getElementById('kd-liste');
    const durum = document.getElementById('kd-durum');
    const ara = document.getElementById('kd-ara');
    const araSonuc = document.getElementById('kd-ara-sonuc');
    const sayi = b => b.kisiler.length;

    function bildir(m) { durum.textContent = ''; setTimeout(() => { durum.textContent = m; }, 40); }

    function basHarfler(ad) {
        const p = ad.split(/\s+/).filter(Boolean);
        return ((p[0] || '')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toLocaleUpperCase('tr-TR');
    }

    function kisiKarti(k, etiket) {
        const ad = `${k.u ? k.u + ' ' : ''}${k.a}`;
        const satirlar = [];
        if (etiket) satirlar.push(`<div><dt>Birim</dt><dd>${kacis(etiket)}</dd></div>`);
        if (k.d) satirlar.push(`<div><dt>Doktora</dt><dd>${kacis(k.d)}</dd></div>`);
        if (k.e) satirlar.push(`<div><dt>E-posta</dt><dd><a href="mailto:${kacis(k.e)}">${kacis(k.e)}</a></dd></div>`);
        if (k.o) satirlar.push(`<div><dt>Oda</dt><dd>${kacis(k.o)}</dd></div>`);
        const profil = k.p ? `<a class="kd-profil" href="https://www.29mayis.edu.tr/tr/akademik-kadro/${kacis(k.p)}" target="_blank" rel="noopener noreferrer">Resmî profil<span class="sr-only">: ${kacis(ad)} (yeni sekmede açılır)</span> <span aria-hidden="true">↗</span></a>` : '';
        return `<li class="kd-kisi">
            <span class="kd-bas" aria-hidden="true">${kacis(basHarfler(k.a))}</span>
            <div class="kd-kisi-icerik">
                <h4>${k.u ? `<span class="kd-unvan">${kacis(k.u)}</span> ` : ''}${kacis(k.a)}</h4>
                ${satirlar.length ? `<dl>${satirlar.join('')}</dl>` : ''}
                ${programDugmesi(k)}${profil}
            </div>
        </li>`;
    }

    function kisilerHTML(kisiler, etiketFn) {
        const tam = kisiler.filter(k => !k.yz), yari = kisiler.filter(k => k.yz);
        let h = '';
        if (tam.length) h += `<ul class="kd-kisiler">${tam.map(k => kisiKarti(k, etiketFn && etiketFn(k))).join('')}</ul>`;
        if (yari.length) {
            h += `<h4 class="kd-alt-baslik">Yarı zamanlı öğretim elemanları <span class="kd-sayi">(${yari.length})</span></h4>
                  <ul class="kd-yari">${yari.map(k => `<li>${k.u ? `<span class="kd-unvan">${kacis(k.u)}</span> ` : ''}${kacis(k.a)}${etiketFn ? ` <span class="kd-yari-birim">· ${kacis(etiketFn(k))}</span>` : ''} ${programDugmesi(k)}</li>`).join('')}</ul>`;
        }
        return h;
    }

    // Fakülte listesi
    fakSec.innerHTML = '<option value="">Fakülte veya yüksekokul seçin</option>' +
        K.fakulteler.map((f, i) => `<option value="${i}">${kacis(f.ad)}</option>`).join('');

    function listeGoster(f, b) {
        const n = sayi(b);
        listeBaslik.textContent = `${b.ad} · ${n} öğretim elemanı`;
        liste.innerHTML = kisilerHTML(b.kisiler);
        listeAlan.hidden = false;
        bildir(`${f.ad}, ${b.ad}: ${n} öğretim elemanı listelendi.`);
    }

    fakSec.addEventListener('change', () => {
        listeAlan.hidden = true;
        const f = K.fakulteler[fakSec.value];
        if (!f) {
            bolSec.innerHTML = '<option value="">Önce fakülte seçin</option>';
            bolSec.disabled = true;
            bolIpucu.textContent = 'Fakülte seçildiğinde bölümler listelenir.';
            return;
        }
        // Aynı bölüme bağlı programlar <optgroup> altında toplanır
        let html = '<option value="">Bölüm veya program seçin</option>';
        let grup = null;
        f.birimler.forEach((b, j) => {
            if (b.bolum !== grup) {
                if (grup) html += '</optgroup>';
                if (b.bolum) html += `<optgroup label="${kacis(b.bolum)}">`;
                grup = b.bolum || null;
            }
            html += `<option value="${j}">${kacis(b.ad)} (${sayi(b)})</option>`;
        });
        if (grup) html += '</optgroup>';
        bolSec.innerHTML = html;
        bolSec.disabled = false;
        bolIpucu.textContent = `${f.birimler.length} bölüm listelendi.`;
        if (f.birimler.length === 1) {
            bolSec.value = '0';
            listeGoster(f, f.birimler[0]);
        } else {
            bildir(`${f.ad} seçildi. ${f.birimler.length} bölüm listelendi.`);
        }
    });

    bolSec.addEventListener('change', () => {
        const f = K.fakulteler[fakSec.value];
        const b = f && f.birimler[bolSec.value];
        if (b) listeGoster(f, b); else listeAlan.hidden = true;
    });

    // ---------- İsimle arama (sonuçlar arama kutusunun hemen altında) ----------
    const katla = s => String(s).toLocaleLowerCase('tr-TR')
        .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[âà]/g, 'a');
    const herkes = [];
    K.fakulteler.forEach(f => f.birimler.forEach(b => b.kisiler.forEach(k =>
        herkes.push({ k, etiket: `${f.ad} · ${b.ad}`, anahtar: katla(`${k.u} ${k.a}`) }))));

    let zamanlayici;
    ara.addEventListener('input', () => {
        clearTimeout(zamanlayici);
        zamanlayici = setTimeout(() => {
            const yazilan = ara.value.trim();
            const q = katla(yazilan);
            if (q.length < 2) {
                araSonuc.hidden = true; araSonuc.innerHTML = '';
                if (!q) bildir('Arama temizlendi.');
                return;
            }
            const terimler = q.split(/\s+/);
            const bulunan = herkes.filter(x => terimler.every(t => x.anahtar.includes(t)));
            const etiketler = new Map(bulunan.map(x => [x.k, x.etiket]));
            araSonuc.innerHTML = `<h3 class="kd-sonuc-baslik">“${kacis(yazilan)}” araması · ${bulunan.length} sonuç</h3>
                <div class="kd-sonuc-govde">${bulunan.length
                    ? kisilerHTML(bulunan.map(x => x.k), k => etiketler.get(k))
                    : '<p class="kd-yok">Bu adla eşleşen öğretim elemanı bulunamadı.</p>'}</div>`;
            araSonuc.hidden = false;
            bildir(bulunan.length ? `${bulunan.length} öğretim elemanı bulundu.` : 'Sonuç bulunamadı.');
        }, 250);
    });
    ara.addEventListener('keydown', e => {
        if (e.key === 'Escape' && ara.value) { e.preventDefault(); ara.value = ''; ara.dispatchEvent(new Event('input')); }
    });
    // Tarayıcının × düğmesiyle temizlenince de sonuçları kapat
    ara.addEventListener('search', () => { if (!ara.value) ara.dispatchEvent(new Event('input')); });

    // Adres #kadro ile açıldıysa bölüme git (içerik JS ile oluştuğu için tarayıcı kaydıramaz)
    if (location.hash === '#kadro') {
        setTimeout(() => document.getElementById('kadro').scrollIntoView({ block: 'start' }), 50);
    }
});
