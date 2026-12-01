// Spider-Man Villains Quiz for the home page.

const quizQuestions = [
    {
        question: "What is Spider-Man's real name?",
        options: ["Peter Parker", "Norman Osborn", "Otto Octavius"],
        answer: "Peter Parker"
    },
    {
        question: "What is the Green Goblin's real identity?",
        options: ["Eddie Brock", "Norman Osborn", "Otto Octavius"],
        answer: "Norman Osborn"
    },
    {
        question: "What is Doctor Octopus's real name?",
        options: ["Peter Parker", "Norman Osborn", "Otto Octavius"],
        answer: "Otto Octavius"
    },
    {
        question: "Which equipment helps the Green Goblin fly?",
        options: ["Goblin Glider", "Mechanical Arms", "Web Shooters"],
        answer: "Goblin Glider"
    },
    {
        question: "How many mechanical arms does Doctor Octopus use?",
        options: ["Two", "Four", "Six"],
        answer: "Four"
    }
];

const questionNumber = document.querySelector("#question-number");
const questionText = document.querySelector("#question-text");
const answerSelect = document.querySelector("#answer");
const checkButton = document.querySelector("#check-answer");
const nextButton = document.querySelector("#next-question");
const restartButton = document.querySelector("#restart-quiz");
const feedback = document.querySelector("#quiz-feedback");
const scoreText = document.querySelector("#quiz-score");

let currentQuestionIndex = 0;
let score = 0;
let answerChecked = false;

// Displays the current question and fills the answer menu using a loop.
function showQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
    questionText.textContent = currentQuestion.question;
    answerSelect.textContent = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "-- Select an answer --";
    answerSelect.appendChild(placeholder);

    for (const choice of currentQuestion.options) {
        const option = document.createElement("option");
        option.value = choice;
        option.textContent = choice;
        answerSelect.appendChild(option);
    }

    answerSelect.disabled = false;
    checkButton.disabled = false;
    nextButton.hidden = true;
    feedback.textContent = "";
    answerChecked = false;
    scoreText.textContent = `Score: ${score} / ${quizQuestions.length}`;
}

// Checks the selected answer, updates the score, and displays feedback.
function checkAnswer() {
    if (answerChecked === true) {
        return;
    }

    const selectedAnswer = answerSelect.value;
    if (selectedAnswer === "") {
        feedback.textContent = "Please choose an answer first.";
        return;
    }

    const correctAnswer = quizQuestions[currentQuestionIndex].answer;

    if (selectedAnswer === correctAnswer) {
        score = score + 1;
        feedback.textContent = "Correct! Great job.";
    } else {
        feedback.textContent = `Not quite. The correct answer is ${correctAnswer}.`;
    }

    scoreText.textContent = `Score: ${score} / ${quizQuestions.length}`;
    answerChecked = true;
    answerSelect.disabled = true;
    checkButton.disabled = true;

    if (currentQuestionIndex === quizQuestions.length - 1) {
        feedback.textContent += ` Quiz complete! Your final score is ${score} out of ${quizQuestions.length}.`;
        restartButton.hidden = false;
    } else {
        nextButton.hidden = false;
    }
}

// Moves to the next question after the current answer is checked.
function goToNextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex = currentQuestionIndex + 1;
        showQuestion();
    }
}

// Resets the quiz so the user can play again.
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
    restartButton.hidden = true;
}

checkButton.addEventListener("click", checkAnswer);
nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", restartQuiz);

showQuestion();
