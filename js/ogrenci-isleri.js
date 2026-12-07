/* =========================================================
   ÖĞRENCİ İŞLERİ – BİLGİ PENCERELERİ
   Kullanan sayfa: html/ogrenci.html ("Öğrenci İşleri" kartları)
   Kart düğmesine data-detay="anahtar" verilir; bu dosya ilgili pencereyi açar.
   Stil: css/akademik-takvim.css (modal) + css/ogrenci.css (.detay-*)
   Odak yönetimi: script.js > window.A11yModal
   Bu dosya, kartları oluşturan js/ogrenci.js'den SONRA yüklenmelidir.
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('[data-detay]')) return;

    const yeniSekme = '<span class="sr-only"> (yeni sekmede açılır)</span>';
    const dis = (url, metin, tur) =>
        `<a href="${url}" target="_blank" rel="noopener noreferrer">${metin}${tur ? ` <span class="detay-tur">${tur}</span>` : ''}${yeniSekme}</a>`;
    const liste = ogeler => `<ul class="detay-liste">${ogeler.map(o => `<li>${o}</li>`).join('')}</ul>`;
    const ana = (url, metin) => `<p class="detay-alt"><a class="detay-ana-link" href="${url}" target="_blank" rel="noopener noreferrer">${metin}${yeniSekme}</a></p>`;

    const FH = 'https://filehost.29mayis.edu.tr/upload/';
    const IO = 'https://international.29mayis.edu.tr/';

    const DETAYLAR = {
        yonetmelik: {
            baslik: 'Yönetmelik ve Yönergeler',
            icerik: `
                <p class="detay-ozet">Öğrencileri doğrudan ilgilendiren güncel yönetmelik ve yönergeler. Belgeler üniversitenin resmî sitesinde açılır.</p>
                <h3 class="detay-baslik">Eğitim-Öğretim ve Sınavlar</h3>
                ${liste([
                    dis(FH + '2026/06/01/on_lisans_ve_lisans_egitim-ogretim_ve_sinav_yonetmeligi.pdf', 'Ön Lisans ve Lisans Eğitim-Öğretim ve Sınav Yönetmeliği', 'PDF'),
                    dis(FH + '2026/06/05/on_lisans_ve_lisans_olcme_ve_degerlendirme_yonergesi.pdf', 'Ön Lisans ve Lisans Ölçme ve Değerlendirme Yönergesi', 'PDF'),
                    dis(FH + '2025/11/04/yabanci_dil_hazirlik_siniflari_egitim-ogretim_ve_sinav_yonergesi.pdf', 'Yabancı Dil Hazırlık Sınıfları Eğitim-Öğretim ve Sınav Yönergesi', 'PDF'),
                    dis(FH + '2024/10/01/istanbul_29_mayis_universitesi_lisansustu_egitim_ve_ogretim_yonetmeligi.pdf', 'Lisansüstü Eğitim ve Öğretim Yönetmeliği', 'PDF'),
                    dis(FH + '2020/11/23/mazeretlerin_kabulu_ve_mazeret_sinavlarinin_yapilis_esaslari.docx', 'Mazeretlerin Kabulü ve Mazeret Sınavlarının Yapılış Esasları', 'Word'),
                    dis(FH + '2025/11/03/telafi_dersi_uygulama_yonergesi.pdf', 'Telafi Dersi Uygulama Yönergesi', 'PDF'),
                    dis(FH + '2024/08/09/muafiyet_ve_intibak_esaslari-2024_10-4.pdf', 'Muafiyet ve İntibak Esasları', 'PDF')
                ])}
                <h3 class="detay-baslik">Çift Anadal, Yandal ve Burslar</h3>
                ${liste([
                    dis(FH + '2025/02/14/cift-anadal-programi-yonergesi.pdf', 'Çift Anadal Programı Yönergesi', 'PDF'),
                    dis(FH + '2020/01/17/2019_06-5_ek-5_yandal_programi_yonergesi.pdf', 'Yandal Programı Yönergesi', 'PDF'),
                    dis('https://www.29mayis.edu.tr/upload/2016/11/17/10_ogrenci-burs-yonergesi_1582db4e0dbad6.pdf', 'Öğrenci Burs Yönergesi', 'PDF')
                ])}
                <h3 class="detay-baslik">Öğrenci Yaşamı</h3>
                ${liste([
                    dis(FH + '2026/11/12/sosyal_transkript_yonergesi.pdf', 'Sosyal Transkript Yönergesi <span class="detay-yeni">Yeni</span>', 'PDF'),
                    dis(FH + '2024/01/02/ogrenci-etkinlikleri-yonergesi.pdf', 'Öğrenci Etkinlikleri Yönergesi', 'PDF'),
                    dis(FH + '2022/10/19/2021-24-1-ogrenci_konseyi_yonergesi.pdf', 'Öğrenci Konseyi Yönergesi', 'PDF'),
                    dis(FH + '2026/09/28/ogrenci_el_kitabi_2026-2027.pdf', 'Öğrenci El Kitabı 2026-2027', 'PDF')
                ])}
                ${ana('https://www.29mayis.edu.tr/tr/yonetmelikler-ve-yonergeler', 'Tüm yönetmelik ve yönergeler')}`
        },

        uzem: {
            baslik: 'Uzaktan Eğitim',
            icerik: `
                <p class="detay-ozet">Üniversitemizde uzaktan yürütülen dersler <strong>Microsoft Teams</strong> üzerinden işlenir. Hangi derslerin uzaktan verileceği Senato kararıyla belirlenir; Atatürk İlkeleri ve İnkılap Tarihi, Türk Dili ve Yabancı Dil gibi ortak dersler bu kapsamda yer alabilir.</p>
                <h3 class="detay-baslik">Derse Bağlanma</h3>
                <ol class="detay-adimlar">
                    <li>Microsoft Teams uygulamasını bilgisayarınıza ya da telefonunuza kurun (tarayıcıdan da girebilirsiniz).</li>
                    <li>Üniversitenin verdiği öğrenci e-posta adresiniz ve şifrenizle oturum açın.</li>
                    <li>Kayıtlı olduğunuz derslerin ekipleri Teams'te kendiliğinden görünür; canlı derse ekip içinden katılırsınız.</li>
                </ol>
                <h3 class="detay-baslik">Kılavuzlar</h3>
                ${liste([
                    dis(FH + '2020/09/21/teams-yeni-giris.pdf', 'Microsoft Online sistemine ilk kez giriş', 'PDF'),
                    dis(FH + '2020/09/21/teams-sifre-unutanlar.pdf', 'Microsoft Online şifre sıfırlama', 'PDF'),
                    dis('https://www.microsoft.com/tr-tr/microsoft-365/microsoft-teams/download-app', 'Microsoft Teams indirme sayfası'),
                    dis('https://sifre.29mayis.edu.tr/', 'Üniversite şifre sıfırlama sayfası')
                ])}
                ${ana('https://www.29mayis.edu.tr/tr/uzaktan-egitim', 'Uzaktan Öğretim Bilgilendirme Sayfası')}`
        },

        bologna: {
            baslik: 'Bologna Bilgi Sistemi',
            icerik: `
                <p class="detay-ozet">Bologna süreci, Avrupa'daki üniversitelerle uyumlu ve karşılaştırılabilir bir eğitim sistemi hedefler. Üniversitemizde bu bilgiler <strong>Eğitim Öğretim Bilgi Sistemi (EBS)</strong> üzerinden yayımlanır.</p>
                <h3 class="detay-baslik">EBS'de Neler Var?</h3>
                <ul class="detay-madde">
                    <li>Her programın amacı, kazanımları (program çıktıları) ve mezuniyet koşulları</li>
                    <li>Ders kataloğu: tüm derslerin içeriği, haftalık konuları, değerlendirme yöntemi ve kaynakları</li>
                    <li>Her dersin <strong>AKTS kredisi</strong> ve öğrenci iş yükü</li>
                    <li>Akademik birimler ve iletişim bilgileri</li>
                </ul>
                <p class="detay-not"><strong>AKTS (Avrupa Kredi Transfer Sistemi):</strong> Bir dönem 30, bir akademik yıl 60 AKTS'dir. Erasmus+ ile yurt dışında alınan derslerin tanınması da AKTS üzerinden yapılır.</p>
                <h3 class="detay-baslik">Bağlantılar</h3>
                ${liste([
                    dis('https://ebs.29mayis.edu.tr/Pages/Home.aspx?lang=tr-TR', 'Eğitim Öğretim Bilgi Sistemi (EBS)'),
                    dis('https://ebs.29mayis.edu.tr/Pages/Units.aspx?lang=tr-TR&academicYear=2025&diplomaDegreeId=2&facultyId=1&programId=1&menuType=unit', 'Ders Kataloğu'),
                    dis(IO + 'index.php?sayfa=sayfa&id=24', 'AKTS Nedir?')
                ])}`
        },

        pdr: {
            baslik: 'Psikolojik Danışmanlık ve Rehberlik Ofisi',
            icerik: `
                <p class="detay-ozet">Psikolojik Danışmanlık ve Rehberlik Ofisi (PDRO), Öğrenci Danışmanlık Sistemi kapsamında uzman psikologlarla öğrencilerimize bireysel destek sunar. Üniversite yaşamına uyum, stres, kaygı ya da akademik başarınızı etkileyen kişisel konularda bir uzmanla konuşmak için randevu alabilirsiniz.</p>

                <h3 class="detay-baslik">Nasıl Randevu Alırım?</h3>
                <ol class="detay-adimlar">
                    <li><a href="https://pdro.29mayis.edu.tr/" target="_blank" rel="noopener noreferrer">PDRO randevu sistemine${yeniSekme}</a> üniversite e-posta adresiniz ve şifrenizle giriş yapın.</li>
                    <li>Size uygun bir görüşme talebi oluşturun.</li>
                    <li>Sisteme giremiyorsanız <a href="mailto:pdrbasvuru@29mayis.edu.tr">pdrbasvuru@29mayis.edu.tr</a> adresine e-posta gönderebilir ya da ofise doğrudan uğrayabilirsiniz.</li>
                </ol>
                <p class="detay-not">Bireysel (kayıt) danışmanınız da gerekli gördüğünde sizi psikolojik danışmanlık hizmetine yönlendirebilir.</p>

                <h3 class="detay-baslik">İletişim</h3>
                <div class="table-responsive">
                    <table class="puan-tablosu detay-tablo">
                        <thead><tr><th scope="col">Uzman</th><th scope="col">Oda</th><th scope="col">Telefon</th></tr></thead>
                        <tbody>
                            <tr><th scope="row">Uzman Psikolog Büşra KAHRAMAN</th><td>BZ13B</td><td><a href="tel:+902164740860,2345">Dahili 2345</a></td></tr>
                            <tr><th scope="row">Uzman Psikolog Özge ŞEN</th><td>CZ13</td><td><a href="tel:+902164740860,2246">Dahili 2246</a></td></tr>
                        </tbody>
                    </table>
                </div>
                <p class="detay-kucuk">Santral: 0216 474 08 60 · Başvuru e-postası: <a href="mailto:pdrbasvuru@29mayis.edu.tr">pdrbasvuru@29mayis.edu.tr</a></p>

                <h3 class="detay-baslik">Diğer Destekler</h3>
                <ul class="detay-madde">
                    <li><strong>Akademik Destek Programı:</strong> Programa uyumda zorlanan ya da ortalaması lisansta 2.00'ın, hazırlıkta 70'in altında olan öğrencilere ders çalıştırma ve akran danışmanlığı desteği.</li>
                    <li><strong>Akran Danışmanlığı:</strong> Lisansüstü öğrencilerden kendi alanınızda birebir destek.</li>
                    <li><strong>Öğrenci Danışmanlık Ofisi:</strong> Danışmanlık sistemiyle ilgili sorularınız için oda CZ05, <a href="tel:+902164740860,2404">dahili 2404</a>.</li>
                </ul>

                <p class="detay-acil"><strong>Acil bir durumdaysanız</strong> ya da kendinizi güvende hissetmiyorsanız beklemeyin: <a href="tel:112">112 Acil Çağrı Merkezi'ni arayın</a>.</p>

                <h3 class="detay-baslik">Bağlantılar</h3>
                ${liste([
                    dis('https://pdro.29mayis.edu.tr/', 'PDRO Randevu Sistemi'),
                    dis('https://www.29mayis.edu.tr/tr/ogrenci-danismanlik-sistemi', 'Öğrenci Danışmanlık Sistemi'),
                    dis('https://www.29mayis.edu.tr/upload/2018/06/19/renci-danismanligi-yonerge-web_15b28abdfc7001.pdf?v=1', 'Öğrenci Danışmanlığı Yönergesi', 'PDF')
                ])}`
        },

        erasmus: {
            baslik: 'Erasmus+ 2026 Proje Dönemi',
            icerik: `
                <p class="detay-ozet">Erasmus+ ile öğreniminizin bir bölümünü (2–12 ay) anlaşmalı bir Avrupa üniversitesinde geçirebilir ya da yurt dışında staj yapabilirsiniz. 2026 Proje Dönemi 31 Temmuz 2028'e kadar sürer. Başvurular Türkiye Ulusal Ajansı'nın Turna Portalı'ndan yapılır.</p>

                <h3 class="detay-baslik">Başvuru Takvimi ve Kontenjanlar</h3>
                <div class="table-responsive">
                    <table class="puan-tablosu detay-tablo">
                        <thead><tr><th scope="col">Hareketlilik</th><th scope="col">Başvuru Tarihleri</th><th scope="col">Hibeli Kontenjan</th></tr></thead>
                        <tbody>
                            <tr><th scope="row">Öğrenim</th><td>26 Ekim – 10 Kasım 2026 <span class="detay-durum" data-bas="2026-10-26" data-bit="2026-11-10"></span></td><td>18 kişi <span class="detay-kucuk">(Edebiyat 8, Eğitim 4, İİBF 3, İlahiyat 2, Hukuk 1)</span></td></tr>
                            <tr><th scope="row">Staj</th><td>13 Kasım – 6 Aralık 2026 <span class="detay-durum" data-bas="2026-11-13" data-bit="2026-12-06"></span></td><td>12 kişi <span class="detay-kucuk">(2 ay hibelendirilir)</span></td></tr>
                        </tbody>
                    </table>
                </div>

                <h3 class="detay-baslik">Aylık Hibe Miktarları</h3>
                <div class="table-responsive">
                    <table class="puan-tablosu detay-tablo">
                        <thead><tr><th scope="col">Ülke Grubu</th><th scope="col">Öğrenim</th><th scope="col">Staj</th></tr></thead>
                        <tbody>
                            <tr><th scope="row">1. ve 2. Grup <span class="detay-kucuk">Almanya, Fransa, İtalya, İspanya, Hollanda, Avusturya, Belçika, Portekiz, Yunanistan, İskandinav ülkeleri vb.</span></th><td>600 €</td><td>750 €</td></tr>
                            <tr><th scope="row">3. Grup <span class="detay-kucuk">Bulgaristan, Hırvatistan, Kuzey Makedonya, Litvanya, Macaristan, Polonya, Romanya, Sırbistan</span></th><td>450 €</td><td>600 €</td></tr>
                        </tbody>
                    </table>
                </div>

                <h3 class="detay-baslik">Ek Destekler</h3>
                <ul class="detay-madde">
                    <li><strong>İlave hibe:</strong> İmkânı kısıtlı öğrencilere (engelli öğrenciler, şehit/gazi yakınları, koruma kararı olanlar, kamu sosyal yardımı alanlar vb.) belgelemeleri hâlinde aylık <strong>+250 €</strong>.</li>
                    <li><strong>İçerme desteği:</strong> Fiziksel, zihinsel ya da sağlık durumu nedeniyle ek masrafı olan öğrencilerin ihtiyaçlarına göre ayrıca hibe verilebilir.</li>
                    <li><strong>Seyahat hibesi:</strong> Gidilen şehrin uzaklığına göre gidiş-dönüş için 28 € ile 1.735 € arasında; otobüs ya da trenle yapılan "yeşil seyahat"te daha yüksek tutar ödenir.</li>
                </ul>

                <h3 class="detay-baslik">Başvuru Şartları</h3>
                <ul class="detay-madde">
                    <li>Örgün bir programa kayıtlı tam zamanlı öğrenci olmak</li>
                    <li>Genel not ortalaması lisans öğrencileri için en az <strong>2.20</strong>, yüksek lisans ve doktora öğrencileri için en az <strong>2.50</strong> (4.00 üzerinden)</li>
                    <li>Yabancı Diller Yüksekokulu'nun Erasmus İngilizce yeterlik sınavından en az <strong>70</strong> puan</li>
                    <li>Değerlendirme: akademik başarı %50 + dil puanı %50. Engelli öğrencilere (belgelenmesi kaydıyla) <strong>+10 puan</strong> eklenir.</li>
                </ul>

                <h3 class="detay-baslik">Belgeler ve Bağlantılar</h3>
                ${liste([
                    dis(IO + 'upload/2026/10/07/2026-proje-donemi-erasmus-ogrenci-ogrenim-hareketliligi-basvuru-ilan-metni_16ac64d2388ae3.pdf', 'Öğrenim Hareketliliği Başvuru İlanı', 'PDF'),
                    dis(FH + '2026/10/23/2026_proje_donemi_erasmus-_ogrenci_staj_hareketliligi_basvuru_ilan_metni_.docx', 'Staj Hareketliliği Başvuru İlanı', 'Word'),
                    dis(IO + 'index.php?sayfa=sayfa&id=12', 'Anlaşmalı Üniversiteler'),
                    dis('https://turnaportal.ua.gov.tr', 'Turna Portalı (başvuru)')
                ])}
                ${ana(IO, 'Uluslararası Ofis')}`
        }
    };

    document.body.insertAdjacentHTML('beforeend', `
        <div id="detay-modal" class="takvim-modal-overlay" aria-hidden="true">
            <div class="takvim-modal-content detay-modal-icerik" role="dialog" aria-modal="true" aria-labelledby="detay-modal-baslik">
                <button id="btn-detay-kapat" class="modal-kapat-btn" type="button" aria-label="Pencereyi Kapat"><span aria-hidden="true">&times;</span></button>
                <h2 id="detay-modal-baslik" class="takvim-modal-baslik"></h2>
                <div id="detay-modal-govde"></div>
            </div>
        </div>`);

    const modal = document.getElementById('detay-modal');
    const btnKapat = document.getElementById('btn-detay-kapat');
    const elBaslik = document.getElementById('detay-modal-baslik');
    const elGovde = document.getElementById('detay-modal-govde');
    const icerikKutusu = modal.querySelector('.takvim-modal-content');

    function ac(dugme) {
        const d = DETAYLAR[dugme.getAttribute('data-detay')];
        if (!d) return;
        elBaslik.textContent = d.baslik;
        elGovde.innerHTML = d.icerik;
        // Başvuru durum etiketleri bugünün tarihine göre hesaplanır
        const bugun = new Date(); bugun.setHours(0, 0, 0, 0);
        const tarih = s => { const [y, a, g] = s.split('-').map(Number); return new Date(y, a - 1, g); };
        elGovde.querySelectorAll('.detay-durum[data-bas]').forEach(el => {
            const bas = tarih(el.dataset.bas), bit = tarih(el.dataset.bit);
            const durum = bugun < bas ? ['yakinda', 'Yakında açılacak'] : bugun > bit ? ['kapali', 'Sona erdi'] : ['acik', 'Başvurular açık'];
            el.classList.add(durum[0]);
            el.textContent = durum[1];
        });
        icerikKutusu.scrollTop = 0;
        modal.classList.add('active');
        window.A11yModal.open(modal, { returnFocusTo: dugme, focusTarget: btnKapat, onEscape: kapat });
    }
    function kapat() {
        modal.classList.remove('active');
        window.A11yModal.close(modal);
    }

    document.addEventListener('click', (e) => {
        const dugme = e.target.closest('[data-detay]');
        if (!dugme) return;
        e.preventDefault();
        ac(dugme);
    });
    btnKapat.addEventListener('click', kapat);
    modal.addEventListener('click', (e) => { if (e.target === modal) kapat(); });

    // Hızlı erişim menüsündeki "Psikolojik Danışmanlık" gibi bağlantılar ogrenci.html#detay-ANAHTAR
    // adresine gelir: ilgili kartın penceresi açılır.
    function hashtenAc(hash) {
        const m = /^#detay-([a-z]+)$/.exec(hash || '');
        const dugme = m && document.querySelector(`[data-detay="${m[1]}"]`);
        if (!dugme) return false;
        dugme.scrollIntoView({ block: 'center' });
        ac(dugme);
        return true;
    }
    hashtenAc(window.location.hash);
    // Aynı sayfadayken menüden tıklanırsa (script.js paneli kapatıp odağı taşıdıktan sonra) pencereyi aç
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href*="#detay-"]');
        if (!link) return;
        const url = new URL(link.href, window.location.href);
        if (url.pathname !== window.location.pathname) return;
        e.preventDefault();
        // Hızlı erişim paneli açıksa önce onu kapat
        const panel = document.getElementById('quick-access-menu');
        if (panel && panel.classList.contains('open')) document.getElementById('btn-close-menu').click();
        setTimeout(() => hashtenAc(url.hash), 0);
    });
});
