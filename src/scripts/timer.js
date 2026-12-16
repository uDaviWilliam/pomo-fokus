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
const timerButton= document.querySelector(".button");






timerForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const isRunning = timerButtonIcon.classList.contains('icon--pause')
    console.log('timer está executando?', isRunning)

    if (isRunning){
      timerButtonIcon.classList.remove('icon--pause')
      timerButtonIcon.classList.add('icon--play')
      timerButton.lastChild.textContent = "Começar"
    } else {
      timerButtonIcon.classList.add('icon--pause')
      timerButtonIcon.classList.remove('icon--play')
      timerButton.lastChild.textContent = "Pausar"

    }
})

function formatTimer(seconds) {
  const date = new Date(seconds *  1000);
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
