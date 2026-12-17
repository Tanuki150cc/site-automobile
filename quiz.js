
// =====================================
// GRAND QUIZ AUTOMOBILE
// =====================================

const questions = [
  {
    question: "Quelle marque fabrique la Mustang ?",
    answers: ["BMW", "Ford", "Audi", "Toyota"],
    correct: 1
  },
  {
    question: "Dans quel pays Ferrari a-t-elle été créée ?",
    answers: ["France", "Allemagne", "Italie", "Japon"],
    correct: 2
  },
  {
    question: "Combien de cylindres possède un V8 ?",
    answers: ["4", "6", "8", "12"],
    correct: 2
  },
  {
    question: "Quelle marque fabrique la 911 ?",
    answers: ["Porsche", "Mercedes", "Audi", "Lamborghini"],
    correct: 0
  },
  {
    question: "Quelle marque possède quatre anneaux dans son logo ?",
    answers: ["BMW", "Audi", "Opel", "Volkswagen"],
    correct: 1
  },
  {
    question: "Qui fabrique la Supra ?",
    answers: ["Honda", "Nissan", "Toyota", "Mazda"],
    correct: 2
  },
  {
    question: "Quelle voiture est surnommée la Godzilla ?",
    answers: ["Nissan GT-R", "Toyota Supra", "Honda Civic", "Mazda RX-7"],
    correct: 0
  },
  {
    question: "Quelle marque fabrique la Chiron ?",
    answers: ["Ferrari", "Bugatti", "McLaren", "Pagani"],
    correct: 1
  },
  {
    question: "Que signifie ABS ?",
    answers: [
      "Anti-lock Braking System",
      "Automatic Battery System",
      "Advanced Brake Speed",
      "Auto Balance System"
    ],
    correct: 0
  },
  {
    question: "Quel constructeur fabrique la M3 ?",
    answers: ["Mercedes", "Audi", "BMW", "Volvo"],
    correct: 2
  },
  {
    question: "Quelle marque est suédoise ?",
    answers: ["Fiat", "Volvo", "Renault", "Peugeot"],
    correct: 1
  },
  {
    question: "Quelle marque fabrique la MX-5 ?",
    answers: ["Toyota", "Mazda", "Honda", "Nissan"],
    correct: 1
  },
  {
    question: "Quel moteur possède 12 cylindres ?",
    answers: ["V4", "V6", "V8", "V12"],
    correct: 3
  },
  {
    question: "Quelle marque fabrique la Lamborghini Aventador ?",
    answers: ["Ferrari", "Lamborghini", "Porsche", "McLaren"],
    correct: 1
  },
  {
    question: "Quelle marque produit la Civic Type R ?",
    answers: ["Honda", "Toyota", "Subaru", "Nissan"],
    correct: 0
  },
  {
    question: "Que mesure le compte-tours ?",
    answers: [
      "La vitesse",
      "Le régime moteur",
      "La température",
      "La pression des pneus"
    ],
    correct: 1
  },
  {
    question: "Quel constructeur fabrique la RS6 ?",
    answers: ["BMW", "Audi", "Mercedes", "Volkswagen"],
    correct: 1
  },
  {
    question: "Quelle marque fabrique la 208 ?",
    answers: ["Renault", "Citroën", "Peugeot", "DS"],
    correct: 2
  },
  {
    question: "Quel carburant utilise un moteur diesel classique ?",
    answers: ["Essence", "Gazole", "Éthanol", "GPL"],
    correct: 1
  },
  {
    question: "Quelle marque fabrique la McLaren P1 ?",
    answers: ["McLaren", "Ferrari", "Bugatti", "Porsche"],
    correct: 0
  }
];

// VARIABLES DU QUIZ

let currentQuestion = 0;
let score = 0;
let timeLeft = 20;
let timerInterval = null;
let hasAnswered = false;

// AFFICHER UNE QUESTION

function showQuestion() {
  clearInterval(timerInterval);

  hasAnswered = false;
  timeLeft = 20;

  const q = questions[currentQuestion];

  document.getElementById("question").textContent = q.question;
  document.getElementById("score").textContent = "Score : " + score;
  document.getElementById("timer").textContent = "Temps : " + timeLeft;

  const answersContainer = document.getElementById("answers");
  answersContainer.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    answersContainer.appendChild(button);
  });

  document.getElementById("feedback").textContent = "";
  document.getElementById("next").disabled = true;

  timerInterval = setInterval(() => {
    timeLeft--;

    document.getElementById("timer").textContent =
      "Temps : " + timeLeft;

    if (timeLeft <= 0) {
      checkAnswer(-1);
    }
  }, 1000);
}

// VÉRIFIER LA RÉPONSE

function checkAnswer(index) {
  if (hasAnswered) return;

  hasAnswered = true;
  clearInterval(timerInterval);

  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll("#answers button");

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === q.correct) {
      button.style.backgroundColor = "green";
    } else if (i === index) {
      button.style.backgroundColor = "red";
    }
  });

  if (index === q.correct) {
    score += 10;

    document.getElementById("feedback").textContent =
      "Bonne réponse ! +10 points";
  } else {
    document.getElementById("feedback").textContent =
      "Mauvaise réponse ! La bonne réponse était : " +
      q.answers[q.correct];
  }

  document.getElementById("score").textContent =
    "Score : " + score;

  document.getElementById("next").disabled = false;
}

// QUESTION SUIVANTE

function nextQuestion() {
  if (!hasAnswered) return;

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

// FIN DU QUIZ

function endQuiz() {
  clearInterval(timerInterval);

  document.getElementById("question").textContent =
    "QUIZ TERMINÉ !";

  document.getElementById("answers").innerHTML = "";

  document.getElementById("timer").textContent = "";

  document.getElementById("feedback").textContent =
    "Résultat : " + score + " / 200 points";

  let rank;

  if (score >= 180) {
    rank = "LÉGENDE AUTOMOBILE";
  } else if (score >= 140) {
    rank = "EXPERT AUTOMOBILE";
  } else if (score >= 100) {
    rank = "PASSIONNÉ AUTOMOBILE";
  } else if (score >= 60) {
    rank = "APPRENTI PILOTE";
  } else {
    rank = "DÉBUTANT";
  }

  document.getElementById("feedback").textContent +=
    " | Classement : " + rank;

  document.getElementById("next").textContent =
    "Recommencer";

  document.getElementById("next").onclick =
    restartQuiz;
}

// RECOMMENCER

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  document.getElementById("next").textContent =
    "Question suivante";

  document.getElementById("next").onclick =
    nextQuestion;

  showQuestion();
}

// INITIALISATION

document.getElementById("next").onclick = nextQuestion;

showQuestion();
