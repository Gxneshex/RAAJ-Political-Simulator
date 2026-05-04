export const pmEvents = [
  {
    id: 'g20_summit',
    title: "G20 Presidency",
    description: "India is hosting the G20 summit. The world's eyes are on you. Do you prioritize climate change or trade barriers?",
    choices: [
      { text: "Prioritize Climate Change", impact: { popularity: 15, economy: -5 } },
      { text: "Focus on Trade Barriers", impact: { economy: 15, popularity: 5 } }
    ],
    role: 'PM'
  },
  {
    id: 'border_standoff',
    title: "Border Standoff",
    description: "Reports of movement along the Line of Actual Control (LAC). General staff advises a strong military buildup.",
    choices: [
      { text: "Authorize Buildup", impact: { lawOrder: 15, economy: -10, popularity: 10 } },
      { text: "Initiate Diplomatic Talks", impact: { economy: 5, lawOrder: -5, popularity: -5 } }
    ],
    role: 'PM'
  },
  {
    id: 'imf_negotiation',
    title: "IMF Loan Negotiations",
    description: "The national fiscal deficit is rising. The IMF offers a bailout but demands austerity measures.",
    choices: [
      { text: "Accept Austerity", impact: { economy: 20, popularity: -25 } },
      { text: "Refuse and Print Money", impact: { economy: -20, popularity: 10, lawOrder: -10 } }
    ],
    role: 'PM'
  },
  {
    id: 'kashmir_reforms',
    title: "Kashmir Special Status",
    description: "A proposal to reorganize the territory for 'better administration' is on your desk. This will be controversial.",
    choices: [
      { text: "Pass the Reform", impact: { popularity: 20, lawOrder: -20, economy: 5 } },
      { text: "Maintain Status Quo", impact: { lawOrder: 5, popularity: -10 } }
    ],
    role: 'PM'
  }
];
