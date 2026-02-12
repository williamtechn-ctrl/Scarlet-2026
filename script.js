document.title = config.pageTitle;

// Apply colors
document.documentElement.style.setProperty('--bgStart', config.colors.backgroundStart);
document.documentElement.style.setProperty('--bgEnd', config.colors.backgroundEnd);
document.documentElement.style.setProperty('--btnBg', config.colors.buttonBackground);
document.documentElement.style.setProperty('--btnHover', config.colors.buttonHover);

const questionText = document.getElementById("questionText");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const loveMeter = document.getElementById("loveMeter");
const loveText = document.getElementById("loveText");
const increaseLove = document.getElementById("increaseLove");
const celebration = document.getElementById("celebration");

let love = 0;
let stage = 1;

// Floating emojis
function createFloatingEmoji() {
    const span = document.createElement("span");
    const emojis = [...config.floatingEmojis.hearts, ...config.floatingEmojis.bears];
    span.innerText = emojis[Math.floor(Math.random()*emojis.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = (10 + Math.random()*10) + "s";
    document.querySelector(".background").appendChild(span);

    setTimeout(()=> span.remove(), 20000);
}

setInterval(createFloatingEmoji, 500);

// First question
function loadFirstQuestion() {
    questionText.innerText = config.questions.first.text;
    yesBtn.innerText = config.questions.first.yesBtn;
    noBtn.innerText = config.questions.first.noBtn;
}

loadFirstQuestion();

// No button runs away
noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 80 + "vw";
    noBtn.style.top = Math.random() * 80 + "vh";
});

yesBtn.addEventListener("click", () => {
    if(stage === 1){
        stage = 2;
        questionText.innerText = config.questions.second.text;
        document.getElementById("buttons").classList.add("hidden");
        loveMeter.classList.remove("hidden");
        increaseLove.innerText = config.questions.second.startText;
    }
    else if(stage === 3){
        showCelebration();
    }
});

increaseLove.addEventListener("click", () => {
    love += Math.floor(Math.random()*500) + 100;
    loveText.innerText = love + "%";

    if(love > 5000){
        loveText.innerText = config.loveMessages.extreme;
    }
    else if(love > 1000){
        loveText.innerText = config.loveMessages.high;
    }
    else if(love > 100){
        loveText.innerText = config.loveMessages.normal;
    }

    if(love > 300){
        stage = 3;
        loveMeter.classList.add("hidden");
        document.getElementById("buttons").classList.remove("hidden");
        questionText.innerText = config.questions.third.text;
        yesBtn.innerText = config.questions.third.yesBtn;
        noBtn.innerText = config.questions.third.noBtn;
    }
});

function showCelebration(){
    document.querySelector(".container").innerHTML = `
        <h1>${config.celebration.title}</h1>
        <p>${config.celebration.message}</p>
        <div style="font-size:40px">${config.celebration.emojis}</div>
    `;
}
