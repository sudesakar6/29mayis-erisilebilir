/* =========================================================
   PORTAL PENCERESİ – ORTAK MODÜL
   Alt bardaki "Portal" düğmesi ayrı bir sayfa yerine bu pencereyi açar
   (Akademik Takvim penceresi gibi). İçerik: kurum içi hızlı bağlantılar +
   haftalık yemek listesi.
   Gerekenler: css/akademik-takvim.css, js/yemek-listesi-veri.js, script.js > window.A11yModal
   Kullanım: <button type="button" class="system-item" data-portal-yemek>...</button>
   Bağlantı yolları için düğmeye data-kok="../" (html/ altındaki sayfalarda) verilir.
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const tetik = document.querySelector('[data-portal-yemek]');
    const liste = window.YEMEK_LISTESI;
    const Y = window.YemekYardimci;
    if (!tetik || !liste || !Y) return;

    const kok = tetik.getAttribute('data-kok') || '';
    const yeniSekme = '<span class="sr-only"> (yeni sekmede açılır)</span>';
    const baglantilar = [
        ['✉️', 'Webmail', 'https://mail.29mayis.edu.tr/'],
        ['☎️', 'Rehber', 'https://portal.29mayis.edu.tr/telefon'],
        ['👨‍🏫', 'Akademik Bilgi Sistemi', 'https://obs.29mayis.edu.tr/oibs/akademik/login.aspx'],
        ['🎓', 'Öğrenci Bilgi Sistemi', 'https://obs.29mayis.edu.tr/'],
        ['🔑', 'Şifre Sıfırlama', 'https://sifre.29mayis.edu.tr/']
    ];

    document.body.insertAdjacentHTML('beforeend', `
        <div id="portal-modal" class="takvim-modal-overlay" aria-hidden="true">
            <div class="takvim-modal-content portal-modal-icerik" role="dialog" aria-modal="true" aria-labelledby="portal-modal-baslik">
                <button id="btn-portal-kapat" class="modal-kapat-btn" type="button" aria-label="Pencereyi Kapat"><span aria-hidden="true">&times;</span></button>
                <h2 id="portal-modal-baslik" class="takvim-modal-baslik">Kurum İç İletişim Sistemi</h2>

                <h3 id="portal-hizli-baslik" class="portal-alt-baslik">Hızlı Bağlantılar</h3>
                <ul class="portal-baglantilar" aria-labelledby="portal-hizli-baslik">
                    ${baglantilar.map(([ikon, ad, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${ikon}</span> ${ad}${yeniSekme}</a></li>`).join('')}
                </ul>

                <h3 id="portal-yemek-baslik" class="takvim-donem-baslik guz">Haftalık Yemek Listesi <span class="portal-hafta">${Y.haftaAraligi(liste)}</span></h3>
                ${Y.haftalikTabloHTML(liste, 'portal-yemek-baslik')}
                ${liste.not ? `<p class="yemek-not"><span aria-hidden="true">*</span> ${liste.not}</p>` : ''}

                <div class="portal-alt">
                    <a href="${kok}html/yemekhane.html" class="portal-dugme">Günlük Menü ve Yemekhane</a>
                    <a href="https://portal.29mayis.edu.tr/" target="_blank" rel="noopener noreferrer" class="portal-dis-link">Portala giriş yap${yeniSekme}</a>
                </div>
            </div>
        </div>`);

    const modal = document.getElementById('portal-modal');
    const btnKapat = document.getElementById('btn-portal-kapat');
    function ac(dugme) {
        modal.classList.add('active');
        window.A11yModal.open(modal, { returnFocusTo: dugme, focusTarget: btnKapat, onEscape: kapat });
    }
    function kapat() {
        modal.classList.remove('active');
        window.A11yModal.close(modal);
    }
    document.addEventListener('click', (e) => {
        const dugme = e.target.closest('[data-portal-yemek]');
        if (!dugme) return;
        e.preventDefault();
        ac(dugme);
    });
    btnKapat.addEventListener('click', kapat);
    modal.addEventListener('click', (e) => { if (e.target === modal) kapat(); });
});
