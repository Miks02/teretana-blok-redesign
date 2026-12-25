const belgradeTime = new Date().toLocaleTimeString('en-GB', { timeZone: 'Europe/Belgrade' })
const currentHour = parseInt(belgradeTime)

function getStatus({ openingHour, closingHour, opensToday, openNow, opensTomorrow }) {
  if (currentHour < Number(openingHour)) return opensToday
  if (currentHour < Number(closingHour)) return openNow
  return opensTomorrow
}

for (const element of document.querySelectorAll('[data-status]')) {
  element.textContent = getStatus(element.dataset)
}
