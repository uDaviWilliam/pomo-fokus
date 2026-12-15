import { resetTimer } from "./timer"

const tabs = document.querySelectorAll('.timer-card__tab')

const page = document.querySelector('.page')

const modeImage = document.querySelector('.banner img')

const bannerTitleText = document.querySelector('.banner__title--text')
const bannerTitleHighlight = document.querySelector('.banner__title--highlight')

let mode = 1

const context = {
    '1': {
        title: 'Otimize sua produtividade',
        highlight: 'mergulhe no que importa'
    },
    '2': {
        title: 'Que tal uma respirada?',
        highlight: 'Faça uma pausa curta.'
    },
    '3': {
        title: 'Hora de voltar a superficie',
        highlight: 'Faça uma pausa longa.'
    }
}
tabs.forEach(tab => {

    tab.addEventListener('click', (event) => {
        console.log('elemento clicado', event.currentTarget)

        mode = event.currentTarget.dataset.mode
        page.dataset.mode = mode
        console.log('novo modo', mode)

        tabs.forEach(tab => {
            tab.disable = false
            tab.classList.remove('timer-card__tab--active')
            tab.setAttribute('aria-selected', false)
        })

        const imageModeSrc = `/mode-${mode}.png`;
        
        // if (mode == 1) {
        //     //fokus
        // } else if (mode == 2){
        //     //short break
        // } else{ 
        //     //longe
        // }

        const modeContext = context[mode];


        bannerTitleText.textContent = modeContext.title;
        bannerTitleHighlight.textContent = modeContext.highlight;
        
        modeImage.setAttribute('src', imageModeSrc)

        resetTimer(mode)

        event.currentTarget.disable = true
        event.currentTarget.classList.add('timer-card__tab--active')
        event.currentTarget.setAttribute('aria-selected', true)
    })
    
})