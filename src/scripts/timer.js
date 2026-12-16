const FOCUS_TIME = 25;
const SHORT_BREAK_TIME = 5;
const LONG_BREAK_TIME = 15;

const context = {
  1: FOCUS_TIME,
  2: SHORT_BREAK_TIME,
  3: LONG_BREAK_TIME,
};

const timerDisplay = document.querySelector(".timer-card__time");
const timerForm = document.querySelector(".timer-card__form");

const timerButtonIcon = document.querySelector(".timer-card__form .icon");
const timerButton = document.querySelector(".button");

let seconds = 0;
let intervalID = null

function startTimer() {
  timerButton.lastChild.textContent = "Pausar";
  timerButtonIcon.classList.replace("icon--play", "icon--pause");
    intervalID = setInterval(() => {
    seconds = seconds + 1;

    console.log("Tempo decorrido", seconds);

  }, 1000);
  console.log('intervalID', intervalID)
}

function pauseTimer() {
  timerButton.lastChild.textContent = "Começar";
  timerButtonIcon.classList.replace("icon--pause", "icon--play");
  clearInterval(intervalID)
  intervalID = null
}

timerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (intervalID) {
    pauseTimer();
  } else {
    startTimer();
  }
});

function formatTimer(seconds) {
  const date = new Date(seconds * 1000);
  return date.toLocaleTimeString("pt-BR", {
    minute: "2-digit",
    second: "2-digit",
    timeZone: "UTC",
  });
}

export function resetTimer(mode) {
  const seconds = context[mode];
  timerDisplay.textContent = formatTimer(seconds);
}

timerDisplay.textContent = formatTimer(FOCUS_TIME);
