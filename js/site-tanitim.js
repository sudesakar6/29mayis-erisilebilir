/* =========================================================
   WEB SİTESİ TANITIMI – erişilebilir video penceresi
   - Üst çubuktaki "Web Sitesi Tanıtımı" düğmesiyle açılır (aria-haspopup="dialog")
   - Video kendiliğinden başlamaz (WCAG 1.4.2); oynatıcı denetimleri klavyeyle kullanılır
   - Kapatılabilir Türkçe altyazı (WCAG 1.2.2), bölüm düğmeleri ve tam metin (WCAG 1.2.1 / 1.2.8)
   - Odak pencere içinde tutulur, Esc ile kapanır, odak düğmeye geri döner (WCAG 2.1.2 / 2.4.3)
   ========================================================= */
(function () {
    'use strict';

    const dugme = document.getElementById('btn-site-tanitim');
    if (!dugme) return;

    const kok = window.location.pathname.includes('/html/') ? '../' : '';
    const BOLUMLER = window.SITE_TANITIM_BOLUMLER || [];
    const ALTYAZI = window.SITE_TANITIM_ALTYAZI || [];

    let pencere = null, video = null, kapatBtn = null, durum = null, bolumListesi = null;

    function sure(sn) {
        sn = Math.max(0, Math.floor(sn));
        return Math.floor(sn / 60) + ':' + String(sn % 60).padStart(2, '0');
    }
    function el(etiket, ozellik, cocuklar) {
        const e = document.createElement(etiket);
        Object.entries(ozellik || {}).forEach(([k, v]) => {
            if (k === 'text') e.textContent = v;
            else if (k === 'class') e.className = v;
            else e.setAttribute(k, v);
        });
        (cocuklar || []).forEach(c => c && e.appendChild(c));
        return e;
    }

    function olustur() {
        // Video ve altyazı
        video = el('video', {
            id: 'site-tanitim-video', controls: '', preload: 'metadata', playsinline: '',
            poster: kok + 'images/site-tanitim-kapak.jpg',
            'aria-describedby': 'site-tanitim-aciklama'
        });
        video.appendChild(el('source', { src: kok + 'images/site-tanitim.mp4', type: 'video/mp4' }));
        const iz = el('track', { kind: 'captions', srclang: 'tr', label: 'Türkçe', src: kok + 'images/site-tanitim.vtt', default: '' });
        video.appendChild(iz);
        video.appendChild(document.createTextNode('Tarayıcınız video oynatmayı desteklemiyor. Aşağıdaki video metnini okuyabilirsiniz.'));
        // .vtt yüklenemezse altyazıyı gömülü veriden ekle
        iz.addEventListener('error', () => {
            if (!('VTTCue' in window) || !ALTYAZI.length) return;
            const t = video.addTextTrack('captions', 'Türkçe', 'tr');
            ALTYAZI.forEach(([a, b, m]) => t.addCue(new VTTCue(a, b, m)));
            t.mode = 'showing';
        });

        // Bölüm düğmeleri
        bolumListesi = el('ol', { class: 'st-bolumler' });
        BOLUMLER.forEach((b, i) => {
            // Erişilebilir ad görünen yazıyla başlar (WCAG 2.5.3): "0:28 Ana sayfa bölümünü oynat"
            const btn = el('button', { type: 'button', class: 'st-bolum-btn', 'data-i': String(i) }, [
                el('span', { class: 'st-zaman', text: sure(b.t) }),
                el('span', { class: 'st-bolum-ad', text: b.ad }),
                el('span', { class: 'sr-only', text: ' bölümünü oynat' })
            ]);
            btn.addEventListener('click', () => {
                video.currentTime = b.t;
                const p = video.play();
                if (p && p.catch) p.catch(() => {});
                durum.textContent = b.ad + ' bölümü oynatılıyor.';
            });
            bolumListesi.appendChild(el('li', {}, [btn]));
        });

        // Tam metin (açılır)
        const metin = el('div', { class: 'st-metin', id: 'site-tanitim-metin' });
        BOLUMLER.forEach(b => {
            metin.appendChild(el('h4', { text: sure(b.t) + ' – ' + b.ad }));
            metin.appendChild(el('p', { text: b.metin.trim() }));
        });
        const ayrinti = el('details', { class: 'st-ayrinti' }, [
            el('summary', { text: 'Video metnini göster' }), metin
        ]);

        kapatBtn = el('button', { type: 'button', class: 'st-kapat', 'aria-label': 'Tanıtım penceresini kapat' }, [
            el('span', { 'aria-hidden': 'true', text: '✖' }), el('span', { class: 'st-kapat-yazi', 'aria-hidden': 'true', text: 'Kapat' })
        ]);
        kapatBtn.addEventListener('click', kapat);

        durum = el('p', { class: 'sr-only', role: 'status', 'aria-live': 'polite' });

        const kutu = el('div', { class: 'st-kutu', role: 'dialog', 'aria-modal': 'true',
            'aria-labelledby': 'site-tanitim-baslik', 'aria-describedby': 'site-tanitim-aciklama' }, [
            el('div', { class: 'st-ust' }, [
                el('h2', { id: 'site-tanitim-baslik', text: 'Web Sitesi Tanıtımı' }),
                kapatBtn
            ]),
            el('p', { id: 'site-tanitim-aciklama', class: 'st-aciklama',
                text: 'Erişilebilir sitemizi anlatan 4 dakika 55 saniyelik video. Video kendiliğinden başlamaz; ' +
                      'Türkçe altyazı açık gelir ve oynatıcıdaki altyazı (CC) düğmesiyle kapatılabilir. ' +
                      'Bölümlere atlayabilir ya da konuşmanın tamamını metin olarak okuyabilirsiniz.' }),
            el('div', { class: 'st-oynatici' }, [video]),
            el('nav', { class: 'st-nav', 'aria-labelledby': 'site-tanitim-bolum-baslik' }, [
                el('h3', { id: 'site-tanitim-bolum-baslik', text: 'Bölümler' }), bolumListesi
            ]),
            ayrinti,
            durum
        ]);

        pencere = el('div', { id: 'site-tanitim-modal', class: 'st-perde', 'aria-hidden': 'true' }, [kutu]);
        pencere.addEventListener('click', e => { if (e.target === pencere) kapat(); });
        document.body.appendChild(pencere);

        // Oynayan bölümü işaretle (aria-current)
        let son = -1;
        video.addEventListener('timeupdate', () => {
            let i = 0;
            BOLUMLER.forEach((b, j) => { if (video.currentTime >= b.t - 0.1) i = j; });
            if (i === son) return;
            son = i;
            bolumListesi.querySelectorAll('.st-bolum-btn').forEach((b, j) => {
                if (j === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
            });
        });
    }

    function ac(e) {
        if (e) e.preventDefault();
        if (!pencere) olustur();
        pencere.classList.add('show');
        document.body.style.overflow = 'hidden';
        if (window.A11yModal) {
            window.A11yModal.open(pencere, { returnFocusTo: dugme, focusTarget: kapatBtn, onEscape: kapat });
        } else {
            pencere.setAttribute('aria-hidden', 'false');
            kapatBtn.focus();
        }
    }

    function kapat() {
        if (!pencere) return;
        video.pause();
        pencere.classList.remove('show');
        document.body.style.overflow = '';
        if (window.A11yModal) window.A11yModal.close(pencere);
        else { pencere.setAttribute('aria-hidden', 'true'); dugme.focus(); }
    }

    dugme.addEventListener('click', ac);
    window.SiteTanitim = { ac: ac, kapat: kapat };
})();
