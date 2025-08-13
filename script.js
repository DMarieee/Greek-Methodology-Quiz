const questions = [
    { question: "Who is the king of the Greek gods?", answers: ["Zeus", "Poseidon", "Hades", "Apollo"], correct: "Zeus" },
    { question: "Which goddess was born from the sea foam?", answers: ["Athena", "Aphrodite", "Hera", "Artemis"], correct: "Aphrodite" },
    { question: "Who is the god of the underworld?", answers: ["Zeus", "Ares", "Hades", "Hermes"], correct: "Hades" },
    { question: "Which hero killed the Minotaur?", answers: ["Perseus", "Theseus", "Achilles", "Hercules"], correct: "Theseus" },
    { question: "Who is the goddess of wisdom?", answers: ["Athena", "Artemis", "Demeter", "Hera"], correct: "Athena" },
    { question: "Which titan held up the sky?", answers: ["Prometheus", "Atlas", "Cronus", "Hyperion"], correct: "Atlas" },
    { question: "What is the name of the winged horse?", answers: ["Pegasus", "Chiron", "Bucephalus", "Hydra"], correct: "Pegasus" },
    { question: "Who gave fire to humanity?", answers: ["Hermes", "Apollo", "Prometheus", "Hephaestus"], correct: "Prometheus" },
    { question: "Which goddess is associated with the harvest?", answers: ["Hera", "Demeter", "Hestia", "Artemis"], correct: "Demeter" },
    { question: "Who is the messenger of the gods?", answers: ["Hermes", "Ares", "Dionysus", "Pan"], correct: "Hermes" }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progress = document.getElementById("progress");
const scoreElement = document.getElementById("score");
const bgMusic = document.getElementById("bg-music");

let currentQuestionIndex = 0;
let score = 0;

// Play music after first click
nextButton.addEventListener("click", () => {
    if (bgMusic.paused) bgMusic.play();
});

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer;
        button.addEventListener("click", () => selectAnswer(button, answer));
        answerButtons.appendChild(button);
    });

    progress.style.width = ((currentQuestionIndex + 1) / questions.length) * 100 + "%";
}

function resetState() {
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";
    scoreElement.innerHTML = "";
}

function selectAnswer(button, answer) {
    let correct = questions[currentQuestionIndex].correct;
    if (answer === correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
    }
    Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;
        if (btn.innerHTML === correct) btn.classList.add("correct");
    });
    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    if (nextButton.innerHTML === "Start Quiz") {
        startQuiz();
        return;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    scoreElement.innerHTML = score === questions.length ? "🏛 Perfect! A true Greek hero!" : "⚡ Well done!";
    nextButton.innerHTML = "Restart Quiz";
    nextButton.style.display = "block";
}
