/* =========================================================
   AKADEMİK TAKVİM – ORTAK MODÜL
   Kullanan sayfalar: html/ogrenci.html, html/akademik.html
   Stil: css/akademik-takvim.css | Odak yönetimi: script.js > window.A11yModal

   Kullanım: Takvimi açacak düğmeye data-akademik-takvim özniteliği verin:
       <button type="button" class="takvim-btn" data-akademik-takvim>Takvimi İncele</button>
   Düğme sayfaya sonradan (innerHTML ile) eklense de çalışır.

   Tarihleri güncellemek için yalnızca aşağıdaki TAKVIM dizisini düzenleyin;
   iki sayfa da otomatik güncellenir.
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

    const TAKVIM_BASLIK = '2026-2027 Akademik Takvim';
    const TAKVIM = [
        {
            donem: 'Güz Yarıyılı', renk: 'guz',
            satirlar: [
                ['Kayıt Yenileme ve Derse Yazılma', '14 - 22 Eylül 2026'],
                ['Derslerin Başlaması', '21 Eylül 2026'],
                ['Ara Sınav Haftası', '09 - 13 Kasım 2026'],
                ['Derslerin Sona Ermesi', '25 Aralık 2026'],
                ['Yarıyıl Sonu Sınavları', '28 Aralık 2026 - 08 Ocak 2027'],
                ['Bütünleme Sınavları', '11 - 15 Ocak 2027'],
                ['Mezuniyet İçin Ek Sınav', '18 - 19 Ocak 2027']
            ]
        },
        {
            donem: 'Bahar Yarıyılı', renk: 'bahar',
            satirlar: [
                ['Kayıt Yenileme ve Derse Yazılma', '18 - 26 Ocak 2027'],
                ['Derslerin Başlaması', '25 Ocak 2027'],
                ['Ara Sınav Haftası', '22 - 26 Mart 2027'],
                ['Derslerin Sona Ermesi', '7 Mayıs 2027'],
                ['Yarıyıl Sonu Sınavları', '8 - 15 Mayıs 2027'],
                ['Bütünleme Sınavları', '24 - 28 Mayıs 2027'],
                ['Mezuniyet İçin Ek Sınav', '29 - 31 Mayıs 2027']
            ]
        }
    ];

    // Sayfada takvim düğmesi yoksa modalı hiç oluşturma.
    // (Bu dosya, düğmeyi oluşturan sayfa betiğinden SONRA yüklenmelidir.)
    if (!document.querySelector('[data-akademik-takvim]')) return;

    const donemHTML = TAKVIM.map((d, i) => `
        <h3 id="takvim-donem-${i}" class="takvim-donem-baslik ${d.renk}">${d.donem}</h3>
        <div class="table-responsive">
            <table class="puan-tablosu takvim-tablo" aria-labelledby="takvim-donem-${i}">
                <thead class="sr-only">
                    <tr><th scope="col">Etkinlik</th><th scope="col">Tarih</th></tr>
                </thead>
                <tbody>
                    ${d.satirlar.map(([etkinlik, tarih]) => `<tr><th scope="row">${etkinlik}</th><td>${tarih}</td></tr>`).join('')}
                </tbody>
            </table>
        </div>`).join('');

    document.body.insertAdjacentHTML('beforeend', `
        <div id="takvim-modal" class="takvim-modal-overlay" aria-hidden="true">
            <div class="takvim-modal-content" role="dialog" aria-modal="true" aria-labelledby="takvim-modal-baslik">
                <button id="btn-takvim-kapat" class="modal-kapat-btn" type="button" aria-label="Pencereyi Kapat"><span aria-hidden="true">&times;</span></button>
                <h2 id="takvim-modal-baslik" class="takvim-modal-baslik">${TAKVIM_BASLIK}</h2>
                ${donemHTML}
            </div>
        </div>`);

    const modal = document.getElementById('takvim-modal');
    const btnKapat = document.getElementById('btn-takvim-kapat');
    function ac(dugme) {
        modal.classList.add('active');
        window.A11yModal.open(modal, { returnFocusTo: dugme, focusTarget: btnKapat, onEscape: kapat });
    }
    function kapat() {
        modal.classList.remove('active');
        window.A11yModal.close(modal);
    }

    // Olay delegasyonu: düğme sonradan eklense de yakalanır
    document.addEventListener('click', (e) => {
        const dugme = e.target.closest('[data-akademik-takvim]');
        if (!dugme) return;
        e.preventDefault();
        ac(dugme);
    });
    btnKapat.addEventListener('click', kapat);
    modal.addEventListener('click', (e) => { if (e.target === modal) kapat(); });
});
