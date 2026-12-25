export const classes = {
  sr: {
    title: 'Grupni treninzi',
    description:
      'Izaberi vežbe i tempo koji ti odgovaraju. Sa grupama rade školovani instruktori sa višegodišnjim iskustvom.',
    imageAlt: 'Grupa vežba step aerobik u sali',
    weekdays: [
      { short: 'Po', name: 'ponedeljak' },
      { short: 'Ut', name: 'utorak' },
      { short: 'Sr', name: 'sreda' },
      { short: 'Če', name: 'četvrtak' },
      { short: 'Pe', name: 'petak' },
      { short: 'Su', name: 'subota' },
      { short: 'Ne', name: 'nedelja' },
    ],
    schedule: [
      { name: 'Fit balance', instructor: 'Dragana', days: ['Po', 'Sr', 'Pe'], time: '18:00' },
      { name: 'Mix aerobik', instructor: 'Marina', days: ['Po', 'Sr', 'Pe'], time: '19:00' },
      { name: 'Pilates', instructor: 'Sanja', days: ['Po', 'Sr', 'Pe'], time: '20:00' },
      { name: 'Krav maga', instructor: '', days: ['Ut', 'Če'], time: '21:00' },
      { name: 'Krav maga', instructor: '', days: ['Su'], time: '12:30–14:00' },
    ],
  },
  en: {},
}
