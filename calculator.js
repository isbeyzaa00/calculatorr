/**
 * Rüya Giyim Maliyet Hesaplama Motoru
 * Kullanıcı seçimlerine göre dinamik fiyat döndürür.
 */

const btnHesapla = document.getElementById('btnHesapla');
const tutarDegeri = document.getElementById('tutarDegeri');

btnHesapla.addEventListener('click', () => {
    // Input Handling: Veri toplama [cite: 72]
    const adet = parseInt(document.getElementById('urunAdedi').value);
    const kumasBirimFiyat = parseInt(document.getElementById('kumasTuru').value);
    const islemeVarMi = document.getElementById('ozelIsleme').checked;

    // Algoritma (Logic): Matematiksel hesaplama [cite: 75, 76]
    let toplamMaliyet = adet * kumasBirimFiyat;

    if (islemeVarMi) {
        toplamMaliyet += 500;
    }

    // DOM Manipülasyonu: Sayfa yenilenmeden veriyi gösterme [cite: 77]
    tutarDegeri.textContent = toplamMaliyet.toLocaleString('tr-TR');
    
    // Görsel geri bildirim
    document.getElementById('sonucAlani').style.borderLeft = "5px solid #c5a059";
});