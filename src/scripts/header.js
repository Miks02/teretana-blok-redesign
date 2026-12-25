const header = document.querySelector('[data-header]')

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 48)
}

window.addEventListener('scroll', updateHeader, { passive: true })
updateHeader()
