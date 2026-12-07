/* =========================================================
   ÖĞRETİM ELEMANI DERS PROGRAMI MODALI (Akademik sayfası)
   Veri: js/hoca-programi-veri.js  (window.HOCA_PROGRAMI_VERI)
   Akış: (Ada göre ara) veya Fakülte -> Bölüm -> Öğretim elemanı -> Haftalık tablo
   Öğrenci sayfasındaki Haftalık Ders Programı penceresiyle aynı yapı ve görünüm:
   - Etiketli yerel <input>/<select> (klavye + ekran okuyucu dostu)
   - Arama sonuçları arama kutusunun hemen altında, düğme listesi olarak
   - Gerçek veri tablosu: <caption>, th scope="col"/"row"
   - Yatay kaydırılan tablo alanı odaklanabilir ve etiketli (WCAG 2.1.1, 1.4.10)
   - Seçim değişiklikleri canlı bölgeyle duyurulur (WCAG 4.1.3)
   - İngilizce ders adları lang="en" ile işaretlenir (WCAG 3.1.2)
   - Odak yönetimi: script.js > window.A11yModal
   Dışarıya: window.HocaProgrami.ac(anahtar?, acanDugme?)  – kadro kartlarındaki düğmeler kullanır
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const VERI = window.HOCA_PROGRAMI_VERI;
    const ANAHTAR = window.HOCA_PROGRAMI_ANAHTAR;
    if (!VERI || !ANAHTAR || !window.A11yModal) return;

    const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
    const KAYIT_ANAHTARI = 'hocaProgramiSecim';
    const H = VERI.hocalar;
    const anahtarDizini = new Map(H.map((h, i) => [h.k, i]));

    // ---------- Yardımcılar ----------
    const kacis = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const INGILIZCE = /\b(the|of|and|to|in|for|introduction|english|survey|literature|economics|economic|principles|analysis|history|writing|reading|skills|theory|methods|calculus|physics|programming|politics|political|international|studies|research|design|language|culture|academic|advanced|world|science|systems|circuits|mathematics|statistics|law|seminar|topics|german|russian|french|spanish|novel|poetry|drama|translation|teaching|learning|linguistics|micro|macro|public|policy|relations|modern|global|thesis|master|doctoral|dissertation|cities|islam|union|discourse)\b/i;
    const dilEtiketi = (ad) => (!/[çğıöşüÇĞİÖŞÜ]/.test(ad) && INGILIZCE.test(ad)) ? ' lang="en"' : '';
    const saat = (n) => String(n).padStart(2, '0');
    const tamAd = (h) => (h.u ? h.u + ' ' : '') + h.a;
    const katla = (s) => ANAHTAR(s).toLocaleLowerCase('tr');

    function dersHTML(d) {
        const [, , , kod, ad, derslik, programlar] = d;
        const prog = programlar.map(i => VERI.programlar[i]);
        return `<div class="dp-ders">
            <span class="dp-ders-kod">${kacis(kod)}</span>
            <span class="dp-ders-ad"${dilEtiketi(ad)}>${kacis(ad)}</span>
            ${derslik ? `<span class="dp-ders-bilgi"><span class="sr-only">Derslik: </span><span aria-hidden="true">📍 </span>${kacis(derslik)}</span>` : ''}
            <span class="dp-ders-bilgi"><span class="sr-only">Program: </span><span aria-hidden="true">🎓 </span>${kacis(prog.join(', '))}</span>
        </div>`;
    }

    function tabloHTML(h, tabloId) {
        if (!h.d.length) return `<p class="dp-bos">Bu öğretim elemanı için yayımlanmış ders bulunmuyor.</p>`;
        const ilk = Math.min(...h.d.map(d => d[1])), son = Math.max(...h.d.map(d => d[2]));
        let satirlar = '';
        for (let s = ilk; s <= son; s++) {
            const hucreler = GUNLER.map((g, gi) => {
                const dersler = h.d.filter(d => d[0] === gi && d[1] <= s && d[2] >= s);
                return dersler.length
                    ? `<td>${dersler.map(dersHTML).join('')}</td>`
                    : `<td class="dp-bos-hucre"><span aria-hidden="true">–</span><span class="sr-only">${g} ${saat(s)}.00: ders yok</span></td>`;
            }).join('');
            satirlar += `<tr><th scope="row" class="dp-saat"><time>${saat(s)}:00</time><span aria-hidden="true"> – </span><span class="sr-only"> ile </span><time>${saat(s)}:50</time></th>${hucreler}</tr>`;
        }
        return `
            <div class="table-responsive dp-tablo-alani" role="region" tabindex="0" aria-labelledby="${tabloId}-baslik">
                <table class="puan-tablosu dp-tablo" id="${tabloId}">
                    <caption id="${tabloId}-baslik" class="sr-only">${kacis(tamAd(h))} haftalık ders programı</caption>
                    <thead><tr><th scope="col">Saat</th>${GUNLER.map(g => `<th scope="col">${g}</th>`).join('')}</tr></thead>
                    <tbody>${satirlar}</tbody>
                </table>
            </div>
            <p class="dp-kaydir-ipucu" aria-hidden="true">↔ Tabloyu yana kaydırarak tüm günleri görebilirsiniz.</p>`;
    }

    // ---------- Modal iskeleti (öğrenci ders programıyla aynı görünüm) ----------
    const modalHTML = `
        <div id="hoca-program-modal" class="takvim-modal-overlay" aria-hidden="true">
            <div class="takvim-modal-content dp-modal-icerik" role="dialog" aria-modal="true" aria-labelledby="hp-modal-baslik" aria-describedby="hp-modal-aciklama">
                <button id="hp-kapat" class="modal-kapat-btn" type="button" aria-label="Pencereyi Kapat"><span aria-hidden="true">&times;</span></button>
                <h2 id="hp-modal-baslik" class="dp-modal-baslik">${kacis(VERI.baslik)}</h2>
                <p id="hp-modal-aciklama" class="dp-aciklama">Öğretim elemanını adıyla arayın ya da fakülte, bölüm ve öğretim elemanını sırayla seçin. Haftalık ders programı tablo olarak gösterilir.</p>

                <div class="hp-arama">
                    <label for="hp-ara">Öğretim elemanı ara</label>
                    <input type="search" id="hp-ara" autocomplete="off" spellcheck="false" placeholder="Örn. Yüceer, Akgül"
                           aria-describedby="hp-ara-ipucu" aria-controls="hp-ara-sonuc">
                    <p id="hp-ara-ipucu" class="dp-ipucu">Ad veya soyadın en az iki harfini yazın; sonuçlar hemen aşağıda listelenir.</p>
                    <div id="hp-ara-sonuc" class="hp-ara-sonuc" hidden></div>
                </div>

                <form class="dp-filtre" id="hp-filtre" novalidate aria-label="Fakülte ve bölüme göre öğretim elemanı seçimi">
                    <div class="dp-alan">
                        <label for="hp-birim">1. Fakülte / Yüksekokul</label>
                        <select id="hp-birim">
                            <option value="">Fakülte veya yüksekokul seçin</option>
                            ${VERI.birimler.map((b, i) => `<option value="${i}">${kacis(b.ad)}</option>`).join('')}
                        </select>
                    </div>
                    <div class="dp-alan">
                        <label for="hp-bolum">2. Bölüm / Program</label>
                        <select id="hp-bolum" disabled aria-describedby="hp-bolum-ipucu"><option value="">Önce fakülte seçin</option></select>
                        <span id="hp-bolum-ipucu" class="dp-ipucu">Fakülte seçildiğinde bölümler listelenir.</span>
                    </div>
                    <div class="dp-alan">
                        <label for="hp-hoca">3. Öğretim elemanı</label>
                        <select id="hp-hoca" disabled aria-describedby="hp-hoca-ipucu"><option value="">Önce bölüm seçin</option></select>
                        <span id="hp-hoca-ipucu" class="dp-ipucu">Bölüm seçildiğinde öğretim elemanları listelenir.</span>
                    </div>
                </form>

                <div class="sr-only" role="status" aria-live="polite" id="hp-durum"></div>

                <section class="dp-sonuc" id="hp-sonuc" aria-labelledby="hp-sonuc-baslik" hidden>
                    <h3 id="hp-sonuc-baslik" class="dp-sonuc-baslik" tabindex="-1"></h3>
                    <p id="hp-sonuc-ozet" class="hp-ozet"></p>
                    <div id="hp-sonuc-govde"></div>
                </section>

                <p class="hp-kaynak">Kaynak: 29mayis.edu.tr
                    <a href="${kacis(VERI.kaynaklar[0])}" target="_blank" rel="noopener noreferrer">lisans<span class="sr-only"> ders programı (yeni sekmede açılır)</span></a>,
                    <a href="${kacis(VERI.kaynaklar[1])}" target="_blank" rel="noopener noreferrer">yüksek lisans<span class="sr-only"> ders programı (yeni sekmede açılır)</span></a> ve
                    <a href="${kacis(VERI.kaynaklar[2])}" target="_blank" rel="noopener noreferrer">doktora<span class="sr-only"> ders programı (yeni sekmede açılır)</span></a>
                    sayfaları, ${kacis(VERI.alinmaTarihi)} itibarıyla. Güncel program için Öğrenci Bilgi Sistemi esas alınır.</p>
            </div>
        </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('hoca-program-modal');
    const btnKapat = document.getElementById('hp-kapat');
    const ara = document.getElementById('hp-ara');
    const araSonuc = document.getElementById('hp-ara-sonuc');
    const selBirim = document.getElementById('hp-birim');
    const selBolum = document.getElementById('hp-bolum');
    const selHoca = document.getElementById('hp-hoca');
    const bolumIpucu = document.getElementById('hp-bolum-ipucu');
    const hocaIpucu = document.getElementById('hp-hoca-ipucu');
    const sonuc = document.getElementById('hp-sonuc');
    const sonucBaslik = document.getElementById('hp-sonuc-baslik');
    const sonucOzet = document.getElementById('hp-sonuc-ozet');
    const sonucGovde = document.getElementById('hp-sonuc-govde');
    const durum = document.getElementById('hp-durum');

    function duyur(m) { durum.textContent = ''; setTimeout(() => { durum.textContent = m; }, 60); }
    function kaydet(i) { try { localStorage.setItem(KAYIT_ANAHTARI, H[i].k); } catch (e) { /* gizli mod vb. */ } }
    function oku() { try { return localStorage.getItem(KAYIT_ANAHTARI); } catch (e) { return null; } }

    const seciliBirim = () => VERI.birimler[selBirim.value];
    const seciliBolum = () => { const b = seciliBirim(); return b && b.bolumler[selBolum.value]; };

    function sonucuGizle() { sonuc.hidden = true; sonucGovde.innerHTML = ''; }

    function bolumleriDoldur(sessiz) {
        const birim = seciliBirim();
        sonucuGizle();
        selHoca.innerHTML = '<option value="">Önce bölüm seçin</option>'; selHoca.disabled = true;
        hocaIpucu.textContent = 'Bölüm seçildiğinde öğretim elemanları listelenir.';
        if (!birim) {
            selBolum.innerHTML = '<option value="">Önce fakülte seçin</option>'; selBolum.disabled = true;
            bolumIpucu.textContent = 'Fakülte seçildiğinde bölümler listelenir.';
            return;
        }
        selBolum.innerHTML = '<option value="">Bölüm seçin</option>' +
            birim.bolumler.map((b, i) => `<option value="${i}">${kacis(b.ad)} (${b.h.length})</option>`).join('');
        selBolum.disabled = false;
        bolumIpucu.textContent = `${birim.bolumler.length} bölüm listelendi.`;
        if (!sessiz) duyur(`${birim.ad} seçildi. ${birim.bolumler.length} bölüm listelendi.`);
    }

    function hocalariDoldur(sessiz) {
        const bolum = seciliBolum();
        sonucuGizle();
        if (!bolum) { selHoca.innerHTML = '<option value="">Önce bölüm seçin</option>'; selHoca.disabled = true; return; }
        selHoca.innerHTML = '<option value="">Öğretim elemanı seçin</option>' +
            bolum.h.map(i => `<option value="${i}">${kacis(tamAd(H[i]))}</option>`).join('');
        selHoca.disabled = false;
        hocaIpucu.textContent = `${bolum.h.length} öğretim elemanı listelendi.`;
        if (!sessiz) duyur(`${bolum.ad} seçildi. ${bolum.h.length} öğretim elemanı listelendi.`);
    }

    function programiGoster(i, odakla) {
        const h = H[i];
        if (!h) return;
        sonucBaslik.textContent = tamAd(h);
        const gunler = [...new Set(h.d.map(d => d[0]))].sort().map(g => GUNLER[g]);
        sonucOzet.textContent = `${h.f}${h.b ? ' · ' + h.b : ''} — Haftada ${h.s} saat ders; ders günleri: ${gunler.join(', ')}.`;
        sonucGovde.innerHTML = tabloHTML(h, 'hp-tablo');
        sonuc.hidden = false;
        kaydet(i);
        duyur(`${tamAd(h)} haftalık ders programı gösteriliyor. Haftada ${h.s} saat ders.`);
        if (odakla) sonucBaslik.focus();
    }

    // Bir öğretim elemanını listelerden seçili hâle getir (arama, kadro kartı veya son seçim)
    function hocayiSec(i, odakla) {
        const h = H[i];
        const bi = VERI.birimler.findIndex(b => b.ad === h.f);
        const bo = bi < 0 ? -1 : VERI.birimler[bi].bolumler.findIndex(b => b.h.includes(i));
        if (bi >= 0 && bo >= 0) {
            selBirim.value = bi; bolumleriDoldur(true);
            selBolum.value = bo; hocalariDoldur(true);
            selHoca.value = i;
        }
        programiGoster(i, odakla);
    }

    selBirim.addEventListener('change', () => bolumleriDoldur(false));
    selBolum.addEventListener('change', () => hocalariDoldur(false));
    selHoca.addEventListener('change', () => { if (selHoca.value !== '') programiGoster(+selHoca.value, false); else sonucuGizle(); });
    document.getElementById('hp-filtre').addEventListener('submit', e => e.preventDefault());

    // ---------- Arama (sonuçlar kutunun hemen altında) ----------
    const aramaDizini = H.map((h, i) => ({ i, anahtar: katla(tamAd(h)) }));
    let zamanlayici = null;
    ara.addEventListener('input', () => {
        clearTimeout(zamanlayici);
        zamanlayici = setTimeout(() => {
            const yazilan = ara.value.trim();
            const q = katla(yazilan);
            if (q.length < 2) { araSonuc.hidden = true; araSonuc.innerHTML = ''; if (!q) duyur('Arama temizlendi.'); return; }
            const terimler = q.split(/\s+/);
            const bulunan = aramaDizini.filter(x => terimler.every(t => x.anahtar.includes(t))).slice(0, 30);
            araSonuc.innerHTML = bulunan.length
                ? `<p class="hp-ara-sayi">${bulunan.length === 30 ? 'İlk 30 sonuç' : bulunan.length + ' sonuç'} · programını görmek için seçin:</p>
                   <ul class="hp-ara-liste">${bulunan.map(x => `<li><button type="button" class="hp-ara-btn" data-i="${x.i}">
                        <span class="hp-ara-ad">${kacis(tamAd(H[x.i]))}</span>
                        <span class="hp-ara-birim">${kacis(H[x.i].b || H[x.i].f)} · haftada ${H[x.i].s} saat</span></button></li>`).join('')}</ul>`
                : '<p class="hp-ara-sayi">Bu adla eşleşen öğretim elemanı bulunamadı.</p>';
            araSonuc.hidden = false;
            duyur(bulunan.length ? `${bulunan.length} öğretim elemanı bulundu.` : 'Sonuç bulunamadı.');
        }, 250);
    });
    ara.addEventListener('search', () => { if (!ara.value) ara.dispatchEvent(new Event('input')); });
    araSonuc.addEventListener('click', e => {
        const b = e.target.closest('.hp-ara-btn');
        if (b) hocayiSec(+b.dataset.i, true);
    });

    // ---------- Aç / Kapat ----------
    let ilkAcilis = true;
    function ac(anahtar, acanDugme) {
        let hedef = null;
        if (anahtar != null && anahtarDizini.has(anahtar)) hedef = anahtarDizini.get(anahtar);
        else if (ilkAcilis) { const k = oku(); if (k && anahtarDizini.has(k)) hedef = anahtarDizini.get(k); }
        ilkAcilis = false;
        if (hedef != null) hocayiSec(hedef, false);
        modal.classList.add('active');
        window.A11yModal.open(modal, {
            returnFocusTo: acanDugme || document.getElementById('btn-hoca-program-ac'),
            focusTarget: anahtar != null && hedef != null ? sonucBaslik : ara,
            onEscape: kapat
        });
    }
    function kapat() { modal.classList.remove('active'); window.A11yModal.close(modal); }

    btnKapat.addEventListener('click', kapat);
    modal.addEventListener('click', e => { if (e.target === modal) kapat(); });

    // Akademik sayfasındaki "Programları Aç" düğmesi ve kadro kartlarındaki "Ders programı" düğmeleri
    document.addEventListener('click', e => {
        const genel = e.target.closest('#btn-hoca-program-ac');
        if (genel) { e.preventDefault(); ac(null, genel); return; }
        const kart = e.target.closest('[data-hoca-programi]');
        if (kart) { e.preventDefault(); ac(kart.getAttribute('data-hoca-programi'), kart); }
    });

    window.HocaProgrami = { ac: (anahtar) => ac(anahtar == null ? null : anahtar, null), varMi: (anahtar) => anahtarDizini.has(anahtar) };

    // Adres #hoca-programi ile açıldıysa (ör. sesli komut) pencereyi aç
    if (location.hash === '#hoca-programi') setTimeout(() => ac(null, null), 120);
});
