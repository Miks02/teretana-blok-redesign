export const prices = {
  sr: {
    title: 'Članarine',
    currencyNote: 'Sve cene su u dinarima.',
    gym: {
      title: 'Teretana',
      columns: [
        { group: 'Muškarci', hours: '08–17h' },
        { group: 'Muškarci', hours: '08–23h' },
        { group: 'Žene', hours: '08–17h' },
        { group: 'Žene', hours: '08–23h' },
      ],
      rows: [
        { label: 'Mesec dana', prices: ['3.100', '3.700', '2.300', '2.800'] },
        { label: 'Mesec dana sa pokretnom trakom', prices: ['3.800', '4.600', '2.800', '3.500'] },
        { label: 'Jednodnevni trening', prices: ['450', '600', '400', '450'] },
        { label: 'Jednodnevni trening sa trakom', prices: ['650', '700', '450', '600'] },
      ],
    },
    aerobics: {
      title: 'Aerobik, mesec dana',
      rows: [
        { label: 'Samo aerobik', prices: ['3.500'] },
        { label: 'Sa teretanom, tim danima', prices: ['3.900'] },
        { label: 'Sa teretanom, svaki dan', prices: ['4.400'] },
        { label: 'Sa teretanom i trakom, tim danima', prices: ['5.000'] },
        { label: 'Sa teretanom i trakom, svaki dan', prices: ['5.300'] },
        { label: 'Jednodnevni trening', prices: ['550'] },
        { label: 'Jednodnevni sa teretanom i trakom', prices: ['750'] },
      ],
    },
    allInclusive: {
      title: 'All inclusive',
      description: 'Teretana, traka i svi aerobici. Plati 5, vežbaj 6 meseci.',
      price: '5.600',
    },
    hourly: {
      title: 'Po satu',
      columns: ['08–17h', '08–23h'],
      rows: [
        { label: 'Stoni tenis', prices: ['300–500', '600–800'] },
        { label: 'Odbojka', prices: ['700/900', '1200/1500'] },
        { label: 'Sauna, do 2 osobe', prices: ['1.800'] },
      ],
    },
  },
  en: {},
}
