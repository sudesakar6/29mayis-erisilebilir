/* =========================================================
   KÜTÜPHANE SAYFASI – örnek kaynak listesinde arama
   Sayfa: html/kutuphane.html   Stil: css/kutuphane.css

   - İçerik HTML'de durur; betik yalnızca filtreleme ekler
     (JavaScript kapalıyken de tüm kayıtlar okunabilir).
   - Sonuç sayısı role="status" bölgesiyle ekran okuyuculara bildirilir.
   - Arama sırasında odak yerinden oynatılmaz (WCAG 3.2.2).
   - Sesli komut modülü (js/sesli-komut.js) window.Kutuphane üzerinden
     ara / temizle / ozet işlevlerini çağırır.
   - Adres satırındaki ?q= değeri sayfa açılışında aranır
     (başka sayfadan "… ara" sesli komutuyla gelindiğinde).
   ========================================================= */
(function () {
    'use strict';

    // Aramada yok sayılan dolgu kelimeleri ("tarih hakkında kitap" → "tarih")
    const DOLGU = ['hakkinda', 'ile', 'ilgili', 'kitap', 'kitaplar', 'kitaplari', 'kitabi', 'kaynak', 'kaynaklar',
        'kaynaklari', 'kaynagi', 'konusunda', 'konulu', 'uzerine', 'bir', 'icin', 've', 'veya', 'olan', 'bana', 'lutfen'];

    // Tek karakteri sadeleştirir; uzunluk korunur (vurgulama konumları için)
    function katla(metin) {
        return String(metin || '').toLocaleLowerCase('tr-TR')
            .replace(/[ç]/g, 'c').replace(/[ğ]/g, 'g').replace(/[ı]/g, 'i')
            .replace(/[ö]/g, 'o').replace(/[ş]/g, 's').replace(/[ü]/g, 'u')
            .replace(/[âáà]/g, 'a').replace(/[îí]/g, 'i').replace(/[ûú]/g, 'u');
    }

    function terimlereAyir(sorgu) {
        return katla(sorgu).replace(/[^a-z0-9\s]/g, ' ').split(/\s+/)
            .filter(t => t && !DOLGU.includes(t));
    }

    // Kelime tam bulunamazsa sonundaki eki kırparak dener ("tarihle" → "tarih")
    function terimBul(metin, terim) {
        let t = terim;
        while (t.length >= 3) {
            if (metin.includes(t)) return t;
            if (t.length <= 4) break;
            t = t.slice(0, -1);
        }
        return null;
    }

    function kacis(s) {
        return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    // Özgün metinde, bulunan terimleri <mark> ile sarar
    function vurgula(ozgun, terimler) {
        const katli = katla(ozgun);
        const isaret = new Array(ozgun.length).fill(false);
        terimler.forEach(t => {
            let i = katli.indexOf(t);
            while (t && i !== -1) {
                for (let j = i; j < i + t.length; j++) isaret[j] = true;
                i = katli.indexOf(t, i + t.length);
            }
        });
        let html = '';
        let acik = false;
        for (let i = 0; i < ozgun.length; i++) {
            if (isaret[i] && !acik) { html += '<mark>'; acik = true; }
            if (!isaret[i] && acik) { html += '</mark>'; acik = false; }
            html += kacis(ozgun[i]);
        }
        if (acik) html += '</mark>';
        return html;
    }

    let form, kutu, temizleDugme, durum, sonucYok, kartlar = [];
    let hazir = false;

    function hazirla() {
        if (hazir) return true;
        form = document.getElementById('kt-arama-formu');
        kutu = document.getElementById('kt-arama-kutusu');
        temizleDugme = document.getElementById('kt-temizle');
        durum = document.getElementById('kt-sonuc-durumu');
        sonucYok = document.getElementById('kt-sonuc-yok');
        if (!form || !kutu) return false;
        hazir = true;

        kartlar = Array.from(document.querySelectorAll('.kt-kaynak')).map(li => {
            const baslik = li.querySelector('h3');
            const aciklama = li.querySelector('.kt-kaynak-govde p');
            return {
                li, baslik, aciklama,
                baslikMetni: baslik.textContent,
                aciklamaMetni: aciklama ? aciklama.textContent : '',
                aranan: katla(li.textContent + ' ' + (li.dataset.anahtar || ''))
            };
        });

        form.addEventListener('submit', e => { e.preventDefault(); ara(kutu.value); });
        temizleDugme.addEventListener('click', () => { temizle(); kutu.focus(); });
        kutu.addEventListener('keydown', e => {
            if (e.key === 'Escape' && kutu.value) { e.preventDefault(); temizle(); }
        });
        // Kutu elle boşaltılırsa (ör. tarayıcının × düğmesi) liste geri gelsin
        kutu.addEventListener('search', () => { if (!kutu.value) temizle(); });

        const q = new URLSearchParams(window.location.search).get('q');
        if (q) {
            ara(q);
            const bolum = document.getElementById('kaynaklar');
            const az = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (bolum) window.setTimeout(() => bolum.scrollIntoView({ behavior: az ? 'auto' : 'smooth', block: 'start' }), 150);
        }
        return true;
    }

    function durumYaz(mesaj) {
        // Aynı mesaj art arda gelse de ekran okuyucu yeniden okusun
        durum.textContent = '';
        window.setTimeout(() => { durum.textContent = mesaj; }, 40);
    }

    function ara(sorgu) {
        if (!hazirla()) return null;
        sorgu = String(sorgu || '').trim().slice(0, 60);
        kutu.value = sorgu;
        const terimler = terimlereAyir(sorgu);

        if (!terimler.length) {
            temizle(sorgu ? 'Aramak için bir konu, kitap veya yazar adı yazın. ' : '');
            return ozet();
        }

        const bulunanlar = [];
        kartlar.forEach(k => {
            const eslesen = terimler.map(t => terimBul(k.aranan, t));
            const uygun = eslesen.every(Boolean);
            k.li.hidden = !uygun;
            k.baslik.innerHTML = uygun ? vurgula(k.baslikMetni, eslesen) : kacis(k.baslikMetni);
            if (k.aciklama) k.aciklama.innerHTML = uygun ? vurgula(k.aciklamaMetni, eslesen) : kacis(k.aciklamaMetni);
            if (uygun) bulunanlar.push(k.baslikMetni);
        });

        sonucYok.hidden = bulunanlar.length > 0;
        temizleDugme.hidden = false;
        durumYaz(bulunanlar.length
            ? '“' + sorgu + '” için ' + bulunanlar.length + ' örnek kayıt bulundu.'
            : '“' + sorgu + '” için sonuç bulunamadı.');
        return { sorgu, sayi: bulunanlar.length, basliklar: bulunanlar };
    }

    function temizle(onEk) {
        if (!hazirla()) return null;
        kutu.value = '';
        kartlar.forEach(k => {
            k.li.hidden = false;
            k.baslik.textContent = k.baslikMetni;
            if (k.aciklama) k.aciklama.textContent = k.aciklamaMetni;
        });
        sonucYok.hidden = true;
        temizleDugme.hidden = true;
        durumYaz((onEk || '') + 'Arama temizlendi. Tüm ' + kartlar.length + ' örnek kayıt gösteriliyor.');
        return ozet();
    }

    function ozet() {
        if (!hazirla()) return null;
        const gorunen = kartlar.filter(k => !k.li.hidden).map(k => k.baslikMetni);
        return { sorgu: kutu.value, sayi: gorunen.length, basliklar: gorunen };
    }

    // Sesli komut modülü için arayüz
    window.Kutuphane = { ara, temizle, ozet };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hazirla);
    } else {
        hazirla();
    }
})();
