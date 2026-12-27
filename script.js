function startGame() {
    playClickSound();

    document.querySelector(".menu").style.display = "none";
    document.getElementById("game-screen").style.display = "block";

    playerPosition = (gameWorld.clientWidth - player.offsetWidth) / 2;
    player.style.left = playerPosition + "px";
    history.replaceState({ screen: "menu" }, "", "#menu");
    history.pushState({ screen: "game" }, "", "#game");
}
    function startLesson() {
        playClickSound();

        clearInterval(timerInterval);
        timerInterval = null;

        currentTopicIndex = 1;
        currentQuestionIndex = -1;
        questionAnswered = false;

        lives = 3;
        score = 0;
        timeLeft = 30;

        document.getElementById("score").textContent = score;
        document.getElementById("timer").textContent = timeLeft;
        document.getElementById("quizInput").value = "";
        document.getElementById("quizInput").disabled = false;
        document.getElementById("check-button").disabled = false;
        document.getElementById("quizResult").textContent = "";

        updateHearts();

        document.getElementById("game-over").style.display = "none";
        document.getElementById("topic-screen").style.display = "none";
        document.getElementById("question-screen").style.display = "block";

        document.getElementById("quizInput").style.display = "block";
        document.getElementById("question-text").style.display = "block";
        document.getElementById("check-button").style.display = "block";
        document.querySelector(".health-display").style.display = "flex";

        document.getElementById("question-text").textContent =
        "If f(x) = 2x + 3, what is f(6)?";

        document.getElementById("quizInput").value = "";

        document.getElementById("quiz-screen").style.display = "none";
        document.getElementById("game-screen").style.display = "none";

        history.pushState({ screen: "lesson" }, "", "#lesson");
        document.getElementById("lesson-screen").style.display = "block";
}
function calculateFunction() {
    let input = document.getElementById("numberInput").value;
    if (input === "") {
        document.getElementById("result").textContent = "Please enter a number first!";
        return;
    }
    let x = Number(input);
    let output = 2 * x + 3;
    document.getElementById("explanation").textContent = "Step 1: Your input is " + x +
        ". Step 2: Multiply by 2 = " + (2 * x) + ". Step 3: Add 3 = " + output +
        ". Final Output: " + output;
    document.getElementById("machine-output").textContent = output;
    document.getElementById("result").textContent = "Input: " + x + " | Output: " + output;
}

function checkAnswer() {
    if (questionAnswered) {
        return;
    }
    let answer = document.getElementById("quizInput").value;
    let correctAnswer = currentQuestionIndex === -1
    ? "15"
    : topics[currentTopicIndex].questions[currentQuestionIndex].answer;
  if (answer === "") {
        document.getElementById("quizResult").textContent = "Please enter an answer!";
        return;
    }

    if (
        answer.trim().toLowerCase() === correctAnswer.toLowerCase()
        && !questionAnswered

    ) {
        questionAnswered = true;
        playSound(880, 0.2, "sine");
        clearInterval(timerInterval);
        timerInterval = null;
        score += 100;
        document.getElementById("score").textContent = score
        currentQuestionIndex++;

        if (currentQuestionIndex >= topics[currentTopicIndex].questions.length) {
            currentQuestionIndex = 0;
            currentTopicIndex++;
        }
        document.getElementById("quizResult").textContent = "Correct! Excellent work!";
        setTimeout(function() {
            if (currentTopicIndex >= topics.length) {
                document.getElementById("quizResult").textContent = "CONGRULATIONS!";

                document.getElementById("question-screen").style.display = "block";
                document.getElementById("topic-screen").style.display = "none";
                document.getElementById("quizInput").style.display = "none";
                document.getElementById("check-button").style.display = "none";
                document.querySelector(".health-display").style.display = "none";

                setTimeout(function() {
                    clearInterval(timerInterval);
                    timerInterval = null;

                    currentTopicIndex = 1;
                    currentQuestionIndex = -1;
                    questionAnswered = false;

                    lives =3;
                    timeLeft =30;

                    document.getElementById("quiz-screen").style.display = "none";
                    document.getElementById("lesson-screen").style.display = "none";
                    document.getElementById("game-screen").style.display = "block";

                    document.getElementById("quizInput").disabled = false;
                    document.getElementById("check-button").disabled = false;
                }, 3000);

                return;
            }
            document.getElementById("quizResult").textContent = "";
            if (currentQuestionIndex === 0) {
                document.getElementById("question-screen").style.display = "none";

                document.getElementById("topic-title").textContent =
                topics[currentTopicIndex].title;

                document.getElementById("topic-description").textContent =
                topicDescriptions[currentTopicIndex];

                playSound(660, 0.2, "sine");
                playSound(880, 0.3, "sine");
                document.getElementById("topic-screen").style.display = "block";

                document.getElementById("quizInput").style.display = "none";
                document.getElementById("question-text").style.display = "none";
                document.getElementById("check-button").style.display = "none";
                document.querySelector(".health-display").style.display = "none";

                return;
            }
            document.getElementById("topic-screen").style.display = "none";
            document.getElementById("question-screen").style.display = "block";

            document.getElementById("quizInput").style.display = "block";
            document.getElementById("question-text").style.display = "block";
            document.getElementById("check-button").style.display = "block";
            document.querySelector(".health-display").style.display = "flex";

            questionAnswered = false;
            
            loadQuestion();
            startTimer();

        }, 1000);
    } else {
       lives--;
       playSound(220, 0.3, "triangle");
       updateHearts();
       if (lives > 0) {
        document.getElementById("quizResult").textContent = "Incorrect! One life lost!";
       } else {
        clearInterval(timerInterval);
        timerInterval = null;
        document.getElementById("quizResult").textContent = "";
        document.getElementById("game-over").style.display = "block";
       }
    }

}
let player = document.querySelector(".player-character");
let gameWorld = document.querySelector(".game-world");

let playerPosition = 0;
let isJumping = false;

document.addEventListener("keydown", function(event) {
    let maxPosition = gameWorld.clientWidth - player.offsetWidth;

    if (event.key === "ArrowRight") {
        playerPosition = Math.min(playerPosition + 10, maxPosition);
    }
    if (event.key === "ArrowLeft") {
        playerPosition = Math.max(playerPosition - 10, 0);
    }

    player.style.left = playerPosition + "px";
    
    if ((event.key === "ArrowRight" || event.key === "ArrowLeft")
        && !isJumping
    ){
        player.classList.add("walking");
        clearTimeout(walkingTimer);
        walkingTimer = setTimeout(function() {
            player.classList.remove("walking");
        }, 300);
    }
});

document.addEventListener("keydown", function(event) {
    if (event.code === "Space" && !isJumping) {
        event.preventDefault();
        isJumping = true;
        player.classList.add("jumping");
        
        setTimeout(function() {
            player.classList.remove("jumping");
            isJumping = false;
        }, 450);
    }
});
let walkingTimer;
player.style.animation = "none";
let lives = 3;
let score = 0;
let questionAnswered = false;
function updateHearts() {
    const hearts = document.querySelectorAll(".heart");
    hearts.forEach((heart, index) => {
        if (index < lives) {
            heart.style.opacity = "1";
        } else {
            heart.style.opacity = "0.2";
        }
    });
}
function restartGame() {
    clearInterval(timerInterval);
    timerInterval = null;
    lives = 3;
    score = 0;
    timeLeft = 30;

    currentTopicIndex = 1;
    currentQuestionIndex = -1;
    questionAnswered = false;
    
    document.getElementById("score").textContent = score;
    document.getElementById("timer").textContent = timeLeft;

    document.getElementById("game-over").style.display = "none";
    document.getElementById("quizResult").textContent = "";
    document.getElementById("quizInput").value = "";
    document.getElementById("quizInput").disabled = false;
    document.getElementById("check-button").disabled = false;

    document.getElementById("topic-screen").style.display = "none";
    document.getElementById("question-screen").style.display = "block";
    document.getElementById("quiz-screen").style.display = "block";

    document.getElementById("quizInput").style.display = "block";
    document.getElementById("question-text").style.display = "block";
    document.getElementById("check-button").style.display = "block";
    document.querySelector(".health-display").style.display = "flex";

    document.getElementById("question-text").textContent =
    "If f(x) = 2x + 3, what is f(6)?";

    updateHearts();
    startTimer();
}
function startTimer() {
    if (timerInterval) {
    clearInterval(timerInterval);
    }
    timeLeft = 30;
    document.getElementById("timer").textContent = timeLeft;
    timerInterval = setInterval(function() {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;
        if (timeLeft <= 0) {
           clearInterval(timerInterval);
           timerInterval = null;

           lives = 0;
           updateHearts();

           document.getElementById("quizInput").disabled = true;
           document.getElementById("check-button").disabled = true;

           playSound(150, 0.8, "sawtooth");
           document.getElementById("quizResult").textContent = "TIME'S UP!";

           setTimeout(function() {
            document.getElementById("quizResult").textContent = "";
            document.getElementById("game-over").style.display = "block";
           }, 1000);
        }
    }, 1000);
}
let timerInterval;
let timeLeft = 30;
function goToTest() {
    playClickSound();
    document.getElementById("lesson-screen").style.display = "none";
    document.getElementById("quiz-screen").style.display = "block";
    startTimer();
    lives = 3;
    score = 0;
    document.getElementById("score").textContent = score;
    updateHearts();
}
function continueQuiz() {
console.log("CONTINUE QUIZ WORKING");
    document.getElementById("topic-screen").style.display = "none";
    document.getElementById("quiz-screen").style.display = "block";
    document.getElementById("question-screen").style.display = "block";

    document.getElementById("quizInput").value = "";
    document.getElementById("quizResult").textContent = "";

    document.getElementById("quizInput").style.display = "block";
    document.getElementById("question-text").style.display = "block";
    document.getElementById("check-button").style.display = "block";
    document.querySelector(".health-display").style.display = "flex";
    
    if (currentQuestionIndex === -1) {
    currentQuestionIndex = 0;
    }

    loadQuestion();
    questionAnswered = false;
    startTimer();
}
let currentTopicIndex = 1;
let currentQuestionIndex = -1;
const topics = [
    {
        title: "FUNCION CONCEPT",
        questions: [
            {
                question: "If f(x) = 3x + 2, what is f(4)?",
                answer: "14"
            },
            {
                question: "If f(x) = 5x-1, what is f(3)?",
                answer: "14"
            }
        ]
    },
    {
        title: "DOMAIN AND CODOMADIN",
        questions: [
            {
                question: "If F: A→B, where A = {1, 2, 3} and B = {2, 4, 6, 8}, how many elements are in the domain?",
                answer: "3"
            },
            {
                question: "If F: A→B, where A = {1, 2, 3} and B = {2, 4, 6, 8}, how many elements are in the codomain?",
                answer: "4"
            }
        ]
    },
    {
        title: "RANGE",
        questions: [
            {
                question: "Let f: A→R be defined by f(x) = 2x, where A = {1, 2, 3}. What is the maximum value in the range?",
                answer: "6"
            },
            {
                question: "Let f: A→R be defined by f(x) = x+4, where A = {1, 2, 3}. What is the minimum value in the range?",
                answer: "5"
            }
        ]
    },
    {
        title: "EVALUATING FUNCTIONS",
        questions: [
            {
                question: "If f(x) = x² + 1, what is f(3)?",
                answer: "10"
            },
            {
                question: "If f(x) = 4x - 7, what is f(5)?",
                answer: "13"
            }
        ]
    },
    {
        title: "FUNCTIONS GRAPHS",
        questions: [
            {
                question: "The graph of f(x) = 2x + 5 is a straight line. What is its y-intercept?",
                answer: "5"
            },
            {
                question: "The graph of f(x) = 3x - 4 is a straight line. What is its slope?",
                answer: "3"
            }
        ]
    },
    {
        title: "ONE-TO-ONE AND ONTO",
        questions: [
            {
                question: "Let f: R→R be defined by f(x) = 2x + 1. Is f one-to-one? (yes/no)",
                answer: "yes"
            },
            {
                question: "Let f: R→R be defined by f(x) = x². Is f one-to-one? (yes/no)",
                answer: "no"
            }
        ]
    },
    {
        title: "COMPOSITE FUNCTIONS",
        questions: [
            {
                question: "If f(x) = x + 2 and g(x) = 3x, what is f(g(2))?",
                answer: "8"
            },
            {
                question: "If f(x) = 2x and g(x) = x + 5, what is g(f(3))?",
                answer: "11"
            }
        ]
    },
    {
        title: "INVERSE FUNCTIONS",
        questions: [
            {
                question: "If f(x) = x + 7, what is f⁻¹(10)?",
                answer: "3"
            },
            {
                question: "If f(x) = 2x, what is f⁻¹(12)?",
                answer: "6"
            }
        ]
    },
    {
        title: "OPERATIONS ON FUNCTIONS",
        questions: [
            {
                question: "If f(x) = 2x and g(X) = x + 3, what is (f+g)(2)?",
                answer: "9"
            },
            {
                question: "If f(x) = x + 4 and g(x) = 2x, what is (f.g)(3)?",
                answer: "42"
            }
        ]
    },
    {
        title: "FINAL BOSS",
        questions: [
            {
                question: "If f(x) = 3x - 2, what is f(5)?",
                answer: "13"
            },
            {
                question: "If f(x) = x + 4 and g(x) = 2x, what is f(g(3))?",
                answer: "10"
            },
            {
                question: "If f(x) = 2x + 6, what is f⁻¹(14)?",
                answer: "4"
            },
            {
                question: "What is the slope of f(x) = 5x + 2?",
                answer: "5"
            },
            {
                question: "If f(x) = x² and g(x) = x + 1, what is f(g(2))?",
                answer: "9"
            }
        ]
    }
];
const topicDescriptions = [
    "A function is a relation that assigns exactly one output to each input.",
    "The domain is the set of inputs. The codomain is the set of possible outputs.",
    "The range is the set of all actual output values of a function.",
    "Evaluating a function means replacing x with a given value and calculating the result.",
    "A function graph visually represents the relationship between input and output values.",
    "A one-to-one function maps different inputs to different outputs. An onto function reaches every element of its codomain.",
    "A composite function combines two functions. The output of one function becomes the input of another.",
    "An inverse function reverses the operation of the original function.",
    "Function operations include addition, subtraction, multiplication and division of functions.",
    "The Final Boss combines all the function concepts you have learned."
];
function loadQuestion() {
        const topic = topics[currentTopicIndex];
        const question = topic.questions[currentQuestionIndex];

        document.getElementById("topic-title").textContent = topic.title;
        document.getElementById("topic-description").textContent = topicDescriptions[currentTopicIndex];
        document.getElementById("question-text").textContent = question.question;
}
let audioContext;

function playSound(frequency, duration, type = "sine") {
    if (!audioContext) {
        audioContext = new (
            window.AudioContext || window.webkitAudioContext
        )();
    }
    
    audioContext.resume();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.12, audioContext.currentTime);
    gain.gain.setTargetAtTime(
        0.001,
        audioContext.currentTime,
        duration / 5
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

function playClickSound() {
    playSound(600, 0.15, "sine");
}

window.addEventListener("popstate", function(event) {
    clearInterval(timerInterval);
    timerInterval = null;
    if (event.state && event.state.screen == "menu") {
        document.getElementById("game-screen").style.display = "none";
        document.getElementById("lesson-screen").style.display = "none";
        document.getElementById("quiz-screen").style.display = "none";
        document.querySelector(".menu").style.display = "block";
    }
    if (event.state && event.state.screen === "game") {
        document.querySelector(".menu").style.display = "none";
        document.getElementById("lesson-screen").style.display = "none";
        document.getElementById("quiz-screen").style.display = "block";
        document.getElementById("game-screen").style.display = "none";
    }
    if (event.state && event.state.screen === "lesson") {
        document.querySelector(".menu").style.display = "none";
        document.getElementById("game-screen").style.display = "none";
        document.getElementById("lesson-screen").style.display = "block";
        document.getElementById("quiz-screen").style.display = "none";
    }
});
function goToMenu() {
    clearInterval(timerInterval);
    timerInterval = null;

    currentTopicIndex = 1;
    currentQuestionIndex = -1;
    questionAnswered = false;

    lives = 3;
    score = 0;
    timeLeft = 30;

    document.getElementById("quiz-screen").style.display = "none";
    document.getElementById("lesson-screen").style.display = "none";
    document.getElementById("game-screen").style.display = "none";

    document.querySelector(".menu").style.display = "block";

    history.pushState({ screen: "menu" }, "", "#menu");
}