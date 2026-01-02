// Tombol "Selengkapnya"
const toggleButton = document.getElementById('toggleButton');
const moreContent = document.getElementById('moreContent');
toggleButton.addEventListener('click', () => {
    if (moreContent.style.display === 'none' || moreContent.style.display === '') {
        moreContent.style.display = 'block';
        toggleButton.textContent = "Sembunyikan";
    } else {
        moreContent.style.display = 'none';
        toggleButton.textContent = "Selengkapnya";
    }
});

// Tips Interaktif
const tipButton = document.getElementById('tipButton');
const tipText = document.getElementById('tip');
tipButton.addEventListener('click', () => {
    const tips = [
        "Catat semua pengeluaran bulanan.",
        "Pisahkan tabungan & dana darurat.",
        "Investasi sebagian pendapatan.",
        "Hindari utang konsumtif.",
        "Tetapkan anggaran bulanan.",
        "Diversifikasi investasi.",
        "Pantau inflasi & sesuaikan pengeluaran.",
        "Belajar literasi keuangan dari buku/kursus."
    ];
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    tipText.textContent = randomTip;
});

// Kuis Ekonomi
const submitQuiz = document.getElementById('submitQuiz');
const quizResult = document.getElementById('quizResult');
submitQuiz.addEventListener('click', () => {
    let score = 0;
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    if (!q1 || !q2 || !q3) {
        quizResult.textContent = "Silakan jawab semua pertanyaan!";
        return;
    }

    if (q1.value === "b") score++;
    if (q2.value === "c") score++;
    if (q3.value === "b") score++;

    quizResult.textContent = `Kamu mendapatkan ${score} dari 3 jawaban!`;
});

