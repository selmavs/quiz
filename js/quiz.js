const questionEl = document.querySelector("#question");
const trueBtn = document.querySelector("#true-btn");
const falseBtn = document.querySelector("#false-btn");
const resultEl = document.querySelector("#result");

const questions = [
    { text: "Här är frågan.", answer: false },
];

let questionIndex = 0;

function showQuestion() {
    const currentQuestion = questions[questionIndex];

    questionEl.textContent = currentQuestion.text;
}

function checkAnswer(choice) {
    const correctAnswer = questions[questionIndex].answer;

    if (choice === correctAnswer) {
        resultEl.textContent = "Rätt!";
    } else {
        resultEl.textContent = "Fel.";
    }
}

showQuestion();

trueBtn.addEventListener("click", () => {
    checkAnswer(true);
});

falseBtn.addEventListener("click", () => {
    checkAnswer(false);
});