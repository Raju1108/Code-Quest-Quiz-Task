const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language"
        ],
        correct: 0,
        topic: "HTML"
    },
    {
        question: "Which tag is used to define the main heading in HTML?",
        options: [
            "<heading>",
            "<h1>",
            "<head>",
            "<title>"
        ],
        correct: 1,
        topic: "HTML"
    },
    {
        question: "What is the purpose of the <meta> tag?",
        options: [
            "Define metadata about HTML document",
            "Create a menu in HTML",
            "Define the main content",
            "Link external stylesheets"
        ],
        correct: 0,
        topic: "HTML"
    },
    {
        question: "Which attribute is used to provide alternative text for images?",
        options: [
            "alt",
            "src",
            "title",
            "description"
        ],
        correct: 0,
        topic: "HTML"
    },
    {
        question: "What is the correct way to link an external CSS file?",
        options: [
            "<link rel='stylesheet' href='style.css'>",
            "<css src='style.css'>",
            "<style src='style.css'>",
            "<script src='style.css'>"
        ],
        correct: 0,
        topic: "HTML"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Colorful Style System",
            "Creative Sheet Styling"
        ],
        correct: 0,
        topic: "CSS"
    },
    {
        question: "Which property is used to change the background color?",
        options: [
            "bg-color",
            "color",
            "background-color",
            "background"
        ],
        correct: 2,
        topic: "CSS"
    },
    {
        question: "What is the correct CSS syntax for making text bold?",
        options: [
            "font-style: bold;",
            "text-weight: bold;",
            "font-weight: bold;",
            "font: bold;"
        ],
        correct: 2,
        topic: "CSS"
    },
    {
        question: "Which CSS property controls the text size?",
        options: [
            "text-size",
            "font-size",
            "size",
            "text-length"
        ],
        correct: 1,
        topic: "CSS"
    },
    {
        question: "What is the default display property of a <div> element?",
        options: [
            "inline",
            "block",
            "inline-block",
            "flex"
        ],
        correct: 1,
        topic: "CSS"
    },
    {
        question: "What is JavaScript primarily used for?",
        options: [
            "Styling web pages",
            "Making web pages interactive",
            "Creating databases",
            "Managing servers"
        ],
        correct: 1,
        topic: "JavaScript"
    },
    {
        question: "How do you declare a variable in JavaScript?",
        options: [
            "variable x = 5;",
            "var x = 5;",
            "v x = 5;",
            "declare x = 5;"
        ],
        correct: 1,
        topic: "JavaScript"
    },
    {
        question: "Which method is used to select an HTML element by its ID?",
        options: [
            "document.getElement('id')",
            "document.getElementById('id')",
            "document.selectById('id')",
            "document.queryElement('id')"
        ],
        correct: 1,
        topic: "JavaScript"
    },
    {
        question: "What is the correct way to write a function in JavaScript?",
        options: [
            "function = myFunction() {}",
            "function myFunction() {}",
            "def myFunction() {}",
            "func myFunction() {}"
        ],
        correct: 1,
        topic: "JavaScript"
    },
    {
        question: "Which operator is used for strict equality comparison?",
        options: [
            "==",
            "=",
            "===",
            "!="
        ],
        correct: 2,
        topic: "JavaScript"
    }
];
let currentQuestionIndex = 0;
let userAnswers = [];
let quizStartTime = 0;
let timerInterval = null;
let userName = '';
const QUIZ_TIME_LIMIT = 240;
function login() {
    const username = document.getElementById('usernameInput').value.trim();
    const password = document.getElementById('passwordInput').value;
    if (!username || !password) {
        alert('Please enter both name and password');
        return;
    }
    if (username.length < 2) {
        alert('Name must be at least 2 characters');
        return;
    }
    if (password.length < 1) {
        alert('Password cannot be empty');
        return;
    }
    userName = username;
    showPage('welcomePage');
    document.getElementById('userName').textContent = userName;
}
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    document.getElementById(pageId).classList.remove('hidden');
}
function startQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    quizStartTime = Math.floor(Date.now() / 1000);
    showPage('quizPage');
    loadQuestion();
    startTimer();
}
function loadQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = quizQuestions.length;
    document.getElementById('questionText').textContent = question.question;
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
    document.getElementById('nextBtn').disabled = true;
}
function selectOption(index) {
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
    userAnswers[currentQuestionIndex] = index;
    document.getElementById('nextBtn').disabled = false;
}
function nextQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    const userAnswer = userAnswers[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    if (userAnswer !== undefined) {
        if (userAnswer === question.correct) {
            options[userAnswer].classList.add('correct');
        } else {
            options[userAnswer].classList.add('wrong');
            options[question.correct].classList.add('correct');
            const correctText = document.createElement('div');
            correctText.className = 'correct-answer-text';
            correctText.textContent = `✓ Correct answer: ${question.options[question.correct]}`;
            options[question.correct].appendChild(correctText);
        }
    }
    setTimeout(() => {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < quizQuestions.length) {
            loadQuestion();
        } else {
            endQuiz();
        }
    }, 1500);
}
function startTimer() {
    let timeRemaining = QUIZ_TIME_LIMIT;
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay(timeRemaining);
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}
function updateTimerDisplay(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const timeString = `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    
    const timerElement = document.getElementById('timer');
    timerElement.textContent = timeString;
    if (seconds <= 60) {
        timerElement.classList.add('warning');
    } else {
        timerElement.classList.remove('warning');
    }
}
function endQuiz() {
    clearInterval(timerInterval);
    let correctAnswers = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === quizQuestions[index].correct) {
            correctAnswers++;
        }
    });
    const accuracy = Math.round((correctAnswers / quizQuestions.length) * 100);
    const timeElapsed = Math.floor(Date.now() / 1000) - quizStartTime;
    const timeMinutes = Math.floor(timeElapsed / 60);
    const timeSecs = timeElapsed % 60;
    const timeTaken = `${timeMinutes}:${timeSecs < 10 ? '0' : ''}${timeSecs}`;
    document.getElementById('accuracyScore').textContent = accuracy + '%';
    document.getElementById('scoreDisplay').textContent = `${correctAnswers}/${quizQuestions.length}`;
    document.getElementById('timeTaken').textContent = timeTaken;
    showPage('resultsPage');
}
function restartQuiz() {
    document.getElementById('usernameInput').value = '';
    document.getElementById('passwordInput').value = '';
    currentQuestionIndex = 0;
    userAnswers = [];
    showPage('welcomePage');
}
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('usernameInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('passwordInput').focus();
        }
    });
    
    document.getElementById('passwordInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            login();
        }
    });
});