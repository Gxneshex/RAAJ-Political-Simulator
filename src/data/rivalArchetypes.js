export const rivalArchetypes = [
  {
    id: 'populist',
    name: 'Vikram "The Voice" Rathore',
    title: 'The People\'s Populist',
    tagline: "I speak for those the government has forgotten.",
    trigger: (stats) => stats.economy < 50,
    attackTitle: "Mass Rally in the Heartland",
    attackDesc: "Vikram Rathore is addressing a crowd of 500,000. He is blaming your economic policies for the rising price of onions.",
    impact: { popularity: -10 }
  },
  {
    id: 'lawyer',
    name: 'Senior Counsel Harish Salve-ji',
    title: 'The Legal Eagle',
    tagline: "Justice is blind, but I see through every file.",
    trigger: (stats) => stats.corruption > 60,
    attackTitle: "Public Interest Litigation",
    attackDesc: "Harish Salve-ji has filed a PIL in the Supreme Court regarding the recent defense contracts. A stay order is imminent.",
    impact: { lawOrder: -15, popularity: -5 }
  },
  {
    id: 'ideologue',
    name: 'Comrade Sitaram',
    title: 'The Hardline Ideologue',
    tagline: "The struggle for the soul of the nation continues.",
    trigger: (stats) => stats.lawOrder < 45,
    attackTitle: "Nationwide Hartal Called",
    attackDesc: "Comrade Sitaram has called for a 48-hour strike. Transport and factories are at a standstill.",
    impact: { economy: -10, lawOrder: -10 }
  },
  {
    id: 'dynast',
    name: 'Prince Aryan Gandhi',
    title: 'The Youth Dynast',
    tagline: "Politics is in my blood; service is my duty.",
    trigger: (stats) => stats.popularity < 40,
    attackTitle: "International Media Blitz",
    attackDesc: "Aryan Gandhi is on every major news channel, calling your administration a 'failed experiment' and demanding early elections.",
    impact: { popularity: -15 }
  },
  {
    id: 'rebel',
    name: 'Didi Banerjee',
    title: 'The Coalition Rebel',
    tagline: "I don't break; I make or break governments.",
    trigger: (stats) => true, // Special logic for defection
    attackTitle: "Coalition Defection Attempt",
    attackDesc: "Didi has been seen meeting with your primary coalition allies. A split in the cabinet is rumored.",
    impact: { lawOrder: -5 } // Special coaliton impact handled in App
  }
];
