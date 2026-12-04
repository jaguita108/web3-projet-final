import './style.css'
import './gsap.js'

const soundButton = document.querySelector('#sound-button')

soundButton?.addEventListener('click', () => {
  soundButton.classList.toggle('sound-off')
  soundButton.textContent = soundButton.classList.contains('sound-off')
    ? '🔇'
    : '🔊'
})
