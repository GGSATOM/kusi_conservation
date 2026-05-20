// Bank Soal Conversation Kelas 9 SMP (20 Soal) + Kunci & Penjelasan Lengkap
const quizData = [
    {
        question: "<b>1. Roni:</b> \"I heard that you won the storytelling competition yesterday. Is that true?\"<br><b>Siti:</b> \"Yes, Alhamdulillah. I got first place.\"<br><b>Roni:</b> \"...\"<br><b>Siti:</b> \"Thank you so much, Roni.\"",
        options: ["I'm sorry to hear that.", "Congratulations on your success!", "I don't think it's a good idea.", "You must study harder next time."],
        answer: "Congratulations on your success!",
        explanation: "<b>Jawaban Benar: Congratulations on your success!</b><br>Siti baru saja menyampaikan prestasi gembira memenangkan peringkat pertama lomba bercerita. Ungkapan yang paling tepat digunakan oleh Roni untuk merespons prestasi tersebut adalah memberikan ucapan selamat."
    },
    {
        question: "<b>2. Anya:</b> \"What a beautiful dress you are wearing, Lisa! It really suits you.\"<br><b>Lisa:</b> \"...\"",
        options: ["No, it's not.", "I think you are wrong.", "Thanks. My mother bought it for me.", "I agree with your dress."],
        answer: "Thanks. My mother bought it for me.",
        explanation: "<b>Jawaban Benar: Thanks. My mother bought it for me.</b><br>Anya memberikan sebuah pujian (<i>compliment</i>) mengenai gaun yang dipakai Lisa. Secara aturan kesopanan, respons paling tepat saat menerima pujian adalah mengucapkan terima kasih (<i>Thanks</i>)."
    },
    {
        question: "<b>3. Riko:</b> \"I think we should do our English project at the school library after class.\"<br><b>Fajar:</b> \"... The library is quiet, and we can find many references there.\"",
        options: ["I totally disagree with you.", "I don't think so.", "I exactly agree with you.", "I doubt about that."],
        answer: "I exactly agree with you.",
        explanation: "<b>Jawaban Benar: I exactly agree with you.</b><br>Kalimat lanjutan Fajar mendukung argumen Riko (suasana perpustakaan tenang dan banyak buku referensi). Ini menandakan situasi persetujuan penuh (<i>Agreement</i>)."
    },
    {
        question: "<b>4. Budi:</b> \"The government plans to ban plastic bags in our local traditional market.\"<br><b>Sinta:</b> \"I don't think that's right. It will make the sellers and buyers find it difficult to carry their groceries.\"<br><br><i>From the dialogue, we know that Sinta is expressing...</i>",
        options: ["Agreement", "Disagreement", "Hope", "Congratulation"],
        answer: "Disagreement",
        explanation: "<b>Jawaban Benar: Disagreement</b><br>Sinta melontarkan kalimat pembuka \"<i>I don't think that's right</i>\" (Saya rasa itu kurang tepat). Frasa tersebut adalah penanda kuat dari ekspresi ketidaksetujuan atau <i>Disagreement</i>."
    },
    {
        question: "<b>5. Maya:</b> \"Why do we need to exercise regularly?\"<br><b>Andi:</b> \"We need to exercise regularly ... keep our body fit and healthy.\"",
        options: ["so that", "in order to", "because", "for"],
        answer: "in order to",
        explanation: "<b>Jawaban Benar: in order to</b><br>Setelah rumpang kosong langsung diikuti kata kerja bentuk pertama yaitu <i><b>keep</b> (Verb 1)</i>. Aturan konjungsi tujuan: <i>in order to / to</i> wajib langsung berhadapan dengan kata kerja ($in\\,order\\,to + V1$)."
    },
    {
        question: "<b>6. Edo:</b> \"I will clean the fish tank ... the water stays clear and the fish don't die.\"",
        options: ["in order to", "so that", "to", "because"],
        answer: "so that",
        explanation: "<b>Jawaban Benar: so that</b><br>Setelah rumpang kosong terdapat kalimat lengkap bermula dari subjek \"<i>the water</i>\" diikuti kata kerja \"<i>stays</i>\". Konjungsi tujuan yang tepat untuk menghubungkan klausa/kalimat penuh adalah <i>so that</i> ($so\\,that + S + V$)."
    },
    {
        question: "<b>7. Teacher:</b> \"Attention, please! To prepare for the final examination, you should manage your time wisely.\"<br><b>Students:</b> \"Yes, Sir.\"<br><br><i>The teacher says \"Attention, please!\" because he wants to...</i>",
        options: ["ask for an opinion", "give a compliment", "check students' understanding", "get students' attention"],
        answer: "get students' attention",
        explanation: "<b>Jawaban Benar: get students' attention</b><br>Frasa \"<i>Attention, please!</i>\" memiliki arti \"Mohon perhatian!\". Ungkapan ini bertujuan untuk menarik atau meminta perhatian (<i>get attention</i>) dari lawan bicara."
    },
    {
        question: "<b>8. Dayu:</b> \"Siti, I’m joining the running race tomorrow. Wish me luck!\"<br><b>Siti:</b> \"Of course. ... You have trained so hard for this.\"",
        options: ["I hope you will win the race.", "I don't think you can make it.", "Congratulations on your victory.", "I'm sorry to hear that."],
        answer: "I hope you will win the race.",
        explanation: "<b>Jawaban Benar: I hope you will win the race.</b><br>Dayu meminta doa restu untuk perlombaan esok hari (\"<i>Wish me luck!</i>\"). Kalimat yang tepat untuk mengekspresikan harapan baik di masa depan adalah menggunakan ungkapan harapan (<i>Hope</i>), yaitu \"<i>I hope you will win...</i>\"."
    },
    {
        question: "<b>9. Lina:</b> \"Udin, thank God, finally my father gave me permission to go hiking next week.\"<br><b>Udin:</b> \"That's great! ...\"",
        options: ["I hope you have a safe and wonderful trip.", "You should not go there.", "I disagree with your father.", "Congratulations on your hiking award."],
        answer: "I hope you have a safe and wonderful trip.",
        explanation: "<b>Jawaban Benar: I hope you have a safe and wonderful trip.</b><br>Lina akan pergi mendaki minggu depan. Ungkapan harapan yang logis dan baik untuk melepas kepergian seseorang berlibur/bertualang adalah mendoakan agar perjalanannya aman dan menyenangkan."
    },
    {
        question: "<b>10. Beni:</b> \"I think Taufik Hidayat is the best badminton player in Indonesia's history.\"<br><b>Udin:</b> \"... He won the Olympic gold medal and had a legendary backhand shot.\"",
        options: ["I don't think so.", "I couldn't agree more.", "I totally disagree with you.", "I doubt it."],
        answer: "I couldn't agree more.",
        explanation: "<b>Jawaban Benar: I couldn't agree more.</b><br>Udin memberikan kalimat pendukung berupa daftar prestasi hebat Taufik Hidayat. Ini berarti Udin SANGAT SETUJU dengan Beni. Idiom \"<i>I couldn't agree more</i>\" memiliki arti \"Saya sangat-sangat setuju\"."
    },
    {
        question: "<b>11. Tika:</b> \"What if we order some pizza for lunch?\"<br><b>Sari:</b> \"... We need to eat healthy food, like vegetables or chicken soup. I'm feeling a bit unwell.\"",
        options: ["That's a fantastic idea.", "I'm with you on this.", "I don't think that's a good idea.", "I exactly agree with you."],
        answer: "I don't think that's a good idea.",
        explanation: "<b>Jawaban Benar: I don't think that's a good idea.</b><br>Sari menolak usulan makan pizza dengan alasan ingin makan makanan sehat karena sedang kurang fit. Ungkapan ketidaksetujuan secara halus yang tepat adalah \"<i>I don't think that's a good idea</i>\"."
    },
    {
        question: "<b>12. Edo:</b> \"We must wear a mask and keep our distance ... protect ourselves from viruses.\"",
        options: ["in order to", "so that", "because", "so"],
        answer: "in order to",
        explanation: "<b>Jawaban Benar: in order to</b><br>Kata setelah rumpang adalah \"<i>protect</i>\" yang merupakan kata kerja dasar (<i>Verb 1</i>). Oleh karena itu, konjungsi tujuan yang tepat untuk melengkapinya adalah <i>in order to</i>."
    },
    {
        question: "<b>13. Bagus:</b> \"Wow, you can play the guitar beautifully, Linda! You are so talented!\"<br><b>Linda:</b> \"... I still need to practice a lot.\"",
        options: ["Don't mention it.", "Thank you, that's very kind of you.", "Yes, I am the best.", "No, you are wrong."],
        answer: "Thank you, that's very kind of you.",
        explanation: "<b>Jawaban Benar: Thank you, that's very kind of you.</b><br>Linda menerima pujian atas permainan gitarnya yang indah. Cara merespons pujian dengan sopan dan tetap rendah hati adalah mengucapkan \"<i>Thank you, that's very kind of you</i>\"."
    },
    {
        question: "<b>14. Teacher:</b> \"Do you understand what I mean, class?\"<br><b>Students:</b> \"Yes, Ma'am.\"<br><br><i>The teacher's expression is used for...</i>",
        options: ["Checking someone's understanding", "Asking for attention", "Giving an opinion", "Showing appreciation"],
        answer: "Checking someone's understanding",
        explanation: "<b>Jawaban Benar: Checking someone's understanding</b><br>Kalimat \"<i>Do you understand what I mean?</i>\" memiliki arti \"Apakah kalian mengerti maksud saya?\". Ungkapan ini digunakan guru untuk memeriksa pemahaman siswa (<i>checking understanding</i>)."
    },
    {
        question: "<b>15. Kiki:</b> \"I think the local movie we watched yesterday was very boring.\"<br><b>Rian:</b> \"... The plot was too predictable and the acting was flat.\"",
        options: ["I disagree with you.", "I agree with you completely.", "I don't think so.", "I'm not sure about that."],
        answer: "I agree with you completely.",
        explanation: "<b>Jawaban Benar: I agree with you completely.</b><br>Rian memberikan alasan penguat bahwa alur ceritanya mudah ditebak dan aktingnya datar. Ini membuktikan bahwa Rian sependapat dengan Kiki bahwa filmnya membosankan (<i>Agreement</i>)."
    },
    {
        question: "<b>16. Udin:</b> \"Look at this! I got an A for my science exam!\"<br><b>Beni:</b> \"... You really deserve it after studying every night.\"",
        options: ["Congratulations, Udin!", "I'm so sorry.", "Wish you good luck.", "That's a bad idea."],
        answer: "Congratulations, Udin!",
        explanation: "<b>Jawaban Benar: Congratulations, Udin!</b><br>Beni memberikan ucapan selamat (\"<i>Congratulations</i>\") karena Udin berhasil meraih nilai A yang sangat memuaskan pada ujian sainsnya."
    },
    {
        question: "<b>17. Mega:</b> \"Why do you consume fresh juice every morning?\"<br><b>Zaki:</b> \"I consume fresh juice every morning ... get enough vitamins and minerals.\"",
        options: ["so that", "to", "for", "because"],
        answer: "to",
        explanation: "<b>Jawaban Benar: to</b><br>Kata \"<i>get</i>\" adalah bentuk kata kerja dasar (<i>Verb 1</i>). Selain <i>in order to</i>, kata sambung pendek yang menunjukkan arti 'untuk/supaya' dan diikuti kata kerja langsung adalah kata <i>to</i> ($to + V1$)."
    },
    {
        question: "<b>18. Ratih:</b> \"I feel that digital books are much better than printed books.\"<br><b>Dian:</b> \"... Printed books are much more comfortable for the eyes, and they don't require battery power.\"",
        options: ["I am with you.", "I take your point.", "I don't think I agree with you.", "That's exactly what I think."],
        answer: "I don't think I agree with you.",
        explanation: "<b>Jawaban Benar: I don't think I agree with you.</b><br>Dian membela keberadaan buku cetak dengan alasan kenyamanan mata dan baterai. Hal ini menunjukkan Dian tidak setuju dengan opini Ratih, sehingga ungkapan ketidaksetujuannya adalah \"<i>I don't think I agree with you</i>\"."
    },
    {
        question: "<b>19. Joni:</b> \"My brother is currently operating on a sick kitten in the clinic.\"<br><b>Susi:</b> \"... Hopefully, the kitten can recover quickly.\"",
        options: ["I hope the operation goes well.", "Congratulations on the kitten.", "I don't think it's right.", "I'm sorry to hear that."],
        answer: "I hope the operation goes well.",
        explanation: "<b>Jawaban Benar: I hope the operation goes well.</b><br>Kakak Joni sedang mengoperasi anak kucing yang sakit. Kalimat harapan yang berkesinambungan dengan konteks medis tersebut adalah berharap agar proses operasinya berjalan lancar."
    },
    {
        question: "<b>20. Nina:</b> \"Your singing voice is like an angel, Alika! You sang the song so emotionally.\"<br><b>Alika:</b> \"... Your compliment made my day.\"",
        options: ["Oh, it was nothing.", "Thank you very much.", "I don't believe you.", "You are wrong."],
        answer: "Thank you very much.",
        explanation: "<b>Jawaban Benar: Thank you very much.</b><br>Alika dipuji suaranya indah bak malaikat oleh Nina. Alika membalas dengan ungkapan terima kasih mendalam (\"<i>Thank you very much</i>\") karena pujian tersebut telah membuat hatinya senang."
    }
];

// State Aplikasi
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

// Elemen HTML
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('progress');
const scoreLiveText = document.getElementById('score-live');
const finalScoreText = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const discussionContainer = document.getElementById('discussion-container');

// Elemen Pembahasan Instan Per Soal
const instantExplanationBox = document.getElementById('instant-explanation-box');
const instantExplanationText = document.getElementById('instant-explanation-text');

// Cek Memori Browser saat dimuat
document.addEventListener('DOMContentLoaded', checkQuizStatus);

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function checkQuizStatus() {
    const userHasDone = localStorage.getItem('english_quiz_done');
    const savedScore = localStorage.getItem('english_quiz_score');

    if (userHasDone === 'true') {
        startScreen.classList.add('hidden');
        questionScreen.classList.add('hidden');
        resultScreen.classList.remove('hidden');
        
        finalScoreText.innerText = savedScore;
        resultMessage.innerHTML = "<span class='text-rose-600 font-bold block mb-1'>⚠️ Access Locked!</span> You have already completed this exercise before.";
        
        restartBtn.classList.add('hidden');
        showFinalDiscussion(); 
    }
}

function startQuiz() {
    if (localStorage.getItem('english_quiz_done') === 'true') return;

    currentQuestionIndex = 0;
    score = 0;
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    hasAnswered = false;
    nextBtn.classList.add('hidden');
    instantExplanationBox.classList.add('hidden'); 
    
    scoreLiveText.innerText = `Score: ${score}`;
    progressText.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.innerHTML = currentQuestion.question;
    optionsContainer.innerHTML = '';
    
    // Acak Tampilan Opsi Pilihan
    const shuffledOptions = [...currentQuestion.options].sort(() => Math.random() - 0.5);
    
    shuffledOptions.forEach(option => {
        const button = document.createElement('button');
        button.innerHTML = option;
        button.className = "w-full text-left p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/30 text-slate-700 font-medium transition-all duration-200 cursor-pointer focus:outline-none";
        
        button.addEventListener('click', () => selectAnswer(button, option, currentQuestion.answer, currentQuestion.explanation));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedButton, selectedOption, correctAnswer, explanationText) {
    if (hasAnswered) return; 
    hasAnswered = true;
    
    const allButtons = optionsContainer.querySelectorAll('button');
    
    // Cek Jawaban & Beri Warna (20 soal * 5 poin = 100)
    if (selectedOption === correctAnswer) {
        selectedButton.className = "w-full text-left p-4 rounded-xl border-2 bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold transition-all cursor-not-allowed";
        score += 5; 
        scoreLiveText.innerText = `Score: ${score}`;
    } else {
        selectedButton.className = "w-full text-left p-4 rounded-xl border-2 bg-rose-50 border-rose-500 text-rose-700 font-semibold transition-all cursor-not-allowed";
        
        allButtons.forEach(button => {
            if (button.innerHTML === correctAnswer) {
                button.className = "w-full text-left p-4 rounded-xl border-2 bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold transition-all cursor-not-allowed";
            }
        });
    }
    
    // Kunci Opsi Pilihan Lainnya
    allButtons.forEach(button => {
        button.disabled = true;
        if (button !== selectedButton && button.innerHTML !== correctAnswer) {
            button.className = "w-full text-left p-4 rounded-xl border-2 border-slate-100 text-slate-400 transition-all cursor-not-allowed";
        }
    });
    
    // Munculkan teks pembahasan instan di bawah soal
    instantExplanationText.innerHTML = explanationText;
    instantExplanationBox.classList.remove('hidden');
    
    nextBtn.classList.remove('hidden');
}

function showResult() {
    questionScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    finalScoreText.innerText = score;
    
    localStorage.setItem('english_quiz_done', 'true');
    localStorage.setItem('english_quiz_score', score);
    
    if (score === 100) {
        resultMessage.innerText = "Excellent! You perfectly mastered Grade 9 English Conversation expressions! 🌟";
    } else if (score >= 70) {
        resultMessage.innerText = "Great job! You have a very good understanding of conversational functions. 👍";
    } else if (score >= 50) {
        resultMessage.innerText = "Good effort! Take a look at the explanations below to patch up your mistakes. 📖";
    } else {
        resultMessage.innerText = "Nice try! Read all the comprehensive review notes below to improve your skills. 💪";
    }

    restartBtn.classList.add('hidden');
    showFinalDiscussion(); 
}

function showFinalDiscussion() {
    discussionContainer.innerHTML = ''; 
    
    quizData.forEach((data) => {
        const discussBlock = document.createElement('div');
        discussBlock.className = "p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm space-y-2";
        
        discussBlock.innerHTML = `
            <div class="text-slate-800 font-medium">${data.question}</div>
            <div class="text-slate-600 bg-white p-3 rounded-lg border border-slate-100 leading-relaxed">${data.explanation}</div>
        `;
        
        discussionContainer.appendChild(discussBlock);
    });
}