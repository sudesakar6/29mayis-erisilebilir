/* =========================================================
   HAFTALIK DERS PROGRAMI MODALI (Öğrenci sayfası)
   Veri: js/ders-programi-veri.js  (window.DERS_PROGRAMI_VERI)
   Akış: Fakülte / Yüksekokul -> Bölüm (Program) -> Sınıf -> Haftalık tablo
   Erişilebilirlik:
   - Etiketli yerel <select> ve radyo düğmeleri (klavye + ekran okuyucu dostu)
   - Gerçek veri tablosu: <caption>, th scope="col"/"row"
   - Yatay kaydırılan tablo alanı odaklanabilir ve etiketli (WCAG 2.1.1, 1.4.10)
   - Seçim değişiklikleri modal içindeki canlı bölgeyle duyurulur (WCAG 4.1.3)
   - İngilizce ders adları lang="en" ile işaretlenir (WCAG 3.1.2)
   - Odak yönetimi: script.js > window.A11yModal
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const VERI = window.DERS_PROGRAMI_VERI;
    const btnAc = document.getElementById('btn-program-ac');
    if (!VERI || !btnAc) return;

    const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
    const KAYIT_ANAHTARI = 'dersProgramiSecim';

    // ---------- Yardımcılar ----------
    const kacis = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    // Türkçeye özgü harf içermeyen ve yaygın İngilizce sözcük geçen adlar İngilizce kabul edilir
    const INGILIZCE = /\b(the|of|and|to|in|for|introduction|english|survey|literature|economics|economic|principles|analysis|history|writing|reading|skills|theory|methods|calculus|physics|programming|politics|political|international|studies|research|design|language|culture|academic|advanced|world|science|systems|circuits|mathematics|statistics|law|seminar|topics|german|russian|french|novel|poetry|drama|translation|teaching|learning|linguistics|micro|macro|public|policy|relations|modern|global)\b/i;
    const dilEtiketi = (ad) => (!/[çğıöşüÇĞİÖŞÜ]/.test(ad) && INGILIZCE.test(ad)) ? ' lang="en"' : '';

    const sinifAdi = (n) => `${n}. Sınıf`;

    function dersHTML(idx) {
        const [kod, ad, derslik, hoca] = VERI.dersler[idx];
        return `<div class="dp-ders">
            <span class="dp-ders-kod">${kacis(kod)}</span>
            <span class="dp-ders-ad"${dilEtiketi(ad)}>${kacis(ad)}</span>
            ${derslik ? `<span class="dp-ders-bilgi"><span class="sr-only">Derslik: </span><span aria-hidden="true">📍 </span>${kacis(derslik)}</span>` : ''}
            ${hoca ? `<span class="dp-ders-bilgi"><span class="sr-only">Öğretim elemanı: </span><span aria-hidden="true">👤 </span>${kacis(hoca)}</span>` : ''}
        </div>`;
    }

    function tabloHTML(program, baslik, tabloId) {
        if (!program || !program.length) {
            return `<p class="dp-bos">Bu sınıf için yayımlanmış ders bulunmuyor.</p>`;
        }
        const satirlar = program.map(([bas, bit, gunler]) => {
            const hucreler = gunler.map((dersler, g) => dersler.length
                ? `<td>${dersler.map(dersHTML).join('')}</td>`
                : `<td class="dp-bos-hucre"><span aria-hidden="true">–</span><span class="sr-only">${GUNLER[g]} ${bas}: ders yok</span></td>`
            ).join('');
            return `<tr><th scope="row" class="dp-saat"><time>${bas}</time><span aria-hidden="true"> – </span><span class="sr-only"> ile </span><time>${bit}</time></th>${hucreler}</tr>`;
        }).join('');

        return `
            <div class="table-responsive dp-tablo-alani" role="region" tabindex="0" aria-labelledby="${tabloId}-baslik">
                <table class="puan-tablosu dp-tablo" id="${tabloId}">
                    <caption id="${tabloId}-baslik" class="sr-only">${kacis(baslik)}</caption>
                    <thead>
                        <tr><th scope="col">Saat</th>${GUNLER.map(g => `<th scope="col">${g}</th>`).join('')}</tr>
                    </thead>
                    <tbody>${satirlar}</tbody>
                </table>
            </div>
            <p class="dp-kaydir-ipucu" aria-hidden="true">↔ Tabloyu yana kaydırarak tüm günleri görebilirsiniz.</p>`;
    }

    // ---------- Modal iskeleti (Akademik Takvim modalıyla aynı görünüm) ----------
    const birimSecenekleri = VERI.birimler.map((b, i) => `<option value="${i}">${kacis(b.ad)}</option>`).join('');

    const modalHTML = `
        <div id="program-modal" class="takvim-modal-overlay" aria-hidden="true">
            <div class="takvim-modal-content dp-modal-icerik" role="dialog" aria-modal="true" aria-labelledby="program-modal-baslik" aria-describedby="program-modal-aciklama">
                <button id="btn-program-kapat" class="modal-kapat-btn" type="button" aria-label="Pencereyi Kapat"><span aria-hidden="true">&times;</span></button>
                <h2 id="program-modal-baslik" class="dp-modal-baslik">${kacis(VERI.baslik)}</h2>
                <p id="program-modal-aciklama" class="dp-aciklama">Önce fakülte veya yüksekokulu, ardından bölümü ve sınıfı seçin. Haftalık program tablo olarak gösterilir.</p>

                <form class="dp-filtre" id="dp-filtre" novalidate>
                    <div class="dp-alan">
                        <label for="dp-birim">1. Fakülte / Yüksekokul</label>
                        <select id="dp-birim">
                            <option value="">Fakülte veya yüksekokul seçin</option>
                            ${birimSecenekleri}
                        </select>
                    </div>
                    <div class="dp-alan">
                        <label for="dp-bolum">2. Bölüm / Program</label>
                        <select id="dp-bolum" disabled aria-describedby="dp-bolum-ipucu">
                            <option value="">Önce fakülte seçin</option>
                        </select>
                        <span id="dp-bolum-ipucu" class="dp-ipucu">Fakülte seçildiğinde bölümler listelenir.</span>
                    </div>
                    <fieldset class="dp-alan dp-sinif-grubu" id="dp-sinif-grubu" disabled>
                        <legend>3. Sınıf</legend>
                        <div class="dp-sinif-secenekleri" id="dp-sinif-secenekleri">
                            <span class="dp-ipucu">Önce bölüm seçin.</span>
                        </div>
                    </fieldset>
                </form>

                <div class="sr-only" role="status" aria-live="polite" id="dp-durum"></div>

                <section class="dp-sonuc" id="dp-sonuc" aria-labelledby="dp-sonuc-baslik" hidden>
                    <h3 id="dp-sonuc-baslik" class="dp-sonuc-baslik" tabindex="-1"></h3>
                    <div id="dp-sonuc-govde"></div>
                </section>

                <details class="dp-ortak">
                    <summary>Üniversite Ortak Seçmeli Dersler (tüm bölümlere açık)</summary>
                    <div class="dp-ortak-govde">
                        ${tabloHTML(VERI.ortak, 'Üniversite ortak seçmeli derslerin haftalık programı', 'dp-ortak-tablo')}
                    </div>
                </details>
            </div>
        </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('program-modal');
    const btnKapat = document.getElementById('btn-program-kapat');
    const selBirim = document.getElementById('dp-birim');
    const selBolum = document.getElementById('dp-bolum');
    const sinifGrubu = document.getElementById('dp-sinif-grubu');
    const sinifKutusu = document.getElementById('dp-sinif-secenekleri');
    const sonuc = document.getElementById('dp-sonuc');
    const sonucBaslik = document.getElementById('dp-sonuc-baslik');
    const sonucGovde = document.getElementById('dp-sonuc-govde');
    const durum = document.getElementById('dp-durum');
    const bolumIpucu = document.getElementById('dp-bolum-ipucu');

    function duyur(mesaj) {
        durum.textContent = '';
        window.setTimeout(() => { durum.textContent = mesaj; }, 60);
    }

    function kaydet(secim) {
        try { localStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(secim)); } catch (e) { /* gizli mod vb. */ }
    }
    function oku() {
        try { return JSON.parse(localStorage.getItem(KAYIT_ANAHTARI)) || null; } catch (e) { return null; }
    }

    const seciliBirim = () => VERI.birimler[selBirim.value];
    const seciliProgram = () => { const b = seciliBirim(); return b && b.programlar[selBolum.value]; };

    function sonucuGizle() {
        sonuc.hidden = true;
        sonucGovde.innerHTML = '';
    }

    function bolumleriDoldur() {
        const birim = seciliBirim();
        sonucuGizle();
        sinifKutusu.innerHTML = '<span class="dp-ipucu">Önce bölüm seçin.</span>';
        sinifGrubu.disabled = true;

        if (!birim) {
            selBolum.innerHTML = '<option value="">Önce fakülte seçin</option>';
            selBolum.disabled = true;
            bolumIpucu.textContent = 'Fakülte seçildiğinde bölümler listelenir.';
            return;
        }
        selBolum.innerHTML = '<option value="">Bölüm seçin</option>' +
            birim.programlar.map((p, i) => `<option value="${i}">${kacis(p.ad)}</option>`).join('');
        selBolum.disabled = false;
        bolumIpucu.textContent = `${birim.programlar.length} bölüm listelendi.`;
        duyur(`${birim.ad} seçildi. ${birim.programlar.length} bölüm listelendi.`);
    }

    function siniflariDoldur() {
        const program = seciliProgram();
        sonucuGizle();
        if (!program) {
            sinifKutusu.innerHTML = '<span class="dp-ipucu">Önce bölüm seçin.</span>';
            sinifGrubu.disabled = true;
            return;
        }
        const siniflar = Object.keys(program.siniflar).sort();
        sinifKutusu.innerHTML = siniflar.map(n => `
            <label class="dp-sinif-secenek">
                <input type="radio" name="dp-sinif" value="${n}">
                <span>${sinifAdi(n)}</span>
            </label>`).join('') +
            (siniflar.length < 4 ? `<p class="dp-ipucu dp-sinif-not">Bu program için yalnızca ${siniflar.map(sinifAdi).join(', ')} ders programı yayımlanmıştır.</p>` : '');
        sinifGrubu.disabled = false;
        duyur(`${program.ad} seçildi. ${siniflar.length} sınıf seçeneği var.`);
    }

    function programiGoster(sinif, odakla) {
        const birim = seciliBirim();
        const program = seciliProgram();
        if (!program || !program.siniflar[sinif]) return;

        const baslik = `${program.ad} – ${sinifAdi(sinif)}`;
        sonucBaslik.textContent = baslik;
        sonucGovde.innerHTML = tabloHTML(program.siniflar[sinif], `${baslik} haftalık ders programı (${birim.ad})`, 'dp-sonuc-tablo');
        sonuc.hidden = false;

        kaydet({ birim: selBirim.value, bolum: selBolum.value, sinif });
        duyur(`${baslik} haftalık ders programı gösteriliyor.`);
        if (odakla) sonucBaslik.focus();
    }

    selBirim.addEventListener('change', bolumleriDoldur);
    selBolum.addEventListener('change', siniflariDoldur);
    sinifKutusu.addEventListener('change', (e) => {
        if (e.target.name === 'dp-sinif') programiGoster(e.target.value, false);
    });
    document.getElementById('dp-filtre').addEventListener('submit', (e) => e.preventDefault());

    // Son seçimi geri yükle (yalnızca bu tarayıcıda, kolaylık amaçlı)
    function secimiGeriYukle() {
        const s = oku();
        if (!s || !VERI.birimler[s.birim]) return;
        selBirim.value = s.birim; bolumleriDoldur();
        if (!seciliBirim().programlar[s.bolum]) return;
        selBolum.value = s.bolum; siniflariDoldur();
        const radyo = sinifKutusu.querySelector(`input[value="${s.sinif}"]`);
        if (radyo) { radyo.checked = true; programiGoster(s.sinif, false); }
    }

    // ---------- Aç / Kapat ----------
    let ilkAcilis = true;
    function ac(e) {
        if (e) e.preventDefault();
        if (ilkAcilis) { secimiGeriYukle(); ilkAcilis = false; }
        modal.classList.add('active');
        window.A11yModal.open(modal, { returnFocusTo: btnAc, focusTarget: selBirim, onEscape: kapat });
    }
    function kapat() {
        modal.classList.remove('active');
        window.A11yModal.close(modal);
    }

    btnAc.addEventListener('click', ac);
    btnKapat.addEventListener('click', kapat);
    modal.addEventListener('click', (e) => { if (e.target === modal) kapat(); });
});
