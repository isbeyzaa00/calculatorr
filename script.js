// Soru veri yapısı [cite: 85, 86]
const sorular = [
    {
        soruMetni: "CSS'de öğeleri yan yana dizmek için hangi display özelliği kullanılır?",
        secenekler: ["block", "inline", "flex", "static"],
        dogruCevap: "flex"
    },
    {
        soruMetni: "Hangisi bir JavaScript veri tipi değildir?",
        secenekler: ["String", "Boolean", "Integer", "Float"], // JS'de Number kullanılır
        dogruCevap: "Integer"
    }
];

let mevcutSoruIndex = 0;
let toplamPuan = 0; // camelCase isimlendirme 

// Sınavı Başlat Fonksiyonu [cite: 87]
function sinaviBaslat() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    soruGetir();
}

// Sıradaki soruyu DOM'a basan fonksiyon [cite: 88]
function soruGetir() {
    const soru = sorular[mevcutSoruIndex];
    document.getElementById('question-text').innerText = soru.soruMetni;
    // ... Seçeneklerin oluşturulması ve Event Listener eklenmesi
}

// Sonuç Ekranı Raporlama [cite: 89]
function sonuclariGoster() {
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    document.getElementById('score-text').innerText = `Toplam Skorunuz: ${toplamPuan}`;
}