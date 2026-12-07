/* =========================================================
   SESLİ KOMUT MODÜLÜ (tüm sayfalarda ortak)
   Stil: css/sesli-komut.css

   Akış (tamamen tarayıcıda; hiçbir sunucuya istek gönderilmez):
   1. Mikrofon düğmesi veya Alt+V → dinlemeye başla.
   2. Konuşma, tarayıcının Web Speech API'si ile (tr-TR) metne çevrilir.
      Desteklemeyen tarayıcılarda (ör. Firefox) düğme gizlenir ve
      Chrome/Edge öneren kısa bir not gösterilir.
   3. Metin yerel komut tablosunda aranır; eylem/hedef BEYAZ LİSTE ile
      doğrulanır, listede olmayan hiçbir şey çalıştırılmaz.
   4. Sonuç hem sesli (speechSynthesis) hem aria-live ile bildirilir.

   Sesli komut hem Standart hem Engelsiz Sürüm'de çalışır. Engelsiz Sürüm
   (script.js: body.engelsiz-mod + localStorage('engelsizMod')) sesle de
   açılıp kapatılabilir; mod değişince düğme yalnızca renk değiştirir.
   ========================================================= */
(function () {
    'use strict';

    // Sunucu tarafı yok: boş kalmalıdır. Bu dosyada sunucuya istek atan kod yoktur.
    const PROXY_URL_VARSAYILAN = '';   // eslint-disable-line no-unused-vars

    const KISAYOL_ACIKLAMA = 'Alt + V';
    const KUTUPHANE_SAYFA = 'html/kutuphane.html';
    const ARAMA_EN_UZUN = 60;
    const YAZI_ADIMLARI = [100, 112.5, 125, 150, 175, 200];
    const YAZI_ANAHTAR = 'sesliKomutYaziBoyutu';
    const TAKVIM_ANAHTAR = 'sesliKomutTakvimAc';

    const altSayfa = window.location.pathname.includes('/html/');
    const kok = altSayfa ? '../' : '';

    // ---------------------------------------------------------
    // BEYAZ LİSTE: izin verilen hedefler ve eylemler
    // ---------------------------------------------------------
    const HEDEFLER = {
        'index.html':                       { ad: 'Ana sayfa' },
        'html/haberler.html':               { ad: 'Haberler ve etkinlikler' },
        'html/akademik.html#kadro':         { ad: 'Akademik kadro' },
        'html/akademik.html#hoca-programi': { ad: 'Öğretim elemanı ders programları' },
        'html/haberler.html#etkinlikler':   { ad: 'Etkinlikler' },
        'html/haberler.html#duyurular':     { ad: 'Duyurular' },
        'akademik-takvim':                  { ad: 'Akademik takvim' },
        'html/akademik.html':               { ad: 'Akademik' },
        'html/arastirma.html':              { ad: 'Araştırma' },
        'html/burs-ve-ucretler.html':       { ad: 'Burs ve ücretler' },
        'html/engelsiz-ogrenci-birimi.html':{ ad: 'Engelsiz Öğrenci Birimi' },
        'html/iletisim.html':               { ad: 'İletişim' },
        'html/kurumsal.html':               { ad: 'Kurumsal' },
        'html/kutuphane.html':              { ad: 'Kütüphane' },
        'html/ogrenci.html':                { ad: 'Öğrenci' },
        'html/taban-puanlar.html':          { ad: 'Taban puanlar' },
        'html/uluslararasi-kabul.html':     { ad: 'Uluslararası kabul' },
        'html/yemekhane.html':              { ad: 'Yemekhane' },
        'html/yurt-konaklama.html':         { ad: 'Yurt ve konaklama' }
    };
    const EYLEMLER = {
        navigate: ['target'],
        scroll:   ['up', 'down', 'top', 'bottom'],
        back:     null,
        read:     ['title', 'heading'],
        font:     ['increase', 'decrease', 'reset'],
        library:  ['search', 'clear', 'results'],
        mode:     ['on', 'off'],
        video:    null,
        help:     null,
        stop:     null,
        unknown:  null
    };

    // ---------------------------------------------------------
    // YEREL KOMUT TABLOSU (Türkçe karakterler sadeleştirilmiş yazılır)
    // "=" ile başlayan kalıp yalnızca tam kelime olarak eşleşir;
    // diğerleri kelime başında eşleşir ("yemekhaneye" → "yemekhane").
    // En uzun eşleşen kalıp kazanır.
    // ---------------------------------------------------------
    const YEREL_KOMUTLAR = [
        { k: ['ana sayfa', 'anasayfa', 'giris sayfa', 'baslangic sayfa'], n: { action: 'navigate', target: 'index.html' } },
        { k: ['haber'], n: { action: 'navigate', target: 'html/haberler.html' } },
        { k: ['etkinlik'], n: { action: 'navigate', target: 'html/haberler.html#etkinlikler' } },
        { k: ['duyuru'], n: { action: 'navigate', target: 'html/haberler.html#duyurular' } },
        { k: ['akademik takvim', 'takvim', 'sinav takvim'], n: { action: 'navigate', target: 'akademik-takvim' } },
        { k: ['hoca ders programi', 'hocalarin ders programi', 'hoca programi', 'ogretim elemani ders programi', 'ogretim elemanlarinin ders programi', 'ogretim uyesi ders programi', 'hocalarin ders saatleri', 'hoca ders saatleri'], n: { action: 'navigate', target: 'html/akademik.html#hoca-programi' } },
        { k: ['akademik kadro', 'ogretim uyeleri', 'ogretim elemanlari', 'hocalar', 'kadro'], n: { action: 'navigate', target: 'html/akademik.html#kadro' } },
        { k: ['akademik', 'fakulte', 'bolumler'], n: { action: 'navigate', target: 'html/akademik.html' } },
        { k: ['arastirma'], n: { action: 'navigate', target: 'html/arastirma.html' } },
        { k: ['burs', 'ucretler', 'ucret', 'harc'], n: { action: 'navigate', target: 'html/burs-ve-ucretler.html' } },
        { k: ['engelsiz ogrenci', 'engelli ogrenci', 'engelsiz birim', 'engelli birim'], n: { action: 'navigate', target: 'html/engelsiz-ogrenci-birimi.html' } },
        { k: ['iletisim', 'adres', 'ulasim'], n: { action: 'navigate', target: 'html/iletisim.html' } },
        { k: ['kurumsal', 'hakkimizda'], n: { action: 'navigate', target: 'html/kurumsal.html' } },
        { k: ['kutuphane', 'isam'], n: { action: 'navigate', target: 'html/kutuphane.html' } },
        { k: ['aramayi temizle', 'aramayi sil', 'aramayi sifirla', 'tum kaynaklar', 'tum kayitlar'], n: { action: 'library', islem: 'clear' } },
        { k: ['sonuclari oku', 'kaynaklari oku', 'kayitlari oku', 'bulunan kaynaklar', 'kac sonuc'], n: { action: 'library', islem: 'results' } },
        { k: ['ogrenci', 'ogrenci isleri', 'ders programi'], n: { action: 'navigate', target: 'html/ogrenci.html' } },
        { k: ['taban puan', 'puanlar'], n: { action: 'navigate', target: 'html/taban-puanlar.html' } },
        { k: ['uluslararasi', 'yabanci ogrenci'], n: { action: 'navigate', target: 'html/uluslararasi-kabul.html' } },
        { k: ['yemekhane', 'yemek', 'menu'], n: { action: 'navigate', target: 'html/yemekhane.html' } },
        { k: ['yurt', 'yurd', 'konaklama'], n: { action: 'navigate', target: 'html/yurt-konaklama.html' } },

        { k: ['asagi', 'devam', 'asagi kaydir'], n: { action: 'scroll', direction: 'down' } },
        { k: ['yukari', 'yukari kaydir'], n: { action: 'scroll', direction: 'up' } },
        { k: ['en ust', 'basa don', 'sayfa basi', 'sayfanin basi'], n: { action: 'scroll', direction: 'top' } },
        { k: ['en alt', 'sayfa sonu', 'sayfanin sonu'], n: { action: 'scroll', direction: 'bottom' } },
        { k: ['=geri', 'geri git', 'geri don', 'onceki sayfa'], n: { action: 'back' } },
        { k: ['sayfa basligi', 'neredeyim', 'hangi sayfa', 'bu sayfa ne'], n: { action: 'read', target: 'title' } },
        { k: ['ana baslik', 'basligi oku', 'basligi', 'baslik'], n: { action: 'read', target: 'heading' } },
        { k: ['yaziyi buyut', 'yazi buyut', 'buyut', 'yakinlastir', 'buyuk yazi'], n: { action: 'font', direction: 'increase' } },
        { k: ['yaziyi kucult', 'yazi kucult', 'kucult', 'uzaklastir', 'kucuk yazi'], n: { action: 'font', direction: 'decrease' } },
        { k: ['yazi boyutunu sifirla', 'normal yazi', 'yaziyi sifirla'], n: { action: 'font', direction: 'reset' } },
        { k: ['engelsiz surume gec', 'engelsiz surumu ac', 'engelsiz surumu aktif', 'engelsiz modu ac', 'engelsiz moda gec',
              'yuksek kontrast', 'yuksek kontrast ac', 'yuksek kontrasti ac'], n: { action: 'mode', direction: 'on' } },
        { k: ['standart surume gec', 'standart surum', 'normal surume gec', 'normal surum', 'engelsiz surumu kapat',
              'engelsiz modu kapat', 'yuksek kontrast kapat', 'yuksek kontrasti kapat'], n: { action: 'mode', direction: 'off' } },
        { k: ['tanitim videosu', 'tanitim videosunu ac', 'site tanitimi', 'web sitesi tanitimi', 'tanitimi ac', 'tanitimi izle', 'tanitim'], n: { action: 'video' } },
        { k: ['yardim', 'komutlar', 'ne yapabilirim', 'ne diyebilirim'], n: { action: 'help' } },
        { k: ['=dur', '=sus', 'sessiz ol', 'konusmayi durdur'], n: { action: 'stop' } }
    ];

    // Yardım panelinde gösterilen/okunan komutlar
    const YARDIM = [
        ['Sayfaya git', '“Ana sayfaya git”, “Yemekhane”, “İletişim”, “Akademik”, “Akademik kadro”, “Araştırma”, “Burs ve ücretler”, “Engelsiz öğrenci birimi”, “Kurumsal”, “Kütüphane”, “Öğrenci”, “Taban puanlar”, “Uluslararası kabul”, “Yurt”'],
        ['Kütüphanede arama', '“Yapay zekâ ara”, “Ara tarih”, “İktisat bul” (her sayfadan çalışır), “Sonuçları oku”, “Aramayı temizle”'],
        ['Haberler', '“Haberler”, “Etkinlikler”, “Duyurular” (Haberler & Etkinlikler sayfası)'],
        ['Akademik takvim', '“Akademik takvim” (takvim penceresini açar)'],
        ['Kaydırma', '“Aşağı”, “Yukarı”, “En üste”, “En alta”'],
        ['Geri dönme', '“Geri git”'],
        ['Sayfayı tanıma', '“Neredeyim” (sayfa başlığı), “Başlığı oku” (ana başlık)'],
        ['Yazı boyutu', '“Yazıyı büyüt”, “Yazıyı küçült”, “Yazı boyutunu sıfırla”'],
        ['Görünüm', '“Engelsiz sürüme geç” (yüksek kontrast), “Standart sürüme geç”'],
        ['Hoca ders programı', '“Hoca ders programı” veya “Hocaların ders saatleri” (öğretim elemanı ders programı penceresini açar)'],
        ['Tanıtım videosu', '“Tanıtım videosu” veya “Site tanıtımı” (video penceresini açar)'],
        ['Konuşmayı durdur', '“Dur” veya “Sus”'],
        ['Yardım', '“Yardım” (bu liste)']
    ];

    // ---------------------------------------------------------
    // YARDIMCILAR
    // ---------------------------------------------------------
    function sadelestir(metin) {
        return String(metin || '')
            .toLocaleLowerCase('tr-TR')
            .replace(/[çÇ]/g, 'c').replace(/[ğĞ]/g, 'g').replace(/[ıİ]/g, 'i')
            .replace(/[öÖ]/g, 'o').replace(/[şŞ]/g, 's').replace(/[üÜ]/g, 'u')
            .replace(/[âáà]/g, 'a').replace(/[îí]/g, 'i').replace(/[ûú]/g, 'u')
            .replace(/[^a-z0-9\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function yerelEslestir(metin) {
        const s = ' ' + sadelestir(metin) + ' ';
        let enIyi = null;
        let enUzun = 0;
        YEREL_KOMUTLAR.forEach(komut => {
            komut.k.forEach(kalip => {
                const tam = kalip.charAt(0) === '=';
                const k = tam ? kalip.slice(1) : kalip;
                const eslesti = tam ? s.includes(' ' + k + ' ') : s.includes(' ' + k);
                if (eslesti && k.length > enUzun) {
                    enUzun = k.length;
                    enIyi = komut.n;
                }
            });
        });
        return enIyi ? Object.assign({}, enIyi) : null;
    }

    // Niyeti beyaz listeye göre doğrular; geçersizse null.
    function niyetDogrula(n) {
        if (!n || typeof n !== 'object' || typeof n.action !== 'string') return null;
        if (!Object.prototype.hasOwnProperty.call(EYLEMLER, n.action)) return null;
        const izinli = EYLEMLER[n.action];
        if (n.action === 'navigate') {
            return (typeof n.target === 'string' && Object.prototype.hasOwnProperty.call(HEDEFLER, n.target))
                ? { action: 'navigate', target: n.target } : null;
        }
        if (n.action === 'library') {
            if (!izinli.includes(n.islem)) return null;
            if (n.islem !== 'search') return { action: 'library', islem: n.islem };
            const sorgu = typeof n.sorgu === 'string' ? n.sorgu.trim() : '';
            // Arama metni yalnızca harf, rakam ve boşluk içerebilir
            if (sorgu.length > ARAMA_EN_UZUN || !/^[\p{L}\p{N} ]*$/u.test(sorgu)) return null;
            return { action: 'library', islem: 'search', sorgu: sorgu };
        }
        if (n.action === 'read') {
            return izinli.includes(n.target) ? { action: 'read', target: n.target } : null;
        }
        if (izinli) {
            return izinli.includes(n.direction) ? { action: n.action, direction: n.direction } : null;
        }
        return { action: n.action };
    }

    function azHareket() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // ---------------------------------------------------------
    // ARAYÜZ
    // ---------------------------------------------------------
    let dugme, durumKutusu, durumMetni, yardimPenceresi;

    function arayuzOlustur() {
        const kap = document.createElement('div');
        kap.className = 'sk-kap';
        kap.innerHTML = `
            <button type="button" id="sk-dugme" class="sk-dugme" aria-label="Sesli komut" aria-pressed="false"
                    aria-keyshortcuts="Alt+V" aria-describedby="sk-ipucu" title="Sesli komut (${KISAYOL_ACIKLAMA})">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" focusable="false">
                    <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/>
                </svg>
            </button>
            <span id="sk-ipucu" class="sr-only">Kısayol ${KISAYOL_ACIKLAMA}. Komut listesi için “yardım” deyin.</span>
            <div id="sk-durum" class="sk-durum" role="status" aria-live="polite" aria-atomic="true">
                <span class="sk-durum-metin"></span>
            </div>
            <p class="sk-not" hidden>Sesli komut bu tarayıcıda desteklenmiyor. Lütfen Chrome veya Edge kullanın.</p>`;
        document.body.appendChild(kap);

        dugme = kap.querySelector('#sk-dugme');
        durumKutusu = kap.querySelector('#sk-durum');
        durumMetni = kap.querySelector('.sk-durum-metin');

        // Yardım penceresi (yerleşik <dialog>: ESC ve odak hapsi tarayıcıdan gelir)
        yardimPenceresi = document.createElement('dialog');
        yardimPenceresi.id = 'sk-yardim';
        yardimPenceresi.className = 'sk-yardim';
        yardimPenceresi.setAttribute('aria-labelledby', 'sk-yardim-baslik');
        yardimPenceresi.innerHTML = `
            <h2 id="sk-yardim-baslik">Sesli Komutlar</h2>
            <p>Mikrofon düğmesine basın veya <kbd>Alt</kbd> + <kbd>V</kbd> tuşlarını kullanın, ardından komutu söyleyin.</p>
            <dl class="sk-yardim-liste">
                ${YARDIM.map(([b, a]) => `<dt>${b}</dt><dd>${a}</dd>`).join('')}
            </dl>
            <button type="button" class="sk-yardim-kapat">Kapat</button>`;
        document.body.appendChild(yardimPenceresi);
        yardimPenceresi.querySelector('.sk-yardim-kapat').addEventListener('click', () => yardimPenceresi.close());
        yardimPenceresi.addEventListener('click', (e) => { if (e.target === yardimPenceresi) yardimPenceresi.close(); });
        yardimPenceresi.addEventListener('close', () => { if (dugme) dugme.focus(); });

        dugme.addEventListener('click', () => (dinliyor ? durdur() : baslat()));
    }

    let durumZamanlayici = null;
    function durumGoster(mesaj, kalici) {
        if (!durumKutusu || !engelsizAktif()) return;
        window.clearTimeout(durumZamanlayici);
        durumMetni.textContent = '';
        // Aynı mesaj art arda gelse de ekran okuyucu yeniden okusun
        window.setTimeout(() => {
            durumMetni.textContent = mesaj;
            durumKutusu.classList.add('gorunur');
        }, 30);
        if (!kalici) {
            durumZamanlayici = window.setTimeout(() => durumKutusu.classList.remove('gorunur'), 6000);
        }
    }

    function seslendir(mesaj) {
        if (!('speechSynthesis' in window) || !mesaj || !engelsizAktif()) return;
        try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(mesaj);
            u.lang = 'tr-TR';
            const trSes = window.speechSynthesis.getVoices().find(v => /^tr/i.test(v.lang));
            if (trSes) u.voice = trSes;
            window.speechSynthesis.speak(u);
        } catch (e) { /* seslendirme isteğe bağlıdır */ }
    }

    function bildir(mesaj, opts) {
        opts = opts || {};
        durumGoster(mesaj, opts.kalici);
        if (opts.sesli !== false) seslendir(mesaj);
    }

    // Dinleme başladığında/bittiğinde kısa bip (sesli gösterge)
    let sesBaglami = null;
    function bip(yuksek) {
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            sesBaglami = sesBaglami || new AC();
            const osc = sesBaglami.createOscillator();
            const kazanc = sesBaglami.createGain();
            osc.frequency.value = yuksek ? 880 : 520;
            kazanc.gain.setValueAtTime(0.0001, sesBaglami.currentTime);
            kazanc.gain.exponentialRampToValueAtTime(0.15, sesBaglami.currentTime + 0.02);
            kazanc.gain.exponentialRampToValueAtTime(0.0001, sesBaglami.currentTime + 0.18);
            osc.connect(kazanc).connect(sesBaglami.destination);
            osc.start();
            osc.stop(sesBaglami.currentTime + 0.2);
        } catch (e) { /* ses çalınamazsa görsel gösterge yeterli */ }
    }

    function dinlemeDurumu(aktif) {
        dinliyor = aktif;
        if (!dugme) return;
        dugme.setAttribute('aria-pressed', String(aktif));
        dugme.classList.toggle('dinliyor', aktif);
        dugme.setAttribute('aria-label', 'Sesli komut');
    }

    // ---------------------------------------------------------
    // KONUŞMA TANIMA
    // ---------------------------------------------------------
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let dinliyor = false;
    let tanima = null;

    const FILE_MESAJI = 'Sesli komut için site localhost üzerinden açılmalıdır. ' +
        'Proje klasöründeki baslat.bat dosyasına çift tıklayarak siteyi açın.';

    // Sesli komut her iki sürümde de açıktır (eski adı korunarak tek yerden yönetilir)
    function engelsizAktif() {
        return true;
    }

    function baslat() {
        if (dinliyor || !engelsizAktif()) return;
        if (window.location.protocol === 'file:') { bildir(FILE_MESAJI); return; }
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (!SR) return;   // desteklenmeyen tarayıcıda düğme zaten gizli
        webSpeechBaslat();
    }

    // Engelsiz Sürüm kapanınca: dinlemeyi iptal et, konuşmayı kes, pencereyi kapat
    function tamamenDurdur() {
        if (tanima) {
            tanima.onstart = null; tanima.onresult = null; tanima.onerror = null; tanima.onend = null;
            try { tanima.abort(); } catch (e) { /* zaten durmuş */ }
            tanima = null;
        }
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        dinlemeDurumu(false);
        if (yardimPenceresi && yardimPenceresi.open) yardimPenceresi.close();
        if (durumKutusu) {
            window.clearTimeout(durumZamanlayici);
            durumKutusu.classList.remove('gorunur');
            durumMetni.textContent = '';
        }
    }

    function durdur() {
        if (tanima) { try { tanima.stop(); } catch (e) { /* zaten durmuş */ } }
    }

    function webSpeechBaslat() {
        tanima = new SR();
        tanima.lang = 'tr-TR';
        tanima.interimResults = false;
        tanima.continuous = false;
        tanima.maxAlternatives = 3;

        let sonucAlindi = false;

        tanima.onstart = () => {
            if (!engelsizAktif()) { tamamenDurdur(); return; }
            dinlemeDurumu(true);
            bip(true);
            bildir('Dinliyorum…', { kalici: true, sesli: false });
        };
        tanima.onresult = (e) => {
            sonucAlindi = true;
            const sonuc = e.results[0];
            const alternatifler = [];
            for (let i = 0; i < sonuc.length; i++) alternatifler.push(sonuc[i].transcript);
            metniIsle(alternatifler);
        };
        tanima.onerror = (e) => {
            sonucAlindi = true;
            hataBildir(e.error);
        };
        tanima.onend = () => {
            dinlemeDurumu(false);
            bip(false);
            tanima = null;
            if (!sonucAlindi) bildir('Bir şey duyamadım. Tekrar denemek için mikrofon düğmesine basın.');
        };

        try {
            tanima.start();   // Mikrofon izni yalnızca bu kullanıcı eylemiyle istenir
        } catch (e) {
            dinlemeDurumu(false);
            bildir('Sesli komut başlatılamadı. Lütfen tekrar deneyin.');
        }
    }

    function hataBildir(kod) {
        const mesajlar = {
            'not-allowed': 'Mikrofon izni verilmedi. Sesli komut kullanmak için tarayıcı ayarlarından bu siteye mikrofon izni verin.',
            'service-not-allowed': 'Mikrofon izni verilmedi. Sesli komut kullanmak için tarayıcı ayarlarından bu siteye mikrofon izni verin.',
            'audio-capture': 'Mikrofon bulunamadı. Lütfen bir mikrofonun bağlı olduğundan emin olun.',
            'no-speech': 'Bir şey duyamadım. Tekrar denemek için mikrofon düğmesine basın.',
            'network': 'Konuşma tanıma için internet bağlantısı gerekiyor. Bağlantınızı kontrol edin.',
            'aborted': 'Dinleme durduruldu.'
        };
        bildir(mesajlar[kod] || 'Sesli komut sırasında bir hata oluştu. Lütfen tekrar deneyin.');
    }

    // ---------------------------------------------------------
    // METNİ NİYETE ÇEVİRME
    // ---------------------------------------------------------
    // "yapay zekâ ara", "ara tarih", "kütüphanede iktisat bul" → arama niyeti.
    // "ara"/"bul" yalnızca tam kelime olarak sayılır ("araştırma", "İstanbul" etkilenmez).
    const ARAMA_FIILLERI = ['ara', 'arat', 'bul', 'aramasi yap', 'arama yap'];
    const ARAMA_ONEKLERI = ['kutuphanede', 'kutuphanede ara', 'kutuphane', 'kaynaklarda'];
    function aramaCikar(metin) {
        const ozgun = String(metin || '').split(/\s+/)
            .map(k => k.replace(/[^\p{L}\p{N}]/gu, ''))
            .filter(Boolean);
        const sade = ozgun.map(sadelestir);
        if (!sade.length) return null;
        const bitis = sade.join(' ');
        let bas = 0, son = ozgun.length;
        let bulundu = false;
        // Sondaki fiil: "... ara" / "... arama yap"
        for (const f of ARAMA_FIILLERI) {
            if (bitis === f || bitis.endsWith(' ' + f)) { son -= f.split(' ').length; bulundu = true; break; }
        }
        // Baştaki fiil: "ara ..." / "bul ..."
        if (!bulundu && (sade[0] === 'ara' || sade[0] === 'bul' || sade[0] === 'arat')) { bas = 1; bulundu = true; }
        if (!bulundu) return null;
        // "kütüphanede ..." gibi önekleri at
        let kalan = sade.slice(bas, son).join(' ');
        for (const o of ARAMA_ONEKLERI) {
            if (kalan === o || kalan.startsWith(o + ' ')) { bas += o.split(' ').length; break; }
        }
        return ozgun.slice(bas, Math.max(bas, son)).join(' ').toLocaleLowerCase('tr-TR');
    }

    function metniIsle(alternatifler) {
        // Önce arama kalıbı ("… ara"), sonra yerel komut tablosu denenir
        for (const alt of alternatifler) {
            const sorgu = aramaCikar(alt);
            if (sorgu !== null) { uygula({ action: 'library', islem: 'search', sorgu: sorgu }, alt); return; }
        }
        for (const alt of alternatifler) {
            const n = yerelEslestir(alt);
            if (n) { uygula(n, alt); return; }
        }
        uygula({ action: 'unknown' }, alternatifler[0] || '');
    }

    // ---------------------------------------------------------
    // EYLEMLER
    // ---------------------------------------------------------
    function uygula(niyet, metin) {
        if (!engelsizAktif()) return;   // geç gelen yanıtlar mod kapandıktan sonra uygulanmaz
        niyet = niyetDogrula(niyet);
        if (!niyet || niyet.action === 'unknown') {
            bildir((metin ? '“' + metin + '” komutu anlaşılamadı. ' : 'Komut anlaşılamadı. ') + 'Komut listesi için “yardım” deyin.');
            return;
        }
        switch (niyet.action) {
            case 'navigate': return git(niyet.target);
            case 'scroll':   return kaydir(niyet.direction);
            case 'back':     return geriGit();
            case 'read':     return oku(niyet.target);
            case 'font':     return yaziBoyutu(niyet.direction);
            case 'library':  return kutuphaneIslem(niyet);
            case 'mode':     return modDegistir(niyet.direction);
            case 'video':    return tanitimAc();
            case 'help':     return yardimGoster();
            case 'stop':
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                return durumGoster('Seslendirme durduruldu.');
        }
    }

    function git(hedef) {
        const bilgi = HEDEFLER[hedef];
        if (!bilgi) return;

        // Öğretim elemanı ders programı: akademik sayfasındaysa pencereyi doğrudan aç
        if (hedef === 'html/akademik.html#hoca-programi' && window.HocaProgrami) {
            window.HocaProgrami.ac();
            bildir('Öğretim elemanı ders programları açıldı. Ada göre arayabilir ya da fakülte seçebilirsiniz.');
            return;
        }

        if (hedef === 'akademik-takvim') {
            if (document.querySelector('[data-akademik-takvim]')) { takvimAc(); return; }
            try { sessionStorage.setItem(TAKVIM_ANAHTAR, '1'); } catch (e) { /* yoksay */ }
            bildir('Akademik takvim açılıyor.');
            yonlendir(kok + 'html/ogrenci.html');
            return;
        }

        const [sayfa, bolum] = hedef.split('#');
        const hedefUrl = new URL(kok + sayfa, window.location.href);
        const ayniSayfa = hedefUrl.pathname === window.location.pathname ||
            (sayfa === 'index.html' && /\/$/.test(window.location.pathname) && !altSayfa);

        if (ayniSayfa && bolum) {
            const el = document.getElementById(bolum);
            if (el) {
                bildir(bilgi.ad + ' bölümüne gidiliyor.');
                history.replaceState(null, '', '#' + bolum);
                if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
                el.scrollIntoView({ behavior: azHareket() ? 'auto' : 'smooth', block: 'start' });
                el.focus({ preventScroll: true });
                return;
            }
        }
        if (ayniSayfa && !bolum) {
            bildir('Zaten ' + bilgi.ad + ' sayfasındasınız.');
            return;
        }
        bildir(bilgi.ad + ' sayfası açılıyor.');
        yonlendir(kok + hedef);
    }

    // Seslendirmenin başlaması için kısa bir süre tanıyıp yönlendir
    function yonlendir(adres) {
        window.setTimeout(() => { window.location.href = adres; }, 900);
    }

    // ---------------------------------------------------------
    // KÜTÜPHANE: örnek kaynaklarda arama (js/kutuphane.js → window.Kutuphane)
    // ---------------------------------------------------------
    function sonucMetni(o) {
        if (!o) return '';
        if (!o.sayi) return '“' + o.sorgu + '” için sonuç bulunamadı. Başka bir konu deneyin veya “aramayı temizle” deyin.';
        const ad = o.basliklar.join(', ');
        return (o.sorgu ? '“' + o.sorgu + '” için ' : '') + o.sayi + ' örnek kayıt: ' + ad + '.';
    }

    function kutuphaneIslem(n) {
        const K = window.Kutuphane;
        if (n.islem === 'search') {
            if (!n.sorgu) {
                bildir('Ne aramak istersiniz? Örneğin “yapay zekâ ara” deyin.');
                if (K) { const kutu = document.getElementById('kt-arama-kutusu'); if (kutu) kutu.focus(); }
                return;
            }
            if (!K) {
                bildir('Kütüphane sayfasında “' + n.sorgu + '” aranıyor.');
                yonlendir(kok + KUTUPHANE_SAYFA + '?q=' + encodeURIComponent(n.sorgu));
                return;
            }
            const sonuc = K.ara(n.sorgu);
            const bolum = document.getElementById('kaynaklar');
            if (bolum) bolum.scrollIntoView({ behavior: azHareket() ? 'auto' : 'smooth', block: 'start' });
            bildir(sonucMetni(sonuc));
            return;
        }
        if (!K) {
            bildir('Bu komut kütüphane sayfasında çalışır. Kütüphaneye gitmek için “kütüphane” deyin.');
            return;
        }
        if (n.islem === 'clear') {
            const o = K.temizle();
            bildir('Arama temizlendi. Tüm ' + (o ? o.sayi : '') + ' örnek kayıt gösteriliyor.');
            return;
        }
        const o = K.ozet();
        if (o && !o.sorgu) { bildir('Listede ' + o.sayi + ' örnek kayıt var: ' + o.basliklar.join(', ') + '.'); return; }
        bildir(sonucMetni(o));
    }

    // Engelsiz Sürüm'ü sayfadaki düğme üzerinden aç/kapat (kayıt ve duyuru script.js'te)
    function modDegistir(yon) {
        const acik = document.body.classList.contains('engelsiz-mod');
        const istenen = yon === 'on';
        if (acik === istenen) {
            bildir(istenen ? 'Engelsiz sürüm zaten açık.' : 'Zaten standart sürümdesiniz.');
            return;
        }
        const btn = document.getElementById('btn-accessibility') || document.getElementById('btn-floating-accessibility');
        if (!btn) { bildir('Bu sayfada sürüm değiştirilemiyor.'); return; }
        btn.click();
        seslendir(istenen ? 'Engelsiz sürüm açıldı.' : 'Standart sürüme geçildi.');
    }

    // Web Sitesi Tanıtımı penceresini aç (video kendiliğinden başlamaz)
    function tanitimAc() {
        if (!window.SiteTanitim) { bildir('Bu sayfada tanıtım videosu bulunamadı.'); return; }
        window.SiteTanitim.ac();
        durumGoster('Web sitesi tanıtım videosu açıldı.');
        seslendir('Tanıtım videosu açıldı. Oynatmak için oynat düğmesine basın.');
    }

    function takvimAc() {
        const btn = document.querySelector('[data-akademik-takvim]');
        if (!btn) return;
        btn.click();
        durumGoster('Akademik takvim açıldı.');
        seslendir('Akademik takvim açıldı.');
    }

    function kaydir(yon) {
        const davranis = azHareket() ? 'auto' : 'smooth';
        const miktar = Math.round(window.innerHeight * 0.8);
        if (yon === 'down') { window.scrollBy({ top: miktar, behavior: davranis }); bildir('Aşağı kaydırıldı.'); }
        if (yon === 'up')   { window.scrollBy({ top: -miktar, behavior: davranis }); bildir('Yukarı kaydırıldı.'); }
        if (yon === 'top')  { window.scrollTo({ top: 0, behavior: davranis }); bildir('Sayfanın başına gidildi.'); }
        if (yon === 'bottom') {
            window.scrollTo({ top: document.documentElement.scrollHeight, behavior: davranis });
            bildir('Sayfanın sonuna gidildi.');
        }
    }

    function geriGit() {
        if (window.history.length > 1) {
            bildir('Önceki sayfaya dönülüyor.');
            window.setTimeout(() => window.history.back(), 700);
        } else {
            bildir('Dönülecek önceki sayfa yok.');
        }
    }

    function oku(ne) {
        if (ne === 'title') {
            bildir('Bu sayfa: ' + (document.title || 'başlıksız sayfa'));
            return;
        }
        const h1 = document.querySelector('main h1') || document.querySelector('h1');
        const metin = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : '';
        bildir(metin ? 'Ana başlık: ' + metin : 'Bu sayfada ana başlık bulunamadı. Sayfa: ' + document.title);
    }

    function yaziAdimiAl() {
        let deger = 100;
        try { deger = parseFloat(localStorage.getItem(YAZI_ANAHTAR)) || 100; } catch (e) { /* yoksay */ }
        const i = YAZI_ADIMLARI.indexOf(deger);
        return i === -1 ? 0 : i;
    }

    function yaziUygula(i) {
        const deger = YAZI_ADIMLARI[i];
        document.documentElement.style.fontSize = deger === 100 ? '' : deger + '%';
    }

    function yaziBoyutu(yon) {
        let i = yaziAdimiAl();
        if (yon === 'increase') {
            if (i >= YAZI_ADIMLARI.length - 1) { bildir('Yazı boyutu zaten en büyük seviyede.'); return; }
            i++;
        } else if (yon === 'decrease') {
            if (i <= 0) { bildir('Yazı boyutu zaten normal seviyede.'); return; }
            i--;
        } else {
            i = 0;
        }
        yaziUygula(i);
        try { localStorage.setItem(YAZI_ANAHTAR, String(YAZI_ADIMLARI[i])); } catch (e) { /* yoksay */ }
        bildir('Yazı boyutu yüzde ' + YAZI_ADIMLARI[i] + ' olarak ayarlandı.');
    }

    function yardimGoster() {
        const ozet = 'Kullanabileceğiniz komutlar: sayfa adı söyleyerek gitme, örneğin yemekhane veya iletişim; ' +
            'haberler, etkinlikler, duyurular; akademik takvim; kütüphanede arama için örneğin yapay zekâ ara; sonuçları oku; aramayı temizle; ' +
            'aşağı, yukarı, en üste; geri git; neredeyim; başlığı oku; engelsiz sürüme geç, standart sürüme geç; ' +
            'yazıyı büyüt, yazıyı küçült; tanıtım videosu; hoca ders programı; dur. Kısayol tuşu Alt artı V.';
        durumGoster('Komut listesi açıldı.');
        seslendir(ozet);
        if (yardimPenceresi && !yardimPenceresi.open) {
            if (typeof yardimPenceresi.showModal === 'function') {
                yardimPenceresi.showModal();
            } else {
                yardimPenceresi.setAttribute('open', '');
            }
            const kapat = yardimPenceresi.querySelector('.sk-yardim-kapat');
            if (kapat) kapat.focus();
        }
    }

    // ---------------------------------------------------------
    // KLAVYE KISAYOLU: Alt + V (AltGr = Ctrl+Alt hariç tutulur)
    // ---------------------------------------------------------
    function kisayol(e) {
        if (!engelsizAktif() || !SR) return;
        if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && (e.code === 'KeyV' || String(e.key).toLowerCase() === 'v')) {
            e.preventDefault();
            if (dinliyor) durdur(); else baslat();
        }
    }

    // ---------------------------------------------------------
    // BAŞLATMA
    // ---------------------------------------------------------
    // Düğmeyi göster; tarayıcı desteklemiyorsa not göster
    function modaGoreAyarla() {
        const aktif = engelsizAktif();
        const kap = dugme && dugme.closest('.sk-kap');
        if (kap) {
            kap.hidden = !aktif;
            dugme.hidden = !SR;
            kap.querySelector('.sk-not').hidden = !!SR;
        }
        if (!aktif) tamamenDurdur();
        yaziUygula(yaziAdimiAl());
        if (aktif && SR && window.location.protocol === 'file:') durumGoster(FILE_MESAJI, true);
        return aktif;
    }

    function hazirla() {
        arayuzOlustur();
        document.addEventListener('keydown', kisayol);
        modaGoreAyarla();
        // Bazı tarayıcılarda sesler geç yüklenir; Türkçe sesi önceden iste
        if ('speechSynthesis' in window) window.speechSynthesis.getVoices();

        // "Akademik takvim" komutuyla başka sayfadan gelindiyse takvimi aç
        let takvimBekliyor = false;
        try {
            takvimBekliyor = sessionStorage.getItem(TAKVIM_ANAHTAR) === '1';
            sessionStorage.removeItem(TAKVIM_ANAHTAR);
        } catch (e) { /* yoksay */ }
        if (takvimBekliyor && engelsizAktif()) window.setTimeout(takvimAc, 400);

        // "… ara" komutuyla kütüphaneye gelindiyse sonucu seslendir
        if (window.Kutuphane && engelsizAktif() && new URLSearchParams(window.location.search).get('q')) {
            window.setTimeout(() => bildir(sonucMetni(window.Kutuphane.ozet())), 600);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hazirla);
    } else {
        hazirla();
    }
})();
