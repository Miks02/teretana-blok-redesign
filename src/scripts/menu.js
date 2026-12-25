const menu = document.querySelector('[data-menu]')
const menuToggle = document.querySelector('[data-menu-toggle]')

document.addEventListener('click', (event) => {
  const clickedToggle = event.target.closest('[data-menu-toggle]')
  const isOpen = clickedToggle ? menu.hidden : false

  menu.hidden = !isOpen
  menuToggle.setAttribute('aria-expanded', isOpen)
})
