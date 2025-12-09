// ---- QUIZ DATA ---- //
const quizData = {
    science: [
        { q: "What planet is known as the Red Planet?", a: ["Earth", "Mars", "Jupiter", "Venus"], correct: 1 },
        { q: "Water freezes at?", a: ["0°C", "50°C", "10°C", "100°C"], correct: 0 },
        { q: "Human body has ___ bones?", a: ["206", "126", "356", "200"], correct: 0 },
        { q: "Sun is a ___?", a: ["Planet", "Star", "Gas", "Comet"], correct: 1 }
    ],
    history: [
        { q: "Who discovered America?", a: ["Columbus", "Newton", "Einstein", "Vasco"], correct: 0 },
        { q: "Great Wall is in ___?", a: ["India", "China", "Japan", "Russia"], correct: 1 },
        { q: "First World War began in?", a: ["1914", "1945", "1932", "1920"], correct: 0 },
        { q: "Who built Taj Mahal?", a: ["Akbar", "Shah Jahan", "Babur", "Jahangir"], correct: 1 }
    ],
    math: [
        { q: "10 × 10 =", a: ["20", "100", "10", "50"], correct: 1 },
        { q: "Square root of 81?", a: ["9", "8", "7", "6"], correct: 0 },
        { q: "5 + 7 =", a: ["10", "12", "14", "15"], correct: 1 },
        { q: "12 ÷ 3 =", a: ["5", "6", "4", "3"], correct: 2 }
    ],
    technology: [
        { q: "CPU stands for?", a: ["Central Process Unit", "Central Processing Unit", "Control Processing Unit", "Core Unit"], correct: 1 },
        { q: "HTML used for?", a: ["Styling", "Structure", "Database", "None"], correct: 1 },
        { q: "AI means?", a: ["Auto Intelligence", "Artificial Intelligence", "Automatic Input", "None"], correct: 1 },
        { q: "First computer?", a: ["ENIAC", "Mac", "IBM", "Windows"], correct: 0 }
    ],
    sports: [
        { q: "How many players in cricket team?", a: ["10", "11", "15", "9"], correct: 1 },
        { q: "Olympics held every ___ years?", a: ["2", "3", "4", "5"], correct: 2 },
        { q: "Football uses a ___ ball?", a: ["Round", "Oval", "Square", "Diamond"], correct: 0 },
        { q: "Chess is a ___ game?", a: ["Indoor", "Outdoor", "Water", "Race"], correct: 0 }
    ]
};

// ---- READ CATEGORY FROM URL ---- //
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("cat");
const questions = quizData[category];

document.getElementById("categoryTitle").innerText = category.toUpperCase() + " QUIZ";

let currentQ = 0;
let score = 0;
let timer = 30;
let interval;

// ---- TIMER ---- //
function startTimer() {
    interval = setInterval(() => {
        timer--;
        document.getElementById("timer").innerText = timer;
        if (timer <= 0) {
            clearInterval(interval);
            nextQuestion();
        }
    }, 1000);
}

// ---- LOAD QUESTION ---- //
function loadQuestion() {
    timer = 30;
    startTimer();

    const q = questions[currentQ];
    const box = document.getElementById("questionBox");

    box.innerHTML = `
        <h3>${q.q}</h3>
        ${q.a.map((opt, i) =>
            `<button class='option' onclick='selectOption(${i})'>${opt}</button>`
        ).join("")}
    `;
}

let selected = null;

function selectOption(index) {
    selected = index;
    document.querySelectorAll(".option").forEach(btn => btn.classList.remove("selected"));
    document.querySelectorAll(".option")[index].classList.add("selected");

    document.getElementById("nextBtn").disabled = false;
}

// ---- NEXT QUESTION ---- //
document.getElementById("nextBtn").addEventListener("click", nextQuestion);

function nextQuestion() {
    clearInterval(interval);

    if (selected === questions[currentQ].correct) score++;

    currentQ++;
    document.getElementById("score").innerText = score;

    if (currentQ >= questions.length) {
        localStorage.setItem("quizScore", score);
        window.location.href = "result.html";
        return;
    }

    selected = null;
    document.getElementById("nextBtn").disabled = true;
    loadQuestion();
}

loadQuestion();
