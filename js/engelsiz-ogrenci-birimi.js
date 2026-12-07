
document.addEventListener('DOMContentLoaded', () => {

    const EPOSTA = 'engelsizogrbirimi@29mayis.edu.tr';
    const yeniSekme = '<span class="sr-only"> (yeni sekmede açılır)</span>';

    const destekler = [
        {
            ikon: '🏫', baslik: 'Engelsiz Yerleşke',
            metin: 'Engelli öğrencilerimiz kantin, kafeterya, avlular ve yemekhane dahil yerleşkedeki tüm zorunlu yaşam alanlarına kimsenin yardımına ihtiyaç duymadan ulaşabilir ve ihtiyaçlarını karşılayabilir.'
        },
        {
            ikon: '🛎️', baslik: 'Kayıt Dönemi Danışma Masası',
            metin: 'Kayıt döneminde birimimiz hakkında bilgi almak isteyen öğrenci ve velilerimiz için danışma masası kurulur. Buradaki personelimiz engelli öğrencilerimizin tüm sorularını yanıtlar.'
        },
        {
            ikon: '📝', baslik: 'Sınavlarda Erişilebilirlik',
            metin: 'Ara ve final sınavlarında engelli öğrenciler dikkate alınarak planlama yapılır. Bedensel engelli öğrencilerin bulunduğu derslerin sınavları erişilebilir ortamlarda yapılır. Görme engelli öğrencilerin sınavı ayrı bir ortamda, öğrencinin kendi bölümünden bir araştırma görevlisi eşliğinde gerçekleştirilir.'
        },
        {
            ikon: '🤝', baslik: 'Akademik Danışmanlık',
            metin: 'Engelli öğrencilere yönelik eğitim-öğretim faaliyetlerinde desteğe ihtiyaç duyan bölümlere ve öğretim elemanlarına danışmanlık desteği sunulur.'
        },
        {
            ikon: '✉️', baslik: 'Sorun, İstek ve Şikâyetler',
            metin: `Her türlü sorun, istek ve şikâyetinizi birimimizin e-posta adresine iletebilirsiniz: <a href="mailto:${EPOSTA}">${EPOSTA}</a>`
        }
    ];

    const komisyon = [
        ['Prof. Dr. Murat DOĞRUEL', 'Rektör Yardımcısı', true],
        ['Dr. Öğr. Üyesi Hediye Gamze TÜRKMEN', 'İktisadi ve İdari Bilimler Fakültesi Öğretim Üyesi'],
        ['Dr. Öğr. Üyesi Aydın TİRYAKİ', 'Eğitim Fakültesi Öğretim Üyesi'],
        ['Dr. Öğr. Üyesi Bilge AÇAN', 'İktisadi ve İdari Bilimler Fakültesi Öğretim Üyesi'],
        ['A. Rüştü MUMCU', 'Genel Sekreter'],
        ['Neşe DURUKAN', 'Öğrenci İşleri Daire Başkanı'],
        ['Gürhan TOKTAŞ', 'Sağlık Kültür ve Spor Daire Başkanı'],
        ['İbrahim AKMANOĞLU', 'Yapı İşleri ve Teknik Daire Başkanı']
    ];

    const belgeler = [
        {
            ikon: '⚖️', baslik: 'Yükseköğretim Kurumları Engelliler Danışma ve Koordinasyon Yönetmeliği',
            not: 'mevzuat.gov.tr', link: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=14214&MevzuatTur=7&MevzuatTertip=5'
        },
        {
            ikon: '📄', baslik: 'Engelsiz Öğrenci Birimi Organizasyon Şeması',
            not: 'PDF, 147 KB', link: 'https://filehost.29mayis.edu.tr/upload/2026/10/22/engelsiz_ogrenci_birimi_organizasyon_semasi.pdf'
        }
    ];

    const kapsayici = document.getElementById('eob-kapsayici');
    if (!kapsayici) return;

    const girisHTML = `
        <section class="content-section" aria-labelledby="eob-hakkinda">
            <h2 id="eob-hakkinda">Birimimiz Hakkında</h2>
            <div class="eob-giris">
                <p class="eob-giris-metin">İstanbul 29 Mayıs Üniversitesi, herkesin eşit şartlarda eğitim görmesini ve engelsiz bir yaşamı amaç edinir. Engelsiz Öğrenci Birimi; engelli öğrencilerimizin yerleşke yaşamına, derslere ve sınavlara diğer öğrencilerle eşit koşullarda katılabilmesi için çalışır.</p>
                <aside class="eob-hizli-iletisim" aria-labelledby="eob-hizli-baslik">
                    <h3 id="eob-hizli-baslik">Bize hemen ulaşın</h3>
                    <a class="eob-hizli-link" href="mailto:${EPOSTA}"><span aria-hidden="true">✉️</span> ${EPOSTA.replace('@', '@<wbr>')}</a>
                    <a class="eob-hizli-link" href="tel:+902164740860,2204"><span aria-hidden="true">📞</span> +90 216 474 08 60 <span class="eob-dahili">Dahili: 2204</span></a>
                </aside>
            </div>
        </section>`;

    const destekHTML = `
        <section class="content-section" aria-labelledby="eob-destekler">
            <h2 id="eob-destekler">Sunduğumuz Destekler</h2>
            <p>Birimimizin öğrencilerimize ve akademik birimlere sağladığı başlıca hizmetler.</p>
            <ul class="eob-destek-grid" role="list">
                ${destekler.map(d => `
                    <li class="eob-destek-kart">
                        <span class="eob-destek-ikon" aria-hidden="true">${d.ikon}</span>
                        <h3>${d.baslik}</h3>
                        <p>${d.metin}</p>
                    </li>`).join('')}
            </ul>
        </section>`;

    const komisyonHTML = `
        <section class="content-section" aria-labelledby="eob-komisyon">
            <h2 id="eob-komisyon">Engelsiz Üniversite Komisyonu</h2>
            <p>Üniversitemizde engelli öğrencilere yönelik çalışmaları planlayan ve yürüten komisyon üyeleri.</p>
            <ul class="eob-komisyon-listesi" role="list">
                ${komisyon.map(([ad, gorev, baskan]) => `
                    <li class="eob-uye${baskan ? ' baskan' : ''}">
                        <span class="eob-uye-ad">${ad}</span>
                        <span class="eob-uye-gorev">${gorev}</span>
                        ${baskan ? '<span class="eob-baskan-etiket">Komisyon Başkanı</span>' : ''}
                    </li>`).join('')}
            </ul>
        </section>`;

    const belgeHTML = `
        <section class="content-section" aria-labelledby="eob-belgeler">
            <h2 id="eob-belgeler">Mevzuat ve Belgeler</h2>
            <ul class="belge-grid" role="list" style="list-style: none; padding: 0;">
                ${belgeler.map(b => `
                    <li>
                        <a class="belge-karti eob-belge-link" href="${b.link}" target="_blank" rel="noopener noreferrer">
                            <span class="belge-ikon" aria-hidden="true">${b.ikon}</span>
                            <span>
                                <span class="eob-belge-baslik">${b.baslik}</span>
                                <span class="eob-belge-not">${b.not}</span>${yeniSekme}
                            </span>
                        </a>
                    </li>`).join('')}
            </ul>
        </section>`;

    const iletisimHTML = `
        <section class="content-section" aria-labelledby="eob-iletisim">
            <h2 id="eob-iletisim">İletişim</h2>
            <div class="eob-iletisim-kart">
                <dl class="eob-iletisim-listesi">
                    <div><dt>Yetkili</dt><dd>Neşe DURUKAN <span class="eob-ikincil">(Öğrenci İşleri Daire Başkanı)</span></dd></div>
                    <div><dt>Oda</dt><dd>AZ01</dd></div>
                    <div><dt>Telefon</dt><dd><a href="tel:+902164740860,2204">+90 216 474 08 60</a>, Dahili 2204</dd></div>
                    <div><dt>E-posta</dt><dd><a href="mailto:${EPOSTA}">${EPOSTA}</a></dd></div>
                    <div><dt>Adres</dt><dd>Elmalıkent Mah. Elmalıkent Cad. No:4 34764 Ümraniye / İstanbul</dd></div>
                </dl>
                <a class="eob-iletisim-btn" href="iletisim.html">Ulaşım bilgileri ve harita <span aria-hidden="true">→</span></a>
            </div>
        </section>`;

    kapsayici.innerHTML = girisHTML + destekHTML + komisyonHTML + belgeHTML + iletisimHTML;
});
