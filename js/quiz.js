const themeBtn = document.querySelector("#theme-btn");

const startSection = document.querySelector("#start-section");
const startCount = document.querySelector("#start-count");
const randomizeCb = document.querySelector("#randomize");
const startBtn = document.querySelector("#start-btn");

const progressBar = document.querySelector("#progress-bar");
const progressEl = document.querySelector("#progress");

const quizSection = document.querySelector("#quiz-section");
const resultSection = document.querySelector("#result-section");

const questionEl = document.querySelector("#question");
const optionsEl = document.querySelector("#options");
const resultEl = document.querySelector("#result");
const checkBtn = document.querySelector("#check-btn");
const nextBtn = document.querySelector("#next-btn");

const resultTitle = document.querySelector("#result-title");
const resultMsgEl = document.querySelector("#result-msg");
const resultList = document.querySelector("#result-list");
const difficultyEl = document.querySelector("#difficulty");
const restartBtn = document.querySelector("#restart-btn");

const questions = [
    { 
        text: "Vättern är Sveriges största sjö", 
        options: ["Sant", "Falskt"],
        answer: [1],
        difficulty: "Lätt"
    },
    {
        text: "Sveriges huvudstad ligger vid Mälaren",
        options: ["Sant", "Falskt"],
        answer: [0],
        difficulty: "Lätt"
    },
    {
        text: "Göteborg är Sveriges tredje största stad",
        options: ["Sant", "Falskt"],
        answer: [1],
        difficulty: "Medel"
    },
    {
        text: "Stockholm grundades enligt traditionen av Birger Jarl",
        options: ["Sant", "Falskt"],
        answer: [0],
        difficulty: "Svår"
    },
    {
        text: "Vilken är Sveriges näst största ö?",
        options: ["Gotland", "Hisingen", "Öland", "Orust"],
        answer: [2],
        difficulty: "Lätt"
    },
    {
        text: "Vilken ö ligger både Kungliga slottet och Gamla stan på?",
        options: ["Södermalm", "Stadsholmen", "Riddarholmen", "Helgeandsholmen"],
        answer: [1],
        difficulty: "Medel"
    },
    {
        text: "Vilket år bytte Sverige från vänstertrafik till högertrafik?",
        options: ["1957", "1963", "1967", "1972"],
        answer: [2],
        difficulty: "Svår"
    },
    {
        text: "Vilket av följande landskap gränsar INTE till Uppland?",
        options: ["Gästrikland", "Västmanland", "Södermanland", "Dalarna"],
        answer: [3],
        difficulty: "Svår"
    },
    {
        text: "Vilka av dessa är nationalparker i Sverige?",
        options: ["Sarek", "Abisko", "Liseberg", "Skansen"],
        answer: [0, 1],
        difficulty: "Lätt"
    },
    {
        text: "Vilka två älvar ingår i Sveriges längsta älvsystem?",
        options: ["Klarälven", "Dalälven", "Göta älv", "Luleälven"],
        answer: [0, 2],
        difficulty: "Medel"
    },
    {
        text: "Vilka av dessa saker är svenska uppfinningar eller innovationer?",
        options: ["Skiftnyckeln", "Tetra Pak-förpackningen", "Paraplyet", "Trepunktsbältet"],
        answer: [0, 1, 3],
        difficulty: "Svår"
    },
    {
        text: "Vilka av följande företag grundades i Sverige?",
        options: ["Ericsson", "Acne Studios", "Nokia", "Polestar"],
        answer: [0, 1, 3],
        difficulty: "Svår"
    }
];

let quizQuestions = [];
let questionIndex = 0;
let answered = false;
let score = 0;
let results = [];

startCount.textContent = questions.length;

function getQuizQuestions(list) {
    const copy = [...list];

    if (randomizeCb.checked) {
        copy.sort(() => Math.random() - 0.5);
    }

    return copy;
}

function startQuiz() {
    startSection.hidden = true;
    quizSection.hidden = false;
    quizQuestions = getQuizQuestions(questions);
    showQuestion();
}

function updateProgress() {
    progressBar.max = quizQuestions.length;
    progressBar.value = questionIndex + 1;
}

function renderOptions(question) {
    optionsEl.innerHTML = "";
    
    let optionType = "";

    if (question.answer.length > 1) {
        optionType = "checkbox";
    } else {
        optionType = "radio";
    }

    question.options.forEach((text, index) => {
        const label = document.createElement("label");
        const input = document.createElement("input");

        input.type = optionType;
        input.name = "option";
        input.value = index;

        label.append(input, text);
        optionsEl.append(label);
    });
}

function showQuestion() {
    const currentQuestion = quizQuestions[questionIndex];

    if (currentQuestion.difficulty === "Lätt") {
        difficultyEl.textContent = "★☆☆ Lätt";
    } else if (currentQuestion.difficulty === "Medel") {
        difficultyEl.textContent = "★★☆ Medel";
    } else {
        difficultyEl.textContent = "★★★ Svår";
    }

    progressEl.textContent = `Fråga ${questionIndex + 1} av ${quizQuestions.length}`;
    questionEl.textContent = currentQuestion.text;
    resultEl.textContent = "Nu kör vi!";
    nextBtn.textContent = "Nästa fråga";
    answered = false;
    checkBtn.disabled = false;

    renderOptions(currentQuestion);
    
    if (questionIndex === quizQuestions.length - 1) {
        nextBtn.textContent = "Se resultat";
    }

    updateProgress();
}

function submitAnswer() {
    const currentQuestion = quizQuestions[questionIndex];
    
    const checkedIndexes = Array.from(
        document.querySelectorAll('input[name="option"]:checked')
    ).map((input) => Number(input.value));

    if (currentQuestion.answer.length === 1 && checkedIndexes.length < 1) {
        resultEl.textContent = "Du måste välja ett svarsalternativ.";
        return;
    }

    if (currentQuestion.answer.length > 1 && checkedIndexes.length < 2) {
        resultEl.textContent = "Du måste välja minst två svarsalternativ.";
        return;
    }

    resultEl.textContent = "";
    checkAnswer(checkedIndexes);
}

function checkAnswer(chosenIndexes) {
    const currentQuestion = quizQuestions[questionIndex];
    const answer = currentQuestion.answer;

    const isRight =
        chosenIndexes.length === answer.length &&
        chosenIndexes.every((index) => answer.includes(index));

    if (isRight) {
        resultEl.textContent = "Rätt!";
        score++;
    } else {
        resultEl.textContent = "Fel!";
    }

    answered = true;
    checkBtn.disabled = true;

    optionsEl.querySelectorAll("input").forEach((input) => {
        input.disabled = true;
    });

    results.push({
        question: currentQuestion,
        isRight: isRight,
        chosenIndexes: chosenIndexes
    });
}

function nextQuestion() {
    if (!answered) {
        resultEl.textContent = "Nu var du snabb. Först behöver vi ett svar!";
        return;
    }
    
    questionIndex++;

    if (questionIndex === quizQuestions.length) {
        showFinalScore();
    } else {
        showQuestion();
    }
}

function showFinalScore() {
    quizSection.hidden = true;
    resultSection.hidden = false;

    resultTitle.textContent = `${score} av ${quizQuestions.length} rätt`;

    const maxScore = quizQuestions.length;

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

    renderResults();
}

function renderResults() {
    resultList.innerHTML = "";

    results.forEach((result, index) => {
        const li = document.createElement("li");
        const question = result.question;

        const chosenAnswer = result.chosenIndexes.map((i) => question.options[i]).join(", ");
        const rightAnswer = question.answer.map((i) => question.options[i]).join(", ");

        const questionTitle = document.createElement("h3");
        questionTitle.textContent = `Fråga ${index + 1}: ${question.text}`;

        const chosenAnswerText = document.createElement("p");
        chosenAnswerText.textContent = `Ditt svar: ${chosenAnswer}`;

        const rightAnswerText = document.createElement("p");
        rightAnswerText.textContent = `Rätt svar: ${rightAnswer}`;

        const badge = document.createElement("span");

        if (result.isRight) {
            badge.textContent = "Rätt";
            badge.classList.add("badge", "badge-right");
        } else {
            badge.textContent = "Fel";
            badge.classList.add("badge", "badge-wrong");
        }

        const resultInfo = document.createElement("div");
        resultInfo.classList.add("result-info");
        resultInfo.append(questionTitle, badge);

        li.append(resultInfo, chosenAnswerText, rightAnswerText);
        resultList.append(li);
    });
}

function restart() {
    quizQuestions = getQuizQuestions(questions);
    questionIndex = 0;
    score = 0;
    results = [];

    quizSection.hidden = false;
    resultSection.hidden = true;
    resultMsgEl.classList.remove("result-fail", "result-good", "result-excellent");

    showQuestion();
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});

startBtn.addEventListener("click", startQuiz);
checkBtn.addEventListener("click", submitAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restart);