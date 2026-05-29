/* =========================
   BASIC ELEMENTS
========================= */

const display =
document.getElementById("display");

const imageContainer =
document.getElementById("imageContainer");

const total =
document.getElementById("total");

const clickSound =
document.getElementById("clickSound");

const successSound =
document.getElementById("successSound");

const popSound =
document.getElementById("popSound");

const wrongSound =
document.getElementById("wrongSound");

const warningSound =
document.getElementById("warningSound");


let expression = "";

/* =========================
   MASCOT
========================= */

const mascotFace =
document.getElementById("mascotFace");

const mascotText =
document.getElementById("mascotText");

/* =========================
   STORY MODE
========================= */

const storyCharacter =
document.getElementById("storyCharacter");

const storyText =
document.getElementById("storyText");

const carrotFill =
document.getElementById("carrotFill");

const carrotCount =
document.getElementById("carrotCount");

let carrots = 0;

/* =========================
   TAB ELEMENTS
========================= */

const calculatorTab =
document.getElementById("calculatorTab");

const practiceTab =
document.getElementById("practiceTab");

const gameTab =
document.getElementById("gameTab");

const calculatorSection =
document.getElementById("calculatorSection");

const practiceSection =
document.getElementById("practiceSection");

const gameSection =
document.getElementById("gameSection");

/* =========================
   PRACTICE ELEMENTS
========================= */

const question =
document.getElementById("question");

const answerInput =
document.getElementById("answerInput");

const scoreText =
document.getElementById("score");

const levelText =
document.getElementById("levelText");

const timerText =
document.getElementById("timer");

const timerProgress =
document.getElementById("timerProgress");

/* =========================
   GAME ELEMENTS
========================= */

const gameQuestion =
document.getElementById("gameQuestion");

const balloonArea =
document.getElementById("balloonArea");

const gameScoreText =
document.getElementById("gameScore");

/* =========================
   VARIABLES
========================= */

let num1;
let num2;
let correctAnswer;

let score = 0;

let level = 1;

let difficulty = "easy";

let timeLeft = 10;

let timerInterval;

let gameAnswer;

let gameScore = 0;

/* =========================
   SOUND
========================= */

function playClick(){

    clickSound.currentTime = 0;

    clickSound.play();
}

/* =========================
   CALCULATOR FUNCTIONS
========================= */

function appendNumber(number){

    playClick();

    if(display.innerText === "0"){

        expression = "";
    }

    expression += number;

    display.innerText = expression;
}

function appendOperator(operator){

    playClick();

    expression += operator;

    display.innerText = expression;
}

function clearDisplay(){

    expression = "";

    display.innerText = "0";

    imageContainer.innerHTML = "";

    total.innerText = "0";
}

function backspace(){

    expression =
    expression.slice(0,-1);

    display.innerText =
    expression || "0";
}

function calculate(){

    try{

        let result =
        eval(expression);

        display.innerText =
        result;

        total.innerText =
        result;

        generateImages(result);

        successSound.play();

        expression =
        result.toString();
    }

    catch{

        display.innerText =
        "Error";
    }
}

/* =========================
   GENERATE EMOJIS
========================= */

function generateImages(number){

    imageContainer.innerHTML = "";

    if(number > 100){

        imageContainer.innerHTML =
        "<h3>Too many objects 😅</h3>";

        return;
    }

    const emojis = [

        "🍎",
        "⭐",
        "🍕",
        "⚽",
        "🍓",
        "🧸"

    ];

    let randomEmoji =
    emojis[
    Math.floor(
    Math.random()*emojis.length
    )
    ];

    for(let i=0; i<number; i++){

        let emoji =
        document.createElement("div");

        emoji.classList.add("emoji");

        emoji.innerText =
        randomEmoji;

        imageContainer
        .appendChild(emoji);
    }
}

/* =========================
   TAB SWITCHING
========================= */

calculatorTab.addEventListener("click",()=>{

    calculatorSection.style.display =
    "flex";

    practiceSection.style.display =
    "none";

    gameSection.style.display =
    "none";

    calculatorTab.classList.add("active");

    practiceTab.classList.remove("active");

    gameTab.classList.remove("active");

    clearInterval(timerInterval);
});

practiceTab.addEventListener("click",()=>{

    calculatorSection.style.display =
    "none";

    practiceSection.style.display =
    "block";

    gameSection.style.display =
    "none";

    practiceTab.classList.add("active");

    calculatorTab.classList.remove("active");

    gameTab.classList.remove("active");

    startTimer();
});

gameTab.addEventListener("click",()=>{

    calculatorSection.style.display =
    "none";

    practiceSection.style.display =
    "none";

    gameSection.style.display =
    "block";

    gameTab.classList.add("active");

    calculatorTab.classList.remove("active");

    practiceTab.classList.remove("active");

    clearInterval(timerInterval);

    startBalloonGame();
});

/* =========================
   DIFFICULTY
========================= */

function setDifficulty(mode){

    difficulty = mode;

    score = 0;

    level = 1;

    scoreText.innerText =
    score;

    levelText.innerText =
    `Level ${level}`;

    generateQuestion();

    startTimer();
}

/* =========================
   GENERATE QUESTIONS
========================= */

function generateQuestion(){

    let operator;

    /* EASY */

    if(difficulty === "easy"){

        num1 =
        Math.floor(Math.random()*10)+1;

        num2 =
        Math.floor(Math.random()*10)+1;

        let operators =
        ['+','-'];

        operator =
        operators[
        Math.floor(
        Math.random()*operators.length
        )
        ];
    }

    /* MEDIUM */

    else if(difficulty === "medium"){

        num1 =
        Math.floor(Math.random()*30)+1;

        num2 =
        Math.floor(Math.random()*20)+1;

        let operators =
        ['+','-','*'];

        operator =
        operators[
        Math.floor(
        Math.random()*operators.length
        )
        ];
    }

    /* HARD */

    else{

        num1 =
        Math.floor(Math.random()*100)+1;

        num2 =
        Math.floor(Math.random()*20)+1;

        let operators =
        ['+','-','*','/'];

        operator =
        operators[
        Math.floor(
        Math.random()*operators.length
        )
        ];

        if(operator === '/'){

            num1 =
            num2 *
            (Math.floor(Math.random()*10)+1);
        }
    }

    question.innerText =
    `${num1} ${operator} ${num2} = ?`;

    if(operator === '+'){

        correctAnswer =
        num1 + num2;
    }

    else if(operator === '-'){

        correctAnswer =
        num1 - num2;
    }

    else if(operator === '*'){

        correctAnswer =
        num1 * num2;
    }

    else{

        correctAnswer =
        num1 / num2;
    }
}

/* =========================
   TIMER
========================= */

function startTimer(){

    if(practiceSection.style.display === "none"){

        return;
    }

    clearInterval(timerInterval);

    timeLeft = 10;

    timerText.innerText =
    timeLeft;

    timerProgress.style.width =
    "100%";

    timerInterval =
    setInterval(()=>{

        timeLeft--;

        timerText.innerText =
        timeLeft;

        let width =
        (timeLeft / 10) * 100;

        timerProgress.style.width =
        width + "%";

        if(timeLeft <= 3){

            timerProgress.style.background =
            "#ff6b6b";
        }

        else{

            timerProgress.style.background =
            "#42b6f5";
        }

        if(timeLeft <= 0){

            clearInterval(timerInterval);

            alert("⏰ Time Up!");

            generateQuestion();

            startTimer();
        }

    },1000);
}

/* =========================
   CHECK ANSWER
========================= */

function checkAnswer(){

    let userAnswer =
    Number(answerInput.value);

    /* CORRECT ANSWER */

    if(userAnswer === correctAnswer){

        successSound.play();

        score++;

        scoreText.innerText =
        score;

        /* LEVEL UP */

        if(score % 5 === 0){

            level++;

            levelText.innerText =
            `Level ${level}`;
        }

        /* STORY MODE */

        carrots++;

        carrotCount.innerText =
        carrots;

        let progress =
        (carrots / 10) * 100;

        carrotFill.style.width =
        progress + "%";

        if(carrots < 3){

            storyCharacter.innerText =
            "🐰";

            storyText.innerText =
            "Bunny is searching for carrots 🥕";
        }

        else if(carrots < 6){

            storyCharacter.innerText =
            "🐰";

            storyText.innerText =
            "Yay! Bunny found carrots 🎉";
        }

        else if(carrots < 10){

            storyCharacter.innerText =
            "🐰";

            storyText.innerText =
            "Bunny is getting stronger 💪";
        }

        else{

            storyCharacter.innerText =
            "🏆";

            storyText.innerText =
            "Adventure Completed 🎉";

            carrots = 0;

            setTimeout(()=>{

                carrotFill.style.width =
                "0%";

                carrotCount.innerText =
                carrots;

                storyCharacter.innerText =
                "🐰";

                storyText.innerText =
                "New Adventure Begins 🚀";

            },2500);
        }

        /* HAPPY MASCOT */

        const happyMascots = [

            {
                face:"🐻",
                text:"Great Job!"
            },

            {
                face:"🦊",
                text:"You are smart!"
            },

            {
                face:"🐼",
                text:"Awesome!"
            },

            {
                face:"🐸",
                text:"Fantastic!"
            }
        ];

        let randomHappy =
        happyMascots[
        Math.floor(
        Math.random()*happyMascots.length
        )
        ];

        mascotFace.innerText =
        randomHappy.face;

        mascotText.innerText =
        randomHappy.text;

        document
        .getElementById("popup")
        .classList.remove("hidden");
    }

    /* WRONG ANSWER */

    else{

        const sadMascots = [

            {
                face:"🐰",
                text:"Try Again!"
            },

            {
                face:"🐵",
                text:"Oops!"
            },

            {
                face:"🐱",
                text:"You can do it!"
            }
        ];

        let randomSad =
        sadMascots[
        Math.floor(
        Math.random()*sadMascots.length
        )
        ];

        mascotFace.innerText =
        randomSad.face;

        mascotText.innerText =
        randomSad.text;

        alert("❌ Wrong Answer!");
    }

    answerInput.value = "";

    generateQuestion();

    startTimer();
}

/* =========================
   CLOSE POPUP
========================= */

function closePopup(){

    document
    .getElementById("popup")
    .classList.add("hidden");
}


/* =========================
   SMART BALLOON GAME
========================= */

let balloonSpeed = 7;

function startBalloonGame(){

    balloonArea.innerHTML = "";

    /* RANDOM NUMBERS */

    let num1 =
    Math.floor(Math.random()*20)+1;

    let num2 =
    Math.floor(Math.random()*10)+1;

    /* RANDOM OPERATORS */

    const operators = [

        "+",
        "-",
        "*",
        "/"

    ];

    let operator =
    operators[
        Math.floor(
            Math.random()*operators.length
        )
    ];

    /* PERFECT DIVISION */

    if(operator === "/"){

        num1 =
        num2 *
        (Math.floor(Math.random()*10)+1);
    }

    /* ANSWER */

    if(operator === "+"){

        gameAnswer =
        num1 + num2;
    }

    else if(operator === "-"){

        gameAnswer =
        num1 - num2;
    }

    else if(operator === "*"){

        gameAnswer =
        num1 * num2;
    }

    else{

        gameAnswer =
        num1 / num2;
    }

    /* QUESTION */

    gameQuestion.innerText =
    `${num1} ${operator} ${num2} = ?`;

    /* RANDOM ANSWERS */

    let answers = [

        gameAnswer,
        gameAnswer + 1,
        gameAnswer - 2,
        gameAnswer + 3

    ];

    /* SHUFFLE */

    answers.sort(()=>Math.random()-0.5);

    /* CREATE BALLOONS */

    answers.forEach((num,index)=>{

        let balloon =
        document.createElement("div");

        balloon.classList.add("balloon");

        balloon.innerText =
        num;

        balloon.style.left =
        (index * 22 + 8) + "%";

        /* RANDOM SPEED */

        let speed =
        Math.random()*3 + balloonSpeed;

        balloon.style.animation =
        `floatUp ${speed}s linear forwards`;

        /* WARNING MESSAGE */

        setTimeout(()=>{

            if(balloon.parentElement){

                showWarning(
                    "⚠ Hurry Up!"
                );

                warningSound.play();
            }

        },(speed - 2) * 1000);

        /* CLICK */

        balloon.onclick = ()=>{

            /* CORRECT */

            if(num === gameAnswer){

                balloon.classList.add("pop");

                successSound.play();

                popSound.play();

                gameScore++;

                gameScoreText.innerText =
                gameScore;

                /* LEVEL UP */

                if(gameScore % 5 === 0){

                    balloonSpeed -= 0.5;

                    if(balloonSpeed < 3){

                        balloonSpeed = 3;
                    }

                    showWarning(
                        "🔥 Level Up!"
                    );
                }

                setTimeout(()=>{

                    startBalloonGame();

                },500);
            }

            /* WRONG */

            else{

                balloon.style.animation =
                "shake 0.4s";

                wrongSound.play();

                showWarning(
                    "❌ Wrong Balloon!"
                );

                setTimeout(()=>{

                    balloon.style.animation =
                    "";

                },400);
            }
        };

        /* IF ESCAPES */

        balloon.addEventListener(
        "animationend",
        ()=>{

            if(balloon.parentElement){

                showWarning(
                    "😱 Balloon Escaped!"
                );

                wrongSound.play();

                startBalloonGame();
            }

        });

        balloonArea.appendChild(
            balloon
        );
    });
}

/* =========================
   WARNING POPUP
========================= */

function showWarning(message){

    const warning =
    document.getElementById(
        "warningBox"
    );

    warning.innerText =
    message;

    warning.classList.add(
        "showWarning"
    );

    setTimeout(()=>{

        warning.classList.remove(
            "showWarning"
        );

    },1500);
}


/* =========================
   START APP
========================= */

generateQuestion();