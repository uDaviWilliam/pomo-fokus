const FOCUS_TIME = 25;
const SHORT_BREAK_TIME = 5;
const LONG_BREAK_TIME = 15; 

const timerDisplay = document.querySelector('.timer-card__time')
const timerForm = document.querySelector('.timer-card__form')

const timerButtonIcon = document.querySelector('.timer-card__form .icon')

function formatTimer(seconds) {
    const date = new Date(seconds * 1000);
    return date.toLocaleTimeString('pt-BR', {
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'UTC'
    })
}

timerDisplay.textContent = formatTimer(FOCUS_TIME)