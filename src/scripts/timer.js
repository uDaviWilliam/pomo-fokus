const FOCUS_TIME = 25 * 60;
const SHORT_BREAK_TIME = 5 * 60;
const LONG_BREAK_TIME = 15 * 60;

const context = {
  1: FOCUS_TIME,
  2: SHORT_BREAK_TIME,
  3: LONG_BREAK_TIME,
};

const timerDisplay = document.querySelector(".timer-card__time");
const timerForm = document.querySelector(".timer-card__form");

const timerButtonIcon = document.querySelector(".timer-card__form .icon");
const timerButton = document.querySelector(".button");
const completionSound = new Audio("/sounds/ta-da.mp3");

let currentMode = "1";
let remainingSeconds = FOCUS_TIME;
let intervalID = null;

function startTimer() {
  timerButton.lastChild.textContent = "Pausar";
  timerButtonIcon.classList.replace("icon--play", "icon--pause");
  intervalID = setInterval(() => {
    remainingSeconds--;
    timerDisplay.textContent = formatTimer(remainingSeconds);
    if (remainingSeconds <= 0) {
      completionSound.currentTime = 0;
      completionSound.play().catch((error) => {
        console.error("Não foi possível reproduzir o som de conclusão:", error);
      });
      pauseTimer();
      resetTimer(currentMode);
    }
  }, 1000);
}

function pauseTimer() {
  timerButton.lastChild.textContent = "Começar";
  timerButtonIcon.classList.replace("icon--pause", "icon--play");
  clearInterval(intervalID);
  intervalID = null;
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
  currentMode = mode;
  if (intervalID) {
    pauseTimer();
  }
  remainingSeconds = context[mode];
  timerDisplay.textContent = formatTimer(remainingSeconds);
}
