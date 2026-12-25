export const sports = {
  sr: {
    title: 'Pesak, sto i sauna',
    reservations: 'Rezervacije:',
    items: [
      {
        key: 'volleyball',
        title: 'Odbojka na pesku',
        description:
          'Teren oficijalnih dimenzija, letnja bašta i reflektori za igru noću. Popust ako igrate svojom loptom.',
        imageAlt: 'Igra odbojke na pesku pored zgrade teretane',
      },
      {
        key: 'tableTennis',
        title: 'Stoni tenis',
        description: 'Velika i mala sala u klimatizovanom prostoru. Popust ako igrate svojim reketima.',
        imageAlt: 'Dve igračice za stolom za stoni tenis',
      },
      {
        key: 'sauna',
        title: 'Sauna',
        description: 'Termin od 60 minuta važi za dve osobe. Svaka naredna osoba plaća 200 din.',
        imageAlt: 'Sauna i tuš kabina',
      },
    ],
  },
  en: {},
} as const
