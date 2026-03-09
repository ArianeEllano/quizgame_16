const questionBank = [
    { question: "What should you do before crossing the street?",
      choices: ["Run quickly", "Look both ways", "Close your eyes"],
      answer: 1 },

    { question: "How many hours of sleep is recommended for teenagers?",
      choices: ["3-4 hours", "7-9 hours", "12-15 hours"],
      answer: 1 },

    { question: "What is the best way to stay hydrated?",
      choices: ["Drink water regularly", "Drink soda only", "Avoid liquids"],
      answer: 0 },

    { question: "Why is washing hands important?",
      choices: ["To remove germs", "To waste time", "To make hands cold"],
      answer: 0 },

    { question: "Which is a healthy snack?",
      choices: ["Fruits", "Candy", "Chips only"],
      answer: 0 },

    { question: "What should you do if you feel sick?",
      choices: ["Tell a trusted adult", "Ignore it", "Hide it"],
      answer: 0 },

    { question: "Why is exercise important?",
      choices: ["To stay healthy", "To get tired", "No reason"],
      answer: 0 },

    { question: "What should you do before using someone else's belongings?",
      choices: ["Ask permission", "Take it secretly", "Break it"],
      answer: 0 },

    { question: "Why is saving money important?",
      choices: ["For future needs", "To throw away", "No reason"],
      answer: 0 },

    { question: "What should you do during heavy rain?",
      choices: ["Bring umbrella or raincoat", "Stay outside", "Ignore weather"],
      answer: 0 }
];

let shuffledQuestions = questionBank.sort(() => Math.random() - 0.5);

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const nextBtn = document.getElementById("nextBtn");
const resultSummary = document.getElementById("result-summary");

function loadQuestion() {
    resetState();

    let currentQuestion = shuffledQuestions[currentIndex];
    questionEl.textContent = currentQuestion.question;

    currentQuestion.choices.forEach((choice, index) => {
        const button = document.createElement("button");
        button.textContent = choice;
        button.onclick = () => selectAnswer(button, index);
        optionsEl.appendChild(button);
    });

    updateProgress();
}

function resetState() {
    nextBtn.style.display = "none";
    optionsEl.innerHTML = "";
}

function selectAnswer(button, selectedIndex) {
    const correctIndex = shuffledQuestions[currentIndex].answer;
    const buttons = optionsEl.querySelectorAll("button");

    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        button.classList.add("correct");
        score++;
        scoreEl.textContent = score;
    } else {
        button.classList.add("wrong");
        buttons[correctIndex].classList.add("correct");
    }

    nextBtn.style.display = "block";
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < shuffledQuestions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function updateProgress() {
    let progress = (currentIndex / shuffledQuestions.length) * 100;
    progressBar.style.width = progress + "%";
}

function showResult() {
    progressBar.style.width = "100%";
    questionEl.textContent = "Quiz Completed!";
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";

    let percentage = Math.round((score / shuffledQuestions.length) * 100);

    resultSummary.innerHTML = `
        <h3>Final Result Summary</h3>
        <p>Total Questions: ${shuffledQuestions.length}</p>
        <p>Correct Answers: ${score}</p>
        <p>Score Percentage: ${percentage}%</p>
        <button onclick="retryQuiz()">Retry Quiz</button>
    `;
}

function retryQuiz() {
    shuffledQuestions = questionBank.sort(() => Math.random() - 0.5);
    currentIndex = 0;
    score = 0;
    scoreEl.textContent = score;
    resultSummary.innerHTML = "";
    loadQuestion();
}

nextBtn.addEventListener("click", nextQuestion);

loadQuestion();;