document.addEventListener("DOMContentLoaded", () => {

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Otomatik hareket kapalı mı? (işletim sistemi tercihi ya da sitenin engelsiz modu)
    const hareketAzalt = () => prefersReducedMotion || document.body.classList.contains('engelsiz-mod');

    // 1. VERİLER: js/haber-veri.js (window.HABER_VERI) — ayrıntılı sayfa (html/haberler.html) ile ortak
    const veri = window.HABER_VERI || { haberler: [], etkinlikler: [], duyurular: [] };
    const kacis = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const detayAdresi = (tur, id) => `html/haberler.html#${tur}-${id}`;
    const anaHaber = veri.haberler.find(h => h.ana) || veri.haberler[0];
    const kucukHaberler = veri.haberler.filter(h => h !== anaHaber).slice(0, 4);

    // 2. HABERLERİ EKRANA YAZDIR
    // Kartın tamamı tıklanabilir; ama bağlantı yalnızca başlıktadır (ekran okuyucu tek, anlamlı bir bağlantı duyar)
    const haberlerAlani = document.getElementById('haberler-alani');
    if (haberlerAlani && anaHaber) {
        const kucukHaberlerHTML = kucukHaberler.map(haber => `
            <article class="small-card kart-tiklanir">
                <div class="small-card-img" style="background-image: url('${kacis(haber.resim)}');" aria-hidden="true"></div>
                <div class="small-card-body">
                    <h3 class="small-card-baslik"><a class="kart-link" href="${detayAdresi('haber', haber.id)}">${kacis(haber.baslik)}</a></h3>
                    <div class="small-card-footer">
                        <span class="date"><span aria-hidden="true">📅</span> ${kacis(haber.tarih)}</span><span class="category-tag ${kacis(haber.kategoriRenk)}">${kacis(haber.kategori)}</span>
                    </div>
                </div>
            </article>`).join('');

        // Not: Bu kartta tek bir "ana haber" olduğu için ileri/geri okları kaldırıldı;
        // birden fazla ana haber eklenirse gerçek bir karusel mantığıyla (duraklat/oynat
        // kontrolü dahil) birlikte geri eklenmelidir (bkz. WCAG 2.2.2).
        haberlerAlani.innerHTML = `
            <article class="news-main-card kart-tiklanir">
                <div class="main-card-image" style="background-image: url('${kacis(anaHaber.resim)}');" aria-hidden="true"></div>
                <div class="main-card-content">
                    <div class="main-card-left-col">
                        <div class="date-box-large">
                            <span class="day">${kacis(anaHaber.gun)}</span>
                            <span class="month">${kacis(anaHaber.ay)}</span>
                        </div>
                        <span class="category-tag ${kacis(anaHaber.kategoriRenk)}">${kacis(anaHaber.kategori)}</span>
                    </div>
                    <div class="main-card-right-col">
                        <h3><a class="kart-link" href="${detayAdresi('haber', anaHaber.id)}">${kacis(anaHaber.baslik)}</a></h3>
                        <p>${kacis(anaHaber.ozet)}</p>
                        <span class="btn-read-more" aria-hidden="true">Devamını oku &rarr;</span>
                    </div>
                </div>
            </article>
            <div class="news-small-cards">
                ${kucukHaberlerHTML}
            </div>
        `;
    }

    // 3-4. ETKİNLİKLERİ VE DUYURULARI EKRANA YAZDIR (ilk üç kayıt)
    function listeSatiri(tur, o, altSatir) {
        return `<article class="list-row kart-tiklanir"><div class="date-box"><span class="day">${kacis(o.gun)}</span><span class="month">${kacis(o.ay)}</span></div><div class="info-box"><h3><a class="kart-link" href="${detayAdresi(tur, o.id)}">${kacis(o.baslik)}</a></h3><p>${altSatir}</p></div></article>`;
    }
    const etkinliklerAlani = document.getElementById('etkinlikler-alani');
    if (etkinliklerAlani) {
        etkinliklerAlani.innerHTML = veri.etkinlikler.slice(0, 3).map(e =>
            listeSatiri('etkinlik', e, `<span aria-hidden="true">📍</span> ${kacis(e.yer)} <span aria-hidden="true">|</span> <span aria-hidden="true">🕒</span> ${kacis(e.saat)}`)).join('');
    }
    const duyurularAlani = document.getElementById('duyurular-alani');
    if (duyurularAlani) {
        duyurularAlani.innerHTML = veri.duyurular.slice(0, 3).map(d =>
            listeSatiri('duyuru', d, `<span aria-hidden="true">📢</span> ${kacis(d.birim)}`)).join('');
    }

    // 5. HERO SLIDER İŞLEMLERİ (artık klavye ile erişilebilir + duraklatılabilir)
    const heroSection = document.getElementById('mainHero');
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDotsContainer = document.getElementById('heroDots');
    const heroDots = document.querySelectorAll('#heroDots .dot');
    let currentHeroIndex = 0;
    let heroInterval = null;
    let heroPlaying = false;

    function showHeroSlide(index) {
        heroSlides.forEach(slide => slide.classList.remove('active'));
        heroDots.forEach(dot => {
            dot.classList.remove('active');
            dot.setAttribute('aria-current', 'false');
        });
        heroSlides[index].classList.add('active');
        heroDots[index].classList.add('active');
        heroDots[index].setAttribute('aria-current', 'true');
        currentHeroIndex = index;
    }

    function nextHeroSlide() {
        showHeroSlide((currentHeroIndex + 1) % heroSlides.length);
    }

    function startHeroAutoplay() {
        if (heroSlides.length < 2) return;
        heroInterval = window.setInterval(nextHeroSlide, 5000);
        heroPlaying = true;
        updateHeroPauseButton();
    }

    function stopHeroAutoplay() {
        if (heroInterval) window.clearInterval(heroInterval);
        heroInterval = null;
        heroPlaying = false;
        updateHeroPauseButton();
    }

    let heroPauseBtn = null;
    function updateHeroPauseButton() {
        if (!heroPauseBtn) return;
        heroPauseBtn.setAttribute('aria-pressed', String(!heroPlaying));
        heroPauseBtn.innerHTML = heroPlaying
            ? '<span aria-hidden="true">⏸</span><span class="sr-only">Kaydırmayı duraklat</span>'
            : '<span aria-hidden="true">▶</span><span class="sr-only">Kaydırmayı başlat</span>';
        heroPauseBtn.setAttribute('title', heroPlaying ? 'Kaydırmayı duraklat' : 'Kaydırmayı başlat');
    }

    if (heroSlides.length > 0 && heroDotsContainer) {
        // Otomatik kayan içerik için manuel duraklat/oynat kontrolü (WCAG 2.2.2)
        heroPauseBtn = document.createElement('button');
        heroPauseBtn.type = 'button';
        heroPauseBtn.className = 'pause-toggle-btn';
        const controlsWrap = document.createElement('div');
        controlsWrap.className = 'carousel-controls';
        controlsWrap.appendChild(heroPauseBtn);
        heroSection.querySelector('.slider-dots-container').appendChild(controlsWrap);

        heroPauseBtn.addEventListener('click', () => {
            if (heroPlaying) { stopHeroAutoplay(); } else { startHeroAutoplay(); }
        });

        heroDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                // Kullanıcı kaydırmayı duraklatmışsa slayt seçimi onu yeniden başlatmaz
                const oynuyordu = heroPlaying;
                stopHeroAutoplay();
                showHeroSlide(index);
                if (oynuyordu && !hareketAzalt()) startHeroAutoplay();
            });
        });

        // Engelsiz moda geçilince kaydırma durur (kullanıcı isterse ▶ ile yeniden başlatabilir)
        document.addEventListener('engelsizmod', (e) => { if (e.detail.aktif) stopHeroAutoplay(); });

        showHeroSlide(0);
        // Hareket azaltma tercihi olan ya da engelsiz moddaki kullanıcılar için otomatik oynatma kapalı başlar
        if (!hareketAzalt()) {
            startHeroAutoplay();
        } else {
            heroPlaying = false;
            updateHeroPauseButton();
        }
    }

    // 6. KAYAN KARTLAR (Track) — duraklatılabilir sürüm
    const sliderSection = document.querySelector('.auto-slider-section');
    const track = document.getElementById('sliderTrack');
    if (track && sliderSection) {
        const cards = Array.from(track.children);
        cards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true'); // klonlanan kartlar yalnızca görsel döngü içindir
            clone.setAttribute('tabindex', '-1');
            clone.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));
            track.appendChild(clone);
        });

        let currentIndex = 0;
        const slideDistance = 304;
        let trackInterval = null;
        let trackPlaying = false;

        const trackPauseBtn = document.createElement('button');
        trackPauseBtn.type = 'button';
        trackPauseBtn.className = 'pause-toggle-btn';
        const trackControlsWrap = document.createElement('div');
        trackControlsWrap.className = 'carousel-controls';
        trackControlsWrap.appendChild(trackPauseBtn);
        sliderSection.insertBefore(trackControlsWrap, sliderSection.querySelector('.slider-container'));

        function updateTrackPauseButton() {
            trackPauseBtn.setAttribute('aria-pressed', String(!trackPlaying));
            trackPauseBtn.innerHTML = trackPlaying
                ? '<span aria-hidden="true">⏸</span><span class="sr-only">Kart kaydırmayı duraklat</span>'
                : '<span aria-hidden="true">▶</span><span class="sr-only">Kart kaydırmayı başlat</span>';
            trackPauseBtn.setAttribute('title', trackPlaying ? 'Kart kaydırmayı duraklat' : 'Kart kaydırmayı başlat');
        }

        function tick() {
            currentIndex++;
            track.style.transition = 'transform 0.5s ease-in-out';
            track.style.transform = `translateX(-${currentIndex * slideDistance}px)`;

            if (currentIndex === cards.length) {
                setTimeout(() => {
                    track.style.transition = 'none';
                    currentIndex = 0;
                    track.style.transform = `translateX(0)`;
                }, 500);
            }
        }

        function startTrack() {
            trackInterval = window.setInterval(tick, 3000);
            trackPlaying = true;
            updateTrackPauseButton();
        }
        function stopTrack() {
            if (trackInterval) window.clearInterval(trackInterval);
            trackInterval = null;
            trackPlaying = false;
            updateTrackPauseButton();
        }

        let kullaniciDurdurdu = false;
        trackPauseBtn.addEventListener('click', () => {
            if (trackPlaying) { stopTrack(); kullaniciDurdurdu = true; } else { startTrack(); kullaniciDurdurdu = false; }
        });

        // Fare kartların üzerindeyken ya da klavye odağı içerideyken kaydırmayı geçici olarak durdur
        // (odaklanılan kartın ekrandan kayıp gitmemesi için — WCAG 2.2.2 / 2.4.11)
        const sliderContainer = sliderSection.querySelector('.slider-container');
        let geciciDurdu = false;
        function geciciDurdur() {
            if (trackPlaying) { stopTrack(); geciciDurdu = true; }
        }
        function devamEt() {
            if (geciciDurdu && !kullaniciDurdurdu && !sliderContainer.matches(':hover') && !sliderContainer.contains(document.activeElement)) {
                geciciDurdu = false;
                startTrack();
            }
        }
        sliderContainer.addEventListener('mouseenter', geciciDurdur);
        sliderContainer.addEventListener('mouseleave', devamEt);
        sliderContainer.addEventListener('focusin', geciciDurdur);
        sliderContainer.addEventListener('focusout', () => window.setTimeout(devamEt, 0));

        document.addEventListener('engelsizmod', (e) => { if (e.detail.aktif) { stopTrack(); kullaniciDurdurdu = true; } });

        if (!hareketAzalt()) {
            startTrack();
        } else {
            trackPlaying = false;
            updateTrackPauseButton();
        }
    }
});
