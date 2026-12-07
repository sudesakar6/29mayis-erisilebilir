/* =========================================================
   YEMEKHANE – ORTAK VERİ
   Kullananlar: html/yemekhane.html (js/yemekhane.js) ve tüm sayfalardaki
   "Portal" penceresi (js/portal-yemek.js).

   Her hafta yalnızca bu dosyayı güncelleyin; sayfa ve portal birlikte güncellenir.
   Haftalık liste: https://portal.29mayis.edu.tr/ (İstanbul 29 Mayıs Üniversitesi Haftalık Yemek Listesi)

   tarih: YYYY-AA-GG biçiminde
   yemekler: [tür, ad, kalori]  – tür: "corba" | "ana" | "yardimci" | "tamamlayici"
   ========================================================= */
window.YEMEK_LISTESI = {
    ogun: "Öğle Yemeği",
    // Kaynak: portal.29mayis.edu.tr – 7–11 Aralık 2026 haftası (6 Aralık 2026'da alındı)
    gunler: [
        { tarih: "2026-12-07", yemekler: [["corba", "Mercimek Çorbası", 161], ["ana", "Fırın Balık", 380], ["yardimci", "Soslu Makarna", 267], ["tamamlayici", "Rokalı Salata", 65]] },
        { tarih: "2026-12-08", yemekler: [["corba", "Tarhana Çorbası", 117], ["ana", "Beşamel Soslu Patlıcan Musakka", 235], ["yardimci", "Pirinç Pilavı", 315], ["tamamlayici", "Cacık", 155]] },
        { tarih: "2026-12-09", yemekler: [["corba", "Yayla Çorbası", 130], ["ana", "Nohut", 275], ["yardimci", "Şehriyeli Bulgur Pilavı", 245], ["tamamlayici", "Karışık Turşu", 40]] },
        { tarih: "2026-12-10", yemekler: [["corba", "Şehriye Çorbası", 126], ["ana", "Tavukburger", 451], ["yardimci", "Elma Dilim Patates", 150], ["tamamlayici", "Lahana Salatası", 98], ["tamamlayici", "Meyve Suyu", 100]] },
        { tarih: "2026-12-11", yemekler: [["corba", "Ezogelin Çorbası", 145], ["ana", "Fırın Mevsim Sebze", 150], ["yardimci", "Bolonez Soslu Makarna", 315], ["tamamlayici", "Yoğurt", 122]] }
    ],
    not: "Yemeğe beklenen sayıdan fazla öğrenci geldiği durumlarda ana yemek ve yardımcı yemek farklı çeşit olarak çıkarılabilir."
};

/* Ortak yardımcılar (sayfa ve portal penceresi birlikte kullanır) */
window.YemekYardimci = {
    TURLER: { corba: "Çorba", ana: "Ana Yemek", yardimci: "Yardımcı Yemek", tamamlayici: "Tamamlayıcı" },
    GUNLER: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
    AYLAR: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],

    // "2026-11-16" → yerel saatle Date (UTC kayması olmasın diye elle ayrıştırılır)
    tarihNesnesi(iso) {
        const [y, a, g] = iso.split('-').map(Number);
        return new Date(y, a - 1, g);
    },
    bugunISO() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    },
    gunAdi(iso) { return this.GUNLER[this.tarihNesnesi(iso).getDay()]; },
    uzunTarih(iso) {
        const d = this.tarihNesnesi(iso);
        return `${d.getDate()} ${this.AYLAR[d.getMonth()]} ${d.getFullYear()}`;
    },
    kisaTarih(iso) {
        const d = this.tarihNesnesi(iso);
        return `${d.getDate()} ${this.AYLAR[d.getMonth()]}`;
    },
    toplamKalori(gun) { return gun.yemekler.reduce((t, y) => t + y[2], 0); },
    haftaAraligi(liste) {
        const ilk = liste.gunler[0].tarih, son = liste.gunler[liste.gunler.length - 1].tarih;
        const d1 = this.tarihNesnesi(ilk), d2 = this.tarihNesnesi(son);
        return d1.getMonth() === d2.getMonth()
            ? `${d1.getDate()} - ${d2.getDate()} ${this.AYLAR[d2.getMonth()]} ${d2.getFullYear()}`
            : `${this.kisaTarih(ilk)} - ${this.uzunTarih(son)}`;
    },

    // Haftalık tablo (sayfa ve portal aynı tabloyu kullanır)
    haftalikTabloHTML(liste, baslikId) {
        const bugun = this.bugunISO();
        const satirlar = liste.gunler.map(g => {
            const hucre = tur => {
                // Aynı türden birden fazla yemek olabilir (ör. salata + meyve suyu): hepsi alt alta yazılır
                const ys = g.yemekler.filter(x => x[0] === tur);
                return ys.length ? ys.map(y => `${y[1]} <span class="kcal-kucuk">(${y[2]} kcal)</span>`).join('<br>') : '—';
            };
            const bugunMu = g.tarih === bugun;
            return `<tr${bugunMu ? ' class="bugun-satir"' : ''}>
                <th scope="row">${this.gunAdi(g.tarih)}<span class="tablo-tarih">${this.kisaTarih(g.tarih)}</span>${bugunMu ? '<span class="bugun-rozet">Bugün</span>' : ''}</th>
                <td>${hucre('corba')}</td><td>${hucre('ana')}</td><td>${hucre('yardimci')}</td><td>${hucre('tamamlayici')}</td>
                <td class="toplam-hucre">${this.toplamKalori(g)} kcal</td>
            </tr>`;
        }).join('');
        return `<div class="table-responsive yemek-tablo-kap">
            <table class="puan-tablosu yemek-tablo" aria-labelledby="${baslikId}">
                <thead><tr><th scope="col">Gün</th><th scope="col">Çorba</th><th scope="col">Ana Yemek</th><th scope="col">Yardımcı Yemek</th><th scope="col">Tamamlayıcı</th><th scope="col">Toplam</th></tr></thead>
                <tbody>${satirlar}</tbody>
            </table>
        </div>`;
    }
};
