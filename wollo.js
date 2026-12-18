

// Store the examination timer
let examTimer = null;

// Store the remaining examination time in seconds
let remainingTime = 30 * 60;

// Check the student's selected answer
function checkAnswer() {

    const selectedAnswer = document.querySelector(
        'input[name="question1"]:checked'
    );

    const result = document.getElementById("answer-result");

    if (!selectedAnswer) {
        result.textContent = "Please select an answer first.";
        result.style.color = "orange";
        return;
    }

    if (selectedAnswer.value === "c") {
        result.textContent = "Correct! Well done.";
        result.style.color = "green";
    } else {
        result.textContent = "Incorrect. Try again!";
        result.style.color = "red";
    }
}

// Store the examination questions
const examQuestions = [

    {
        question: "Which of the following is a natural number?",
        options: ["-3", "0", "5", "-7"],
        answer: "c",
        explanation: "5 is a natural number because it is a positive counting number."
    },

    {
        question: "What is 5 + 3?",
        options: ["6", "7", "8", "9"],
        answer: "c",
        explanation: "5 + 3 = 8."
    },

    {
        question: "What is the square of 4?",
        options: ["8", "12", "16", "20"],
        answer: "c",
        explanation: "The square of 4 is 4 multiplied by 4, which equals 16."
    }

];

// Remember the current question number
let currentQuestionIndex = 0;

// Store the student's answers
let studentAnswers = {};

// Display the current examination question
function displayQuestion() {

    const currentQuestion = examQuestions[currentQuestionIndex];

    document.getElementById("question-number").textContent =
        currentQuestionIndex + 1;

    document.getElementById("exam-question").textContent =
        currentQuestion.question;

    const optionsContainer =
        document.getElementById("exam-options");

    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach(function(option, index) {

        const letter = ["a", "b", "c", "d"][index];

        const label = document.createElement("label");

        label.innerHTML = `
            <input
                type="radio"
                name="exam-answer"
                value="${letter}"
                onchange="saveAnswer(this.value)"
            >
            ${letter.toUpperCase()}. ${option}
        `;

        optionsContainer.appendChild(label);

    });

    const savedAnswer = studentAnswers[currentQuestionIndex];

    if (savedAnswer) {

        const selectedOption = document.querySelector(
            'input[name="exam-answer"][value="' + savedAnswer + '"]'
        );

        if (selectedOption) {
            selectedOption.checked = true;
        }

    }

    document.getElementById("previous-btn").disabled =
        currentQuestionIndex === 0;

    document.getElementById("next-btn").disabled =
        currentQuestionIndex === examQuestions.length - 1;

    updateAnswerCounter();

}
function updateAnswerCounter() {

    const answeredCount = Object.keys(studentAnswers).length;

    document.getElementById("answered-count").textContent =
        answeredCount;

    document.getElementById("remaining-count").textContent =
        examQuestions.length - answeredCount;

}
// Save the student's selected answer
function saveAnswer(answer) {

    studentAnswers[currentQuestionIndex] = answer;

    updateAnswerCounter();

}
function nextQuestion() {

    if (currentQuestionIndex < examQuestions.length - 1) {

        currentQuestionIndex++;

        displayQuestion();

    }

}

// Move to the previous question
function previousQuestion() {

    if (currentQuestionIndex > 0) {

        currentQuestionIndex--;

        displayQuestion();

    }

}

// Start a mock examination
function startExam(courseName) {

    const examList = document.querySelector(".mock-exams");

    const examScreen = document.getElementById("exam-screen");

    if (examTimer !== null) {
        clearInterval(examTimer);
    }

    examList.hidden = true;

    examScreen.hidden = false;

    document.getElementById("exam-course").textContent =
        courseName + " Examination";

    currentQuestionIndex = 0;

    studentAnswers = {};

    remainingTime = 30 * 60;

    startTimer();

    displayQuestion();

}


// Display the remaining examination time
function displayTimer() {

    const minutes = Math.floor(remainingTime / 60);

    const seconds = remainingTime % 60;

    const formattedTime =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    document.getElementById("timer").textContent =
        formattedTime;

}

// Start the examination countdown
function startTimer() {

    clearInterval(examTimer);

    displayTimer();

    examTimer = setInterval(function() {

        remainingTime--;

        displayTimer();

        if (remainingTime <= 0) {

            clearInterval(examTimer);

            submitExam();

        }

    }, 1000);

}

// Submit the examination and calculate the score
function submitExam() {

    clearInterval(examTimer);

    const unansweredCount =
        examQuestions.length - Object.keys(studentAnswers).length;

    if (unansweredCount > 0) {

        const confirmSubmit = confirm(
            "You have " + unansweredCount +
            " unanswered questions. Do you still want to submit?"
        );

        if (!confirmSubmit) {
            startTimer();
            return;
        }

    }

    let score = 0;

    for (let i = 0; i < examQuestions.length; i++) {

        const correctAnswer = examQuestions[i].answer;

        const studentAnswer = studentAnswers[i];

        if (studentAnswer === correctAnswer) {
            score++;
        }

    }

    showResults(score);

}

// Display the examination results
function showResults(score) {

    const examScreen = document.getElementById("exam-screen");

    const totalQuestions = examQuestions.length;

    const percentage = Math.round(
        (score / totalQuestions) * 100
    );

    examScreen.innerHTML = `
        <div class="exam-results">
            <h2>Exam Completed!</h2>

            <p>Your examination has been submitted.</p>

            <h3>Your Score: ${score} out of ${totalQuestions}</h3>

                   <h3>Percentage: ${percentage}%</h3>

        <div id="answer-review"></div>
    `;

    showAnswerReview();

}
function showAnswerReview() {

    const reviewContainer = document.getElementById("answer-review");

    reviewContainer.innerHTML = "";

    for (let i = 0; i < examQuestions.length; i++) {

        const question = examQuestions[i];

        const studentAnswer = studentAnswers[i];

        const correctAnswer = question.answer;

        const isCorrect = studentAnswer === correctAnswer;

        const studentAnswerText = studentAnswer
            ? question.options[["a", "b", "c", "d"].indexOf(studentAnswer)]
            : "Not answered";

        const correctAnswerText =
            question.options[["a", "b", "c", "d"].indexOf(correctAnswer)];

        const reviewCard = document.createElement("div");

        reviewCard.className = isCorrect
            ? "review-card correct-review"
            : "review-card incorrect-review";

        reviewCard.innerHTML = `
            <h3>Question ${i + 1}: ${question.question}</h3>

            <p>Your answer: ${studentAnswerText}</p>

            <p>Correct answer: ${correctAnswerText}</p>

            <p>${isCorrect ? "Correct!" : "Incorrect"}</p>

            <p>Explanation: ${question.explanation}</p>
        `;

        reviewContainer.appendChild(reviewCard);

    }

}
function createQuestionButtons() {

    const container = document.getElementById("question-buttons");

    container.innerHTML = "";

    for (let i = 0; i < examQuestions.length; i++) {

        const button = document.createElement("button");

        button.textContent = i + 1;

        if (studentAnswers[i]) {
            button.classList.add("answered");
        }

        if (currentQuestionIndex === i) {
            button.classList.add("current");
        }

        button.onclick = function() {

            currentQuestionIndex = i;

            displayQuestion();

            createQuestionButtons();

        };

        container.appendChild(button);

    }

}