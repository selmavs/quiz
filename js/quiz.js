const themeBtn = document.querySelector("#theme-btn");
const questionEl = document.querySelector("#question");
const optionsEl = document.querySelector("#options");
const resultEl = document.querySelector("#result");
const nextBtn = document.querySelector("#next-btn");
const progressEl = document.querySelector("#progress");
const restartBtn = document.querySelector("#restart-btn");

const questions = [
    { 
        text: "Vättern är Sveriges största sjö", 
        options: [
            { id: "true", text: "Sant" },
            { id: "false", text: "Falskt" }
        ],
        answer: ["false"]
    },
    {
        text: "Sveriges huvudstad ligger vid Mälaren",
        options: [
            { id: "true", text: "Sant" },
            { id: "false", text: "Falskt" }
        ],
        answer: ["true"]
    },
    {
        text: "Göteborg är Sveriges tredje största stad",
        options: [
            { id: "true", text: "Sant" },
            { id: "false", text: "Falskt" }
        ],
        answer: ["false"]
    },
    {
        text: "Stockholm grundades enligt traditionen av Birger Jarl",
        options: [
            { id: "true", text: "Sant" },
            { id: "false", text: "Falskt" }
        ],
        answer: ["true"]
    }
];

let questionIndex = 0;
let answered = false;
let score = 0;

function showQuestion() {
    const currentQuestion = questions[questionIndex];

    progressEl.textContent = `Fråga ${questionIndex + 1} av ${questions.length}`;
    questionEl.textContent = currentQuestion.text;
    resultEl.textContent = "";
    nextBtn.textContent = "Nästa fråga";
    answered = false;

    optionsEl.innerHTML = "";

    currentQuestion.options.forEach((option) => {
        const button = document.createElement("button");
        button.textContent = option.text;
        button.classList.add("answers-btn");
        button.addEventListener("click", () => {
            checkAnswer(option.id);
        });

        optionsEl.append(button);
    });
}

function checkAnswer(choiceId) {
    const currentQuestion = questions[questionIndex];

    if (currentQuestion.answer.includes(choiceId)) {
        resultEl.textContent = "Rätt!";
        score++;
    } else {
        resultEl.textContent = "Fel.";
    }

    answered = true;

    optionsEl.querySelectorAll("button").forEach((button) => {
        button.disabled = true;
    });

    if (questionIndex === questions.length - 1) {
        nextBtn.textContent = "Se resultat";
    }
}

function nextQuestion() {
    if (answered === false) {
        resultEl.textContent = "Nu var du snabb. Först behöver vi ett svar!";
        return;
    }
    
    questionIndex++;

    if (questionIndex === questions.length) {
        finalScore();
    } else {
        showQuestion();
    }
}

function finalScore() {
    progressEl.textContent = "";
    optionsEl.hidden = true;
    nextBtn.hidden = true;
    restartBtn.hidden = false;

    questionEl.textContent = `${score} av ${questions.length} rätt!`;

    const maxScore = questions.length;

    if (score < maxScore * 0.5) {
        resultEl.textContent = "Underkänt";
        resultEl.classList.add("result-fail");
    } else if (score <= maxScore * 0.75) {
        resultEl.textContent = "Bra jobbat!";
        resultEl.classList.add("result-good");
    } else {
        resultEl.textContent = "Riktigt bra jobbat!";
        resultEl.classList.add("result-excellent");
    }
}

function restart() {
    questionIndex = 0;
    score = 0;

    optionsEl.hidden = false;
    nextBtn.hidden = false;
    restartBtn.hidden = true;

    resultEl.classList.remove("result-fail", "result-good", "result-excellent");

    showQuestion();
}

showQuestion();

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restart);