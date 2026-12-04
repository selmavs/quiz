const themeBtn = document.querySelector("#theme-btn");
const quizSection = document.querySelector("#quiz-section");
const resultSection = document.querySelector("#result-section");
const questionEl = document.querySelector("#question");
const optionsEl = document.querySelector("#options");
const resultEl = document.querySelector("#result");
const resultTitle = document.querySelector("#result-title");
const resultMsgEl = document.querySelector("#result-msg");
const nextBtn = document.querySelector("#next-btn");
const progressEl = document.querySelector("#progress");
const restartBtn = document.querySelector("#restart-btn");
const checkBtn = document.querySelector("#check-btn");

const questions = [
    { 
        text: "Vättern är Sveriges största sjö", 
        options: ["Sant", "Falskt"],
        answer: [1]
    },
    {
        text: "Sveriges huvudstad ligger vid Mälaren",
        options: ["Sant", "Falskt"],
        answer: [0]
    },
    {
        text: "Göteborg är Sveriges tredje största stad",
        options: ["Sant", "Falskt"],
        answer: [1]
    },
    {
        text: "Stockholm grundades enligt traditionen av Birger Jarl",
        options: ["Sant", "Falskt"],
        answer: [0]
    },
    {
        text: "Vilken är Sveriges näst största ö?",
        options: ["Gotland", "Hisingen", "Öland", "Orust"],
        answer: [2]
    },
    {
        text: "Vilka av dessa är nationalparker i Sverige?",
        options: ["Sarek", "Abisko", "Liseberg", "Skansen"],
        answer: [0, 1]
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
    checkBtn.hidden = true;

    optionsEl.innerHTML = "";

    if (currentQuestion.answer.length > 1) {
        currentQuestion.options.forEach((text, index) => {
            const label = document.createElement("label");
            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.name = "option";
            checkbox.value = index;

            label.append(checkbox, text);
            optionsEl.append(label);
        });
        checkBtn.hidden = false;
    } else {
        currentQuestion.options.forEach((text, index) => {
            const button = document.createElement("button");
            button.textContent = text;
            button.classList.add("answers-btn");
            button.addEventListener("click", () => {
                checkAnswer([index]);
            });

            optionsEl.append(button);
        });
    }
    
    if (questionIndex === questions.length - 1) {
        nextBtn.textContent = "Se resultat";
    }
}

checkBtn.addEventListener("click", () => {
    const checkedIndexes = Array.from(
        document.querySelectorAll('input[name="option"]:checked')
    ).map((input) => Number(input.value));

    if (checkedIndexes.length < 2) {
        resultEl.textContent = "Du måste välja minst två svarsalternativ.";
        return;
    }

    checkAnswer(checkedIndexes);
});

function checkAnswer(chosenIndexes) {
    const answer = questions[questionIndex].answer;

    const isRight =
        chosenIndexes.length === answer.length &&
        chosenIndexes.every((index) => answer.includes(index));

    if (isRight) {
        resultEl.textContent = "Rätt!";
        score++;
    } else {
        resultEl.textContent = "Fel.";
    }

    answered = true;

    optionsEl.querySelectorAll("button, input").forEach((el) => {
        el.disabled = true;
    });
}

function nextQuestion() {
    if (!answered) {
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
    quizSection.hidden = true;
    resultSection.hidden = false;

    resultTitle.textContent = `${score} av ${questions.length} rätt!`;

    const maxScore = questions.length;

    if (score < maxScore * 0.5) {
        resultMsgEl.textContent = "Underkänt";
        resultMsgEl.classList.add("result-fail");
    } else if (score <= maxScore * 0.75) {
        resultMsgEl.textContent = "Bra!";
        resultMsgEl.classList.add("result-good");
    } else {
        resultMsgEl.textContent = "Riktigt bra jobbat!";
        resultMsgEl.classList.add("result-excellent");
    }
}

function restart() {
    questionIndex = 0;
    score = 0;
    quizSection.hidden = false;
    resultSection.hidden = true;
    resultMsgEl.classList.remove("result-fail", "result-good", "result-excellent");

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