const hamburgerElement = document.querySelector('#btn')
const navElement = document.querySelector('.menuItems')

hamburgerElement.addEventListener('click', () => {
    hamburgerElement.classList.toggle('open')
    navElement.classList.toggle('open')
})