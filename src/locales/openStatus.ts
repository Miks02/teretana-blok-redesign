import { site } from '../data/site'

export const openStatus = {
  sr: {
    openingHours: `Radno vreme ${site.openingHour}–${site.closingHour}h`,
    opensToday: `Otvaramo u ${site.openingHour}h`,
    openNow: `Otvoreno do ${site.closingHour}h`,
    opensTomorrow: `Otvaramo sutra u ${site.openingHour}h`,
  },
  en: {},
}
