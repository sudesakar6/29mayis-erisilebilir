document.addEventListener('DOMContentLoaded', () => {

    // =====================================================
    // YARDIMCI: ERİŞİLEBİLİR MODAL/PANEL AÇMA-KAPAMA
    // (video modalı, takvim modalı ve hızlı erişim panelinde kullanılır)
    // - Açılışta odağı içeri taşır
    // - Tab tuşunu panel içine hapseder (focus trap)
    // - ESC ile kapatır
    // - Kapanışta odağı paneli açan elemana geri döndürür
    // =====================================================
    window.A11yModal = {
        _lastFocused: null,
        _trapHandler: null,
        _aktifModal: null,
        // gorunurlukKontrol=false: açılış animasyonu sırasında (henüz visibility:hidden iken) ilk hedefi bulmak için
        _getFocusable(container, gorunurlukKontrol) {
            const selector = 'a[href], button:not([disabled]), textarea, input, select, video[controls], audio[controls], details > summary, [tabindex]:not([tabindex="-1"])';
            return Array.from(container.querySelectorAll(selector)).filter(el => el.offsetParent !== null &&
                (gorunurlukKontrol === false || getComputedStyle(el).visibility !== 'hidden'));
        },
        // Açılış animasyonu (opacity/visibility geçişi) sürerken focus() başarısız olur;
        // öğe gerçekten odak alana kadar birkaç kare boyunca yeniden dener.
        _odakla(el, deneme) {
            if (!el || typeof el.focus !== 'function') return;
            deneme = deneme || 0;
            el.focus();
            if (document.activeElement !== el && deneme < 40) {
                window.requestAnimationFrame(() => this._odakla(el, deneme + 1));
            }
        },
        _tuzagiKaldir() {
            if (this._trapHandler) {
                document.removeEventListener('keydown', this._trapHandler, true);
                this._trapHandler = null;
            }
        },
        open(modalEl, opts) {
            opts = opts || {};
            // Başka bir modal açıkken yenisi açılırsa eski klavye dinleyicisini temizle (çakışmayı önler)
            this._tuzagiKaldir();
            this._lastFocused = opts.returnFocusTo || document.activeElement;
            this._aktifModal = modalEl;
            modalEl.setAttribute('aria-hidden', 'false');

            const focusables = this._getFocusable(modalEl, false);
            this._odakla(opts.focusTarget || focusables[0] || modalEl);

            this._trapHandler = (e) => {
                if (e.key === 'Escape' || e.key === 'Esc') {
                    e.preventDefault();
                    if (typeof opts.onEscape === 'function') {
                        opts.onEscape();
                    } else {
                        this.close(modalEl);
                    }
                    return;
                }
                if (e.key === 'Tab') {
                    const items = this._getFocusable(modalEl);
                    if (items.length === 0) return;
                    const first = items[0];
                    const last = items[items.length - 1];
                    // Odak bir şekilde modalın dışına çıktıysa içeri geri al
                    if (!modalEl.contains(document.activeElement)) {
                        e.preventDefault();
                        (e.shiftKey ? last : first).focus();
                    } else if (e.shiftKey && document.activeElement === first) {
                        e.preventDefault();
                        last.focus();
                    } else if (!e.shiftKey && document.activeElement === last) {
                        e.preventDefault();
                        first.focus();
                    }
                }
            };
            document.addEventListener('keydown', this._trapHandler, true);
        },
        // opts.odakGeriVer === false: odağı geri verme (ör. bir modaldan diğerine geçerken)
        close(modalEl, opts) {
            opts = opts || {};
            modalEl.setAttribute('aria-hidden', 'true');
            if (this._aktifModal === modalEl) {
                this._tuzagiKaldir();
                this._aktifModal = null;
            }
            if (opts.odakGeriVer !== false && this._lastFocused && typeof this._lastFocused.focus === 'function') {
                this._lastFocused.focus();
            }
        }
    };

    // Ekran okuyucular için ortak durum bildirimi (WCAG 4.1.3 - Durum Mesajları)
    let a11yStatusRegion = document.getElementById('a11y-status');
    if (!a11yStatusRegion) {
        a11yStatusRegion = document.createElement('div');
        a11yStatusRegion.id = 'a11y-status';
        a11yStatusRegion.className = 'sr-only';
        a11yStatusRegion.setAttribute('role', 'status');
        a11yStatusRegion.setAttribute('aria-live', 'polite');
        document.body.appendChild(a11yStatusRegion);
    }
    function duyur(mesaj) {
        a11yStatusRegion.textContent = '';
        window.setTimeout(() => { a11yStatusRegion.textContent = mesaj; }, 50);
    }

    // 1. ÜST BAR LOKASYON MENÜSÜ AÇMA/KAPATMA
    const btnLocation = document.getElementById('btn-location');
    const locationMenu = document.getElementById('location-menu');

    function closeLocationMenu() {
        if (!locationMenu || !btnLocation) return;
        locationMenu.classList.remove('show');
        btnLocation.classList.remove('active');
        btnLocation.setAttribute('aria-expanded', 'false');
    }

    // Menü ekranın sağından/solundan taşarsa (dar ekranlarda) yatayda içeri kaydır
    function ekranaSigdir() {
        const KENAR = 12;
        locationMenu.style.left = '';
        locationMenu.style.right = '';
        const r = locationMenu.getBoundingClientRect();
        const genislik = document.documentElement.clientWidth;
        let kaydir = 0;
        if (r.right > genislik - KENAR) kaydir = (genislik - KENAR) - r.right;
        if (r.left + kaydir < KENAR) kaydir = KENAR - r.left;
        if (kaydir !== 0) {
            locationMenu.style.left = (locationMenu.offsetLeft + kaydir) + 'px';
            locationMenu.style.right = 'auto';
        }
    }

    if (btnLocation && locationMenu) {
        btnLocation.setAttribute('aria-haspopup', 'true');
        btnLocation.setAttribute('aria-expanded', 'false');

        btnLocation.addEventListener('click', (e) => {
            e.stopPropagation();
            const willShow = !locationMenu.classList.contains('show');
            locationMenu.classList.toggle('show', willShow);
            btnLocation.classList.toggle('active', willShow);
            btnLocation.setAttribute('aria-expanded', String(willShow));
            if (willShow) ekranaSigdir();
            if (willShow) {
                const firstItem = locationMenu.querySelector('a');
                if (firstItem) firstItem.focus();
            }
        });

        document.addEventListener('click', (e) => {
            if (!locationMenu.contains(e.target) && !btnLocation.contains(e.target)) {
                closeLocationMenu();
            }
        });

        // Menüden bir öğe seçilince menüyü kapat (aynı sayfadaki #bölüm bağlantılarında açık kalmasın)
        locationMenu.addEventListener('click', (e) => {
            if (e.target.closest('a')) closeLocationMenu();
        });

        locationMenu.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeLocationMenu();
                btnLocation.focus();
            }
        });
    }

    // 2. YÜZEN BUTONLAR (Scroll ve Tıklama)
    const btnAccessibility = document.getElementById('btn-accessibility');
    const btnFloatingAcc = document.getElementById('btn-floating-accessibility');
    const btnScrollTop = document.getElementById('btn-scroll-top');
    const btnFloatingMenu = document.getElementById('btn-floating-menu');
    const btnCloseMenu = document.getElementById('btn-close-menu');
    const quickAccessMenu = document.getElementById('quick-access-menu');

    const body = document.body;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            if (btnFloatingAcc) btnFloatingAcc.classList.add('show');
            if (btnScrollTop) btnScrollTop.classList.add('show');
            if (btnFloatingMenu) btnFloatingMenu.classList.add('show');
        } else {
            if (btnFloatingAcc) btnFloatingAcc.classList.remove('show');
            if (btnScrollTop) btnScrollTop.classList.remove('show');
            if (btnFloatingMenu) btnFloatingMenu.classList.remove('show');
        }
    });

    // Hızlı erişim paneli tam ekran bir iletişim penceresidir
    if (quickAccessMenu) {
        quickAccessMenu.setAttribute('role', 'dialog');
        quickAccessMenu.setAttribute('aria-modal', 'true');
    }

    function closeQuickAccessMenu(opts) {
        if (!quickAccessMenu) return;
        quickAccessMenu.classList.remove('open');
        body.style.overflow = '';
        if (btnFloatingMenu) btnFloatingMenu.setAttribute('aria-expanded', 'false');
        window.A11yModal.close(quickAccessMenu, opts);
    }

    if (btnFloatingMenu && quickAccessMenu && btnCloseMenu) {
        btnFloatingMenu.setAttribute('aria-expanded', 'false');
        btnFloatingMenu.setAttribute('aria-controls', 'quick-access-menu');

        btnFloatingMenu.addEventListener('click', () => {
            quickAccessMenu.classList.add('open');
            body.style.overflow = 'hidden';
            btnFloatingMenu.setAttribute('aria-expanded', 'true');
            window.A11yModal.open(quickAccessMenu, {
                returnFocusTo: btnFloatingMenu,
                focusTarget: btnCloseMenu,
                onEscape: () => closeQuickAccessMenu()
            });
        });

        btnCloseMenu.addEventListener('click', () => closeQuickAccessMenu());

        // Aynı sayfadaki bir bölüme giden bağlantılar (örn. kurumsal.html#sayilarla-29-mayis):
        // paneli kapat ve odağı hedef bölüme taşı
        quickAccessMenu.querySelectorAll('a[href*="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const url = new URL(link.href, window.location.href);
                if (!url.hash || url.pathname !== window.location.pathname) return;
                const hedef = document.getElementById(decodeURIComponent(url.hash.slice(1)));
                if (!hedef) return;
                e.preventDefault();
                closeQuickAccessMenu({ odakGeriVer: false });
                history.replaceState(null, '', url.hash);
                if (!hedef.hasAttribute('tabindex')) hedef.setAttribute('tabindex', '-1');
                const azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                hedef.scrollIntoView({ behavior: azHareket ? 'auto' : 'smooth', block: 'start' });
                hedef.focus({ preventScroll: true });
            });
        });
    }

    if (btnScrollTop) {
        btnScrollTop.addEventListener('click', () => {
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    // 3. ENGELSİZ MOD İŞLEMLERİ
    function metinleBirlikteGuncelle(buton, aktif) {
        if (!buton) return;
        const btnText = buton.querySelector('.btn-text');
        const yeniEtiket = aktif ? 'Standart Sürüme Geç' : 'Engelsiz Sürüme Geç';
        if (btnText) {
            btnText.textContent = yeniEtiket;
        } else {
            // İkon-only buton (örn. yüzen erişilebilirlik butonu)
            buton.setAttribute('aria-label', yeniEtiket);
        }
        buton.setAttribute('title', yeniEtiket);
        buton.setAttribute('aria-pressed', String(aktif));
    }

    function erisilebilirlikDurumunuUygula(aktif, duyuruYap) {
        body.classList.toggle('engelsiz-mod', aktif);
        metinleBirlikteGuncelle(btnAccessibility, aktif);
        metinleBirlikteGuncelle(btnFloatingAcc, aktif);
        // Sayfa betikleri (ör. ana sayfa kaydırıcıları) mod değişikliğine tepki verebilsin
        document.dispatchEvent(new CustomEvent('engelsizmod', { detail: { aktif } }));
        if (duyuruYap) {
            // Yalnızca ekran okuyucuya bildirilir. Tarayıcının kendi ses motoruyla (speechSynthesis)
            // ayrıca seslendirme yapılmaz; ekran okuyucuyla üst üste konuşuyordu.
            duyur(aktif ? 'Engelsiz sürüm aktif edildi.' : 'Standart sürüme geçildi.');
        }
    }

    // Sayfa yüklendiğinde önceki tercihi uygula (sessizce, tekrar sesli bildirim yapmadan)
    erisilebilirlikDurumunuUygula(localStorage.getItem('engelsizMod') === 'aktif', false);

    function toggleAccessibility() {
        const yeniDurum = !body.classList.contains('engelsiz-mod');
        localStorage.setItem('engelsizMod', yeniDurum ? 'aktif' : 'pasif');
        erisilebilirlikDurumunuUygula(yeniDurum, true);
    }

    if (btnAccessibility) btnAccessibility.addEventListener('click', toggleAccessibility);
    if (btnFloatingAcc) btnFloatingAcc.addEventListener('click', toggleAccessibility);

    // 4. HIZLI ERİŞİM SEKME (TAB) FİLTRELEME SİSTEMİ — ARIA "tablist" deseni
    const qaTabsContainer = document.querySelector('.qa-tabs');
    const qaTabs = document.querySelectorAll('.qa-tab');
    const qaGrid = document.querySelector('.qa-grid');
    const qaCards = document.querySelectorAll('.qa-card');

    if (qaTabsContainer && qaTabs.length > 0 && qaCards.length > 0) {
        qaTabsContainer.setAttribute('role', 'tablist');
        qaTabsContainer.setAttribute('aria-label', 'Hızlı erişim kategorileri');
        if (qaGrid) {
            qaGrid.setAttribute('role', 'tabpanel');
            // Not: aria-live kaldırıldı; sekme değişince tüm kart listesinin yeniden okunmasına yol açıyordu.
            qaGrid.id = qaGrid.id || 'qa-grid-panel';
        }

        qaTabs.forEach((tab, index) => {
            tab.setAttribute('role', 'tab');
            tab.setAttribute('aria-selected', tab.classList.contains('active') ? 'true' : 'false');
            tab.setAttribute('tabindex', tab.classList.contains('active') ? '0' : '-1');
            if (qaGrid) tab.setAttribute('aria-controls', qaGrid.id);

            tab.addEventListener('click', () => {
                qaTabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                    t.setAttribute('tabindex', '-1');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                tab.setAttribute('tabindex', '0');

                const targetCategory = tab.getAttribute('data-target');
                qaCards.forEach(card => {
                    card.style.display = (card.getAttribute('data-category') === targetCategory) ? 'flex' : 'none';
                });
            });

            tab.addEventListener('keydown', (e) => {
                let newIndex = null;
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') newIndex = (index + 1) % qaTabs.length;
                if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') newIndex = (index - 1 + qaTabs.length) % qaTabs.length;
                if (e.key === 'Home') newIndex = 0;
                if (e.key === 'End') newIndex = qaTabs.length - 1;
                if (newIndex !== null) {
                    e.preventDefault();
                    qaTabs[newIndex].focus();
                    qaTabs[newIndex].click();
                }
            });
        });
    }

    // 5. MOBİL HAMBURGER MENÜ İŞLEMLERİ
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('mainNav');
    const header = document.querySelector('header');

    if (mobileMenuBtn && mainNav && header) {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.setAttribute('aria-controls', 'mainNav');

        function closeMobileNav() {
            mainNav.classList.remove('show');
            header.classList.remove('menu-open');
            mobileMenuBtn.innerHTML = '☰';
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            body.style.overflow = 'auto';
        }

        mobileMenuBtn.addEventListener('click', () => {
            const willShow = !mainNav.classList.contains('show');
            mainNav.classList.toggle('show', willShow);
            header.classList.toggle('menu-open', willShow);
            mobileMenuBtn.setAttribute('aria-expanded', String(willShow));

            if (willShow) {
                mobileMenuBtn.innerHTML = '✖';
                body.style.overflow = 'hidden';
                const firstLink = mainNav.querySelector('a');
                if (firstLink) firstLink.focus();
            } else {
                closeMobileNav();
            }
        });

        mainNav.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeMobileNav();
                mobileMenuBtn.focus();
            }
        });
    }

    // 6. VİDEO MODALI (images klasörü güncellendi)
    const videoModal = document.getElementById('video-modal');
    const closeVideoBtn = document.getElementById('close-video-modal');
    const promoVideo = document.getElementById('promo-video');
    const btnWhoIs = document.getElementById('btn-who-is');
    const quickAccessVideoLinks = document.querySelectorAll('.open-video-modal');

    const isSubPage = window.location.pathname.includes('/html/');
    const basePath = isSubPage ? '../' : '';

    const normalVideoPath = basePath + 'images/tanitim_video.mp4';
    const accessibleVideoPath = basePath + 'images/tanitim_erisebilir_video.mp4';
    // Altyazı: iki videoda da konuşma ekrana gömülü (açık altyazı) olduğu için ayrı .vtt dosyası kullanılmaz (WCAG 1.2.2).

    function openVideoModal(e) {
        if (e) e.preventDefault();
        let trigger = e ? e.currentTarget : null;

        // Video hızlı erişim panelinden açıldıysa: paneli düzgünce kapat (klavye dinleyicisi dahil)
        // ve video kapanınca odağı gizlenen panel bağlantısına değil, paneli açan butona geri ver.
        if (quickAccessMenu && quickAccessMenu.classList.contains('open')) {
            closeQuickAccessMenu({ odakGeriVer: false });
            trigger = btnFloatingMenu;
        }

        if (document.body.classList.contains('engelsiz-mod')) {
            promoVideo.src = accessibleVideoPath;
        } else {
            promoVideo.src = normalVideoPath;
        }

        videoModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        promoVideo.play();

        window.A11yModal.open(videoModal, {
            returnFocusTo: trigger || btnWhoIs,
            focusTarget: closeVideoBtn,
            onEscape: closeVideoModal
        });
    }

    function closeVideoModal() {
        videoModal.classList.remove('show');
        document.body.style.overflow = '';
        promoVideo.pause();
        promoVideo.currentTime = 0;
        window.A11yModal.close(videoModal);
    }

    if (btnWhoIs) btnWhoIs.addEventListener('click', openVideoModal);
    quickAccessVideoLinks.forEach(link => link.addEventListener('click', openVideoModal));

    if (closeVideoBtn) closeVideoBtn.addEventListener('click', closeVideoModal);
    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) closeVideoModal();
        });
    }

    // 7. YENİ SEKMEDE AÇILAN BAĞLANTILAR İÇİN EKRAN OKUYUCU UYARISI (WCAG 3.2.5)
    // Uyarısı olmayan target="_blank" bağlantılara görünmez "(yeni sekmede açılır)" notu ekler.
    // Sayfa betikleri içeriği sonradan çizdiği için sayfa tamamen yüklendiğinde bir kez daha çalışır.
    function yeniSekmeUyarisiEkle() {
        document.querySelectorAll('a[target="_blank"]').forEach(a => {
            const metin = (a.textContent + ' ' + (a.getAttribute('aria-label') || '')).toLowerCase();
            if (metin.includes('yeni sekme')) return;
            const etiket = a.getAttribute('aria-label');
            if (etiket) { a.setAttribute('aria-label', etiket + ' (yeni sekmede açılır)'); return; }
            const not = document.createElement('span');
            not.className = 'sr-only';
            not.textContent = ' (yeni sekmede açılır)';
            (a.querySelector('.qa-text, .text') || a).appendChild(not);
        });
    }
    yeniSekmeUyarisiEkle();
    window.addEventListener('load', yeniSekmeUyarisiEkle);
});
