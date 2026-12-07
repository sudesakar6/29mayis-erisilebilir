/* =========================================================
   YEMEKHANE SAYFASI – günlük menü ve haftalık liste
   Veri: js/yemek-listesi-veri.js (window.YEMEK_LISTESI)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const kapsayici = document.getElementById('yemekhane-kapsayici');
    const liste = window.YEMEK_LISTESI;
    const Y = window.YemekYardimci;
    if (!kapsayici || !liste || !Y) return;

    const gunler = liste.gunler;
    const bugun = Y.bugunISO();

    // Açılışta gösterilecek gün: bugün listede varsa bugün, yoksa sıradaki ilk gün, o da yoksa son gün
    let secili = gunler.findIndex(g => g.tarih === bugun);
    const bugunListede = secili !== -1;
    if (!bugunListede) {
        secili = gunler.findIndex(g => g.tarih > bugun);
        if (secili === -1) secili = gunler.length - 1;
    }
    const haftaSonu = [0, 6].includes(new Date().getDay());
    const acilisGunu = secili;
    // Açılış gününe ait açıklama: hafta sonu ya da liste eskimişse kullanıcı bilgilendirilir.
    // Not yalnızca otomatik açılan günde görünür; kullanıcı başka güne geçince gizlenir.
    const listeEski = gunler.length && gunler.every(g => g.tarih < bugun);
    const acilisNotu = listeEski
        ? 'Bu haftanın yemek listesi henüz eklenmedi; son yayımlanan liste gösteriliyor.'
        : (!bugunListede && haftaSonu ? 'Yemekhane hafta sonu hizmet vermez; sıradaki günün menüsü gösteriliyor.' : '');

    const gunDugmeleri = gunler.map((g, i) => `
        <button type="button" class="gun-dugme" data-gun="${i}" aria-pressed="false">
            <span class="gun-dugme-ad">${Y.gunAdi(g.tarih)}</span>
            <span class="gun-dugme-tarih">${Y.kisaTarih(g.tarih)}</span>
        </button>`).join('');

    kapsayici.innerHTML = `
        <section class="content-section gunluk-menu" aria-labelledby="gunluk-baslik">
            <div class="gunluk-ust">
                <div>
                    <p class="ust-etiket">Günün Menüsü</p>
                    <h2 id="gunluk-baslik" class="gunluk-tarih"><span id="secili-tarih"></span> <span id="secili-rozet" class="tarih-rozet" hidden>Bugün</span></h2>
                    ${acilisNotu ? `<p class="bilgi-satiri" id="menu-not">${acilisNotu}</p>` : ''}
                </div>
                <div class="gun-gezinme">
                    <button type="button" class="ok-dugme" id="onceki-gun" aria-label="Önceki gün"><span aria-hidden="true">&lsaquo;</span></button>
                    <button type="button" class="ok-dugme" id="sonraki-gun" aria-label="Sonraki gün"><span aria-hidden="true">&rsaquo;</span></button>
                </div>
            </div>
            <div class="gun-secici" role="group" aria-label="Gün seçin">${gunDugmeleri}</div>

            <article class="menu-kart" aria-labelledby="menu-kart-baslik">
                    <div class="menu-kart-ust">
                        <span class="menu-no" aria-hidden="true">01</span>
                        <h3 id="menu-kart-baslik">${liste.ogun}</h3>
                    </div>
                    <dl class="menu-izgara" id="menu-icerik"></dl>
                    <p class="menu-toplam"><span aria-hidden="true">🔥</span> Toplam: <strong id="menu-toplam"></strong></p>
            </article>
            <p id="menu-duyuru" class="sr-only" role="status" aria-live="polite"></p>
        </section>

        <section class="content-section" aria-labelledby="haftalik-baslik">
            <p class="ust-etiket">Haftalık Liste</p>
            <h2 id="haftalik-baslik">${Y.haftaAraligi(liste)} Yemek Listesi</h2>
            ${Y.haftalikTabloHTML(liste, 'haftalik-baslik')}
            ${liste.not ? `<p class="yemek-not"><span aria-hidden="true">*</span> ${liste.not}</p>` : ''}
        </section>`;

    const elTarih = document.getElementById('secili-tarih');
    const elRozet = document.getElementById('secili-rozet');
    const elIcerik = document.getElementById('menu-icerik');
    const elToplam = document.getElementById('menu-toplam');
    const elDuyuru = document.getElementById('menu-duyuru');
    const btnOnceki = document.getElementById('onceki-gun');
    const btnSonraki = document.getElementById('sonraki-gun');
    const dugmeler = [...kapsayici.querySelectorAll('.gun-dugme')];

    function goster(i, duyur) {
        secili = i;
        const g = gunler[i];
        elTarih.textContent = `${Y.uzunTarih(g.tarih)}, ${Y.gunAdi(g.tarih)}`;
        elRozet.hidden = g.tarih !== bugun;
        const elNot = document.getElementById('menu-not');
        if (elNot) elNot.hidden = i !== acilisGunu;
        elIcerik.innerHTML = g.yemekler.map(([tur, ad, kcal]) => `
            <div class="menu-oge">
                <dt>${Y.TURLER[tur]}</dt>
                <dd><span class="menu-ad">${ad}</span><span class="kcal-hap"><span aria-hidden="true">🔥</span> ${kcal} kcal</span></dd>
            </div>`).join('');
        elToplam.textContent = `${Y.toplamKalori(g)} kcal`;
        dugmeler.forEach((d, j) => d.setAttribute('aria-pressed', String(j === i)));
        btnOnceki.disabled = i === 0;
        btnSonraki.disabled = i === gunler.length - 1;
        if (duyur) elDuyuru.textContent = `${Y.gunAdi(g.tarih)}, ${Y.kisaTarih(g.tarih)} menüsü gösteriliyor.`;
    }

    dugmeler.forEach((d, i) => d.addEventListener('click', () => goster(i, true)));
    btnOnceki.addEventListener('click', () => { if (secili > 0) goster(secili - 1, true); });
    btnSonraki.addEventListener('click', () => { if (secili < gunler.length - 1) goster(secili + 1, true); });

    goster(secili, false);
});
