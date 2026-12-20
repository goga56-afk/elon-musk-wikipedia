
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

// DARK MODE
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark ? "☀" : "☾";

    localStorage.setItem("wikiTheme", isDark ? "dark" : "light");
});

if (localStorage.getItem("wikiTheme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀";
}

// MOBILE MENU
menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("open");
    menuBtn.textContent = navbar.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("open");
        menuBtn.textContent = "☰";
    });
});

// SEARCH
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

const searchItems = [
    { name: "ბიოგრაფია", id: "biography" },
    { name: "კარიერა", id: "career" },
    { name: "Tesla", id: "companies" },
    { name: "SpaceX", id: "companies" },
    { name: "Neuralink", id: "companies" },
    { name: "X", id: "companies" },
    { name: "გალერეა", id: "gallery" },
    { name: "საინტერესო ფაქტები", id: "facts" }
];

searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    if (!value) return;

    const results = searchItems.filter(item =>
        item.name.toLowerCase().includes(value)
    );

    if (results.length === 0) {
        searchResults.textContent = "შედეგი ვერ მოიძებნა";
        return;
    }

    results.forEach(item => {
        const link = document.createElement("a");
        link.href = "#" + item.id;
        link.textContent = "↗ " + item.name;

        link.addEventListener("click", () => {
            searchInput.value = "";
            searchResults.innerHTML = "";
        });

        searchResults.appendChild(link);
    });
});

// FAVORITES
const favoriteBtn = document.getElementById("favoriteBtn");
const favoriteCount = document.getElementById("favoriteCount");

let favorites = JSON.parse(localStorage.getItem("wikiFavorites")) || [];

function updateFavorites() {
    favoriteCount.textContent = favorites.length + " შენახული სტატია";

    const saved = favorites.includes("Elon Musk");

    favoriteBtn.textContent = saved
        ? "★ რჩეულებიდან წაშლა"
        : "☆ ამ გვერდის შენახვა";
}

favoriteBtn.addEventListener("click", () => {
    if (favorites.includes("Elon Musk")) {
        favorites = favorites.filter(item => item !== "Elon Musk");
    } else {
        favorites.push("Elon Musk");
    }

    localStorage.setItem("wikiFavorites", JSON.stringify(favorites));
    updateFavorites();
});

updateFavorites();

// QUIZ
const questions = [
    {
        question: "რომელ წელს დაარსდა SpaceX?",
        answers: ["1999", "2002", "2008", "2010"],
        correct: 1
    },
    {
        question: "სად დაიბადა ილონ მასკი?",
        answers: ["კანადა", "აშშ", "სამხრეთ აფრიკა", "გერმანია"],
        correct: 2
    },
    {
        question: "რომელ კომპანიასთან არის დაკავშირებული ელექტრომობილები?",
        answers: ["Tesla", "SpaceX", "Neuralink", "X"],
        correct: 0
    },
    {
        question: "რომელ წელს შეიძინა Twitter?",
        answers: ["2018", "2020", "2022", "2024"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const resultElement = document.getElementById("quizResult");
const nextBtn = document.getElementById("nextQuestion");

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    answersElement.innerHTML = "";
    resultElement.textContent = "";

    nextBtn.textContent = currentQuestion === questions.length - 1
        ? "შედეგის ნახვა"
        : "შემდეგი კითხვა →";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            if (answered) return;

            answered = true;

            const buttons = answersElement.querySelectorAll("button");

            buttons[q.correct].classList.add("correct");

            if (index === q.correct) {
                score++;
                resultElement.textContent = "სწორია! +1 ქულა";
            } else {
                button.classList.add("wrong");
                resultElement.textContent = "არასწორია. სწორი პასუხი მონიშნულია.";
            }
        });

        answersElement.appendChild(button);
    });
}

nextBtn.addEventListener("click", () => {
    if (!answered) {
        resultElement.textContent = "ჯერ აირჩიე პასუხი!";
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        questionElement.textContent = "ტესტი დასრულებულია!";
        answersElement.innerHTML = "";
        resultElement.textContent =
            "შენი შედეგია: " + score + " / " + questions.length;

        nextBtn.textContent = "თავიდან დაწყება";

        nextBtn.onclick = () => {
            currentQuestion = 0;
            score = 0;
            nextBtn.onclick = null;
            showQuestion();
        };
    }
});

showQuestion();

// BACK TO TOP
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
