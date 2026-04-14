// const questions = [
//     {
//         question: "2+2",
//         options: [1, 2, 3, 4],
//         correct: 4,
//     },

//     {
//         question: "2*2*2-8",
//         options: [8, 0, -2, 1],
//         correct: 0,
//     },

//     {
//         question: "3+3+3",
//         options: [0, 333, 6, 9],
//         correct: 9,
//     },

//     {
//         question: "4*4/4",
//         options: [4, 0, 8, 16],
//         correct: 4,
//     },
// ];

const questions = [
  {
    question: "2+2",
    options: [1, 2, 3, 4],
    correct: 4,
    hasImage: false,
    AreOptionsImage: false,
  },

  {
    question: "2*2*2-8",
    options: [8, 0, -2, 1],
    correct: 0,
    hasImage: false,
    AreOptionsImage: false,
  },

  {
    question: "3+3+3",
    options: [0, 333, 6, 9],
    correct: 9,
    hasImage: false,
    AreOptionsImage: false,
  },

  {
    question: "4*4/4",
    options: [4, 0, 8, 16],
    correct: 4,
    hasImage: false,
    AreOptionsImage: false,
  },

  {
    question: '<img class="photo" src="assets/ram-mandir.png" /> <br> Which monument is this?',
    options: ["Taj Mahal", "Red Fort", "Qutub Minar", "Ram Mandir"],
    correct: "Ram Mandir",
    hasImage: true,
    AreOptionsImage: false,
  },

  {
    question: "Which of the following is in Punjab?",
    options: [
      '<img class="photo" src="assets/char_minar.png" />',
      '<img class="photo" src="assets/golden_temple.png" />',
      '<img class="photo" src="assets/hawa_mahal.png" />',
      '<img class="photo" src="assets/red_fort.png" />',
    ],
    correct: '<img class="photo" src="assets/golden_temple.png" />',
    hasImage: true,
    AreOptionsImage: true,
  },
];

let timer = 5;
let questionNumber = 0;
let score = 0;
let interval;
const timerElement = document.getElementById('timer');
const questionElement = document.getElementById('questions');
const optionsElement = document.querySelectorAll('.options button');
const quizDiv = document.getElementById('quiz_div');
const scoreDiv = document.getElementById('score_div');
const nextBtn = document.getElementById('nextBtn');

startTimer();

function startTimer() {
    const randomQuestion = Math.floor(Math.random() * questions.length);
    questionNumber = randomQuestion;
    printQuestionAndOptions();
    interval = setInterval(() => {
        if (timer === 1) {
            if (questionNumber === questions.length - 1) {
                printScore();
            } else {
                timer = 5;
                questionNumber++;
                printQuestionAndOptions();
                deEvaluateOptions();
            }
        } else timerElement.innerText = --timer;
    }, 1000);
}

function printQuestionAndOptions() {
    timerElement.innerText = timer;
    questionElement.innerHTML = questions[questionNumber].question;
    for (let i = 0; i < optionsElement.length; i++) {
        optionsElement[i].innerHTML = questions[questionNumber].options[i];
        optionsElement[i].dataset.value = questions[questionNumber].options[i];
    }
}

function printScore() {
    clearInterval(interval);
    quizDiv.classList.add('hidden');
    scoreDiv.classList.remove('hidden');
    scoreDiv.innerHTML = `<h4>Your Score: ${score} / ${questions.length}</h1>`;
}

optionsElement.forEach((options) => {
    options.addEventListener("click", elevateOptions);
})

nextBtn.addEventListener("click", () => {
    if (questionNumber < questions.length - 1) {
        timer = 5;
        questionNumber++;
        printQuestionAndOptions();
        deEvaluateOptions();
    }
    else {
        nextBtn.classList.add('hidden');
        printScore();
    }
})

function elevateOptions(e) {
    const optionsValue = e.target.innerText;
    if (questions[questionNumber].correct == optionsValue) {
        e.target.style.background = "green";
        score++;
    } else {
        e.target.style.background = "red";
        for (let i = 0; i < optionsElement.length; i++) {
            if (Number(optionsElement[i].innerText) === questions[questionNumber].correct) {
                optionsElement[i].style.backgroundColor = "green";
            }
        }
    }
    nextBtn.classList.remove('hidden');

    optionsElement.forEach((options) => {
        options.disabled = true;
    });
}

function deEvaluateOptions() {
    optionsElement.forEach((options) => {
        options.style.backgroundColor = "black"
        options.disabled = false;
    })
}