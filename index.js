
// ==============================
// 1. Question Bank
// ==============================

const questions = [

    {
        topic: "HTML",
        text: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Modern Language",
            "Hyper Transfer Main Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },

    {
        topic: "HTML",
        text: "Which element creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    },

    {
        topic: "HTML",
        text: "Which attribute provides alternative text for an image?",
        options: ["title", "src", "alt", "name"],
        correct: 2
    },

    {
        topic: "HTML",
        text: "Which element represents the main page content?",
        options: ["<footer>", "<aside>", "<nav>", "<main>"],
        correct: 3
    },

    {
        topic: "HTML",
        text: "Which input type hides entered characters?",
        options: ["text", "password", "hidden", "email"],
        correct: 1
    },

    {
        topic: "CSS",
        text: "Which property changes the text color?",
        options: ["font-color", "text-style", "color", "background"],
        correct: 2
    },

    {
        topic: "CSS",
        text: "Which declaration enables Flexbox?",
        options: [
            "display: flex",
            "position: flex",
            "layout: flex",
            "flex: display"
        ],
        correct: 0
    },

    {
        topic: "CSS",
        text: "What creates space inside an element's border?",
        options: ["margin", "gap", "outline", "padding"],
        correct: 3
    },

    {
        topic: "CSS",
        text: "Which selector targets an element with id='menu'?",
        options: [".menu", "#menu", "menu", "*menu"],
        correct: 1
    },

    {
        topic: "CSS",
        text: "Which rule applies styles based on screen width?",
        options: [
            "@keyframes",
            "@font-face",
            "@media",
            "@import"
        ],
        correct: 2
    },

    {
        topic: "JavaScript",
        text: "Which keyword declares a block-scoped variable that can be reassigned?",
        options: ["const", "let", "static", "class"],
        correct: 1
    },

    {
        topic: "JavaScript",
        text: "Which array method adds an item to the end?",
        options: ["pop()", "shift()", "slice()", "push()"],
        correct: 3
    },

    {
        topic: "JavaScript",
        text: "What does document.getElementById() return when no match exists?",
        options: ["null", "false", "0", "undefined"],
        correct: 0
    },

    {
        topic: "JavaScript",
        text: "Which method attaches a click event handler?",
        options: [
            "appendChild()",
            "setAttribute()",
            "addEventListener()",
            "createElement()"
        ],
        correct: 2
    },

    {
        topic: "JavaScript",
        text: "Which browser feature stores data across page reloads without a server?",
        options: [
            "console.log()",
            "localStorage",
            "setTimeout()",
            "Math.random()"
        ],
        correct: 1
    }

];

// ==============================
// 2. Variables
// ==============================

const $ = (id) => document.getElementById(id);

const duration = 10 * 60 * 1000;

let activeQuestions = [];
let answers = [];
let currentIndex = 0;
let studentName = "";
let deadline = 0;
let timerId = null;
let examRunning = false;

// ==============================
// 3. Switch Between Screens
// ==============================

function showScreen(screenId) {

    const screens = [
        "startScreen",
        "examScreen",
        "resultScreen"
    ];

    screens.forEach(id => {

        $(id).hidden = id !== screenId;

    });

}

// ==============================
// 4. Start Exam
// ==============================

function startExam() {

    studentName =
        $("studentName").value.trim() || "Student";

    const topic = $("examTopic").value;

    activeQuestions =
        topic === "all"
            ? [...questions]
            : questions.filter(q => q.topic === topic);

    answers = Array(activeQuestions.length).fill(null);

    currentIndex = 0;

    deadline = Date.now() + duration;

    examRunning = true;

    $("greeting").textContent =
        `Good luck, ${studentName}!`;

    $("examLabel").textContent =
        topic === "all"
            ? "WEB DEVELOPMENT EXAM"
            : topic.toUpperCase() + " EXAM";

    $("reviewPanel").hidden = true;

    $("reviewBtn").textContent = "Review answers";

    $("reviewBtn").setAttribute("aria-expanded", "false");

    showScreen("examScreen");

    clearInterval(timerId);

    renderQuestion();

    updateTimer();

    timerId = setInterval(updateTimer, 250);

}

// ==============================
// 5. Countdown Timer
// ==============================

function updateTimer() {

    const seconds = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
    );

    const minutesText = String(
        Math.floor(seconds / 60)
    ).padStart(2, "0");

    const secondsText = String(
        seconds % 60
    ).padStart(2, "0");

    $("timer").textContent =
        `${minutesText}:${secondsText}`;

    $("timer").classList.toggle(
        "urgent",
        seconds <= 60
    );

    if (seconds === 0 && examRunning) {

        finishExam(true);

    }

}

// ==============================
// 6. Display Questions
// ==============================

function renderQuestion() {

    const question = activeQuestions[currentIndex];

    const total = activeQuestions.length;

    const answered = answers.filter(
        answer => answer !== null
    ).length;

    $("questionCounter").textContent =
        `Question ${currentIndex + 1} of ${total}`;

    $("progressText").textContent =
        `${answered} answered`;

    $("progressBar").style.width =
        `${answered / total * 100}%`;

    $("topicLabel").textContent = question.topic;

    $("questionText").textContent = question.text;

    $("options").replaceChildren();

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "option";

        button.classList.toggle(
            "selected",
            answers[currentIndex] === index
        );

        button.setAttribute(
            "aria-pressed",
            String(answers[currentIndex] === index)
        );

        const letter = document.createElement("span");

        letter.className = "option-letter";

        letter.textContent =
            String.fromCharCode(65 + index);

        const label = document.createElement("span");

        label.textContent = option;

        button.append(letter, label);

        button.addEventListener("click", () => {

            if (!examRunning) return;

            answers[currentIndex] = index;

            renderQuestion();

            $("options").children[index].focus();

        });

        $("options").append(button);

    });

    $("prevBtn").disabled = currentIndex === 0;

    $("nextBtn").textContent =
        currentIndex === total - 1
            ? "Finish exam"
            : "Next →";

    $("answeredCount").textContent =
        `${answered} of ${total} questions answered`;

    renderNavigation();

}

// ==============================
// 7. Question Navigation
// ==============================

function renderNavigation() {

    $("questionNav").replaceChildren();

    activeQuestions.forEach((question, index) => {

        const button = document.createElement("button");

        button.className = "nav-btn";

        button.textContent = index + 1;

        button.classList.toggle(
            "done",
            answers[index] !== null
        );

        button.classList.toggle(
            "current",
            index === currentIndex
        );

        button.setAttribute(
            "aria-label",
            `Question ${index + 1}, ${
                answers[index] === null
                    ? "unanswered"
                    : "answered"
            }`
        );

        if (index === currentIndex) {

            button.setAttribute("aria-current", "step");

        }

        button.addEventListener("click", () => {

            navigateTo(index);

        });

        $("questionNav").append(button);

    });

}

function navigateTo(index) {

    if (
        !examRunning ||
        index < 0 ||
        index >= activeQuestions.length
    ) {
        return;
    }

    currentIndex = index;

    renderQuestion();

    $("questionText").focus();

}

// ==============================
// 8. Submit Exam
// ==============================

function requestSubmit() {

    if (!examRunning) return;

    const skipped = answers.filter(
        answer => answer === null
    ).length;

    const message = skipped
        ? `You have ${skipped} unanswered question(s). Submit anyway?`
        : "Submit your exam now?";

    if (window.confirm(message)) {

        finishExam(false);

    }

}

// ==============================
// 9. Calculate Results
// ==============================

function finishExam(timedOut) {

    if (!examRunning) return;

    examRunning = false;

    clearInterval(timerId);

    const total = activeQuestions.length;

    const correct = activeQuestions.filter(
        (question, index) =>
            answers[index] === question.correct
    ).length;

    const skipped = answers.filter(
        answer => answer === null
    ).length;

    const wrong = total - correct - skipped;

    const percent = Math.round(
        (correct / total) * 100
    );

    const passed = correct / total >= 0.6;

    $("scorePercent").textContent = percent + "%";

    $("scoreCircle").classList.toggle(
        "fail",
        !passed
    );

    $("resultTitle").textContent = passed
        ? `Well done, ${studentName}!`
        : `Keep practicing, ${studentName}!`;

    $("resultMessage").textContent =
        (timedOut ? "Time is up. " : "") +
        `You scored ${correct} out of ${total}. ` +
        (
            passed
                ? "You passed!"
                : "The passing score is 60%."
        );

    $("correctCount").textContent = correct;

    $("wrongCount").textContent = wrong;

    $("skippedCount").textContent = skipped;

    saveResult({
        name: studentName,
        percent,
        topic: $("examTopic").value
    });

    renderReview();

    showScreen("resultScreen");

    window.scrollTo(0, 0);

}

// ==============================
// 10. Review Answers
// ==============================

function renderReview() {

    $("reviewList").replaceChildren();

    activeQuestions.forEach((question, index) => {

        const answer = answers[index];

        const correct = answer === question.correct;

        const article = document.createElement("article");

        article.className =
            "card review-item " +
            (
                correct
                    ? "correct"
                    : answer === null
                        ? "skipped"
                        : "incorrect"
            );

        const heading = document.createElement("h3");

        heading.textContent =
            `${index + 1}. ${question.text}`;

        const status = document.createElement("p");

        status.className = "review-status";

        status.textContent = correct
            ? "Correct"
            : answer === null
                ? "Unanswered"
                : "Incorrect";

        const userAnswer = document.createElement("p");

        userAnswer.textContent =
            "Your answer: " +
            (
                answer === null
                    ? "No answer"
                    : question.options[answer]
            );

        const rightAnswer = document.createElement("p");

        rightAnswer.textContent =
            "Correct answer: " +
            question.options[question.correct];

        article.append(
            heading,
            status,
            userAnswer,
            rightAnswer
        );

        $("reviewList").append(article);

    });

}

// ==============================
// 11. Local Storage
// ==============================

function saveResult(result) {

    try {

        localStorage.setItem(
            "examStudioLastResult",
            JSON.stringify(result)
        );

    } catch (error) {

        // Continue if browser storage is unavailable.

    }

}

function showLastResult() {

    try {

        const result = JSON.parse(
            localStorage.getItem("examStudioLastResult")
        );

        $("lastResult").textContent = result
            ? `Last result: ${result.name} — ${result.percent}%`
            : "";

    } catch (error) {

        $("lastResult").textContent = "";

    }

}

// ==============================
// 12. Event Listeners
// ==============================

$("startBtn").addEventListener("click", startExam);

$("examTopic").addEventListener("change", () => {

    $("questionTotal").textContent =
        $("examTopic").value === "all"
            ? questions.length
            : questions.filter(
                q => q.topic === $("examTopic").value
            ).length;

});

$("prevBtn").addEventListener("click", () => {

    navigateTo(currentIndex - 1);

});

$("nextBtn").addEventListener("click", () => {

    if (currentIndex === activeQuestions.length - 1) {

        requestSubmit();

    } else {

        navigateTo(currentIndex + 1);

    }

});

$("submitBtn").addEventListener("click", requestSubmit);

$("restartBtn").addEventListener("click", () => {

    showScreen("startScreen");

    showLastResult();

    window.scrollTo(0, 0);

});

$("reviewBtn").addEventListener("click", () => {

    const panel = $("reviewPanel");

    panel.hidden = !panel.hidden;

    $("reviewBtn").textContent = panel.hidden
        ? "Review answers"
        : "Hide review";

    $("reviewBtn").setAttribute(
        "aria-expanded",
        String(!panel.hidden)
    );

    if (!panel.hidden) {

        panel.scrollIntoView({ behavior: "auto" });

    }

});

showLastResult();
