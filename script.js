const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const mainCard = document.getElementById('main-card');
const successScreen = document.getElementById('success-screen');
const roseImg = document.getElementById('roseImg');
const finalQuote = document.getElementById('final-quote');
const surpriseBtn = document.getElementById('surpriseBtn');
const questionScreen = document.getElementById('question-screen');
const checkAnsBtn = document.getElementById('checkAnsBtn');
const giftScreen = document.getElementById('gift-screen');
const giftBox = document.getElementById('giftBox');
const giftContent = document.getElementById('gift-content');
const finalClickBtn = document.getElementById('finalClickBtn');
const finalLanguageScreen = document.getElementById('final-language-screen');

// 1. Moving the No button
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = "fixed";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// 2. Navigation Logic
yesBtn.addEventListener('click', () => {
    mainCard.classList.add('hidden');
    successScreen.classList.remove('hidden');
});

roseImg.addEventListener('click', () => {
    finalQuote.classList.remove('hidden');
});

surpriseBtn.addEventListener('click', () => {
    successScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
});

checkAnsBtn.addEventListener('click', () => {
    const val = document.getElementById('answerInput').value.toLowerCase().trim();
    if(val === "mama") {
        questionScreen.classList.add('hidden');
        giftScreen.classList.remove('hidden');
    } else {
        document.getElementById('error-msg').classList.remove('hidden');
    }
});

giftBox.addEventListener('click', () => {
    giftBox.classList.add('open');
    setTimeout(() => {
        giftBox.classList.add('hidden');
        giftContent.classList.remove('hidden');
    }, 800);
});

finalClickBtn.addEventListener('click', () => {
    giftScreen.classList.add('hidden');
    finalLanguageScreen.classList.remove('hidden');
    generateLoveText();
});

function generateLoveText() {
    const langs = ["I Love You", "Te Amo", "Je t'aime", "Ich liebe dich", "Ti amo", "S'agapo", "사랑해요", "我爱你", "愛してる", "Eu te amo"];
    const bg = document.getElementById('langBg');
    for (let i = 0; i < 60; i++) {
        const span = document.createElement('span');
        span.className = 'lang-text';
        span.innerText = langs[Math.floor(Math.random() * langs.length)];
        span.style.left = Math.random() * 100 + "vw";
        span.style.top = Math.random() * 100 + "vh";
        bg.appendChild(span);
    }
}