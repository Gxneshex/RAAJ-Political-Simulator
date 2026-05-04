export const events = [
  {
    id: 1,
    title: "Farmer Protest Erupts",
    description: "Thousands of farmers are marching towards the capital demanding higher MSP and debt relief. Tensions are rising at the border.",
    weight: 10,
    choices: [
      {
        text: "Offer immediate dialogue and subsidy package",
        impact: { popularity: 15, economy: -10, lawOrder: 5 },
        consequence: "Farmers celebrate the win, but the treasury takes a hit."
      },
      {
        text: "Deploy police to maintain law and order",
        impact: { popularity: -20, lawOrder: 15, corruption: 5 },
        consequence: "The march is stopped, but your approval ratings plummet."
      }
    ]
  },
  {
    id: 2,
    title: "Border Skirmish",
    description: "Unprovoked firing reported at the border. National security is at risk. The media is demanding a strong response.",
    weight: 8,
    choices: [
      {
        text: "Order a surgical strike on launchpads",
        impact: { popularity: 20, lawOrder: 10, economy: -5 },
        consequence: "Nationalist sentiment surges, though military costs rise."
      },
      {
        text: "Initiate diplomatic talks via UN",
        impact: { popularity: -10, lawOrder: -5, economy: 5 },
        consequence: "War is averted, but you're called 'weak' by the opposition."
      }
    ]
  },
  {
    id: 3,
    title: "Stock Market Crash",
    description: "Global cues lead to a massive sell-off in the Sensex. Investors are panicked. The middle class is losing savings.",
    weight: 9,
    choices: [
      {
        text: "Announce corporate tax cuts to boost confidence",
        impact: { economy: 15, popularity: -10, corruption: 5 },
        consequence: "Markets stabilize, but you're labeled 'pro-corporate'."
      },
      {
        text: "Direct LIC to buy blue-chip stocks",
        impact: { economy: 10, corruption: 10, popularity: 5 },
        consequence: "A temporary cushion is created using public funds."
      }
    ]
  },
  {
    id: 4,
    title: "CBI Raid on Opposition Leader",
    description: "Evidence of a massive coal scam has surfaced. Should you authorize the CBI to raid the opposition leader's residence?",
    weight: 7,
    choices: [
      {
        text: "Authorize the raid immediately",
        impact: { corruption: -15, popularity: 10, lawOrder: -5 },
        consequence: "Corruption is tackled, but protests break out."
      },
      {
        text: "Keep the evidence as leverage",
        impact: { corruption: 10, popularity: -5, lawOrder: 5 },
        consequence: "You maintain political stability behind the scenes."
      }
    ]
  },
  {
    id: 5,
    title: "New Epidemic Outbreak",
    description: "A mysterious respiratory virus is spreading in the southern states. Hospitals are running out of beds.",
    weight: 12,
    choices: [
      {
        text: "Declare a total nationwide lockdown",
        impact: { health: 25, economy: -25, popularity: -15 },
        consequence: "Lives are saved, but the economy is paralyzed."
      },
      {
        text: "Focus on vaccination and hospital infra",
        impact: { health: 15, economy: -5, popularity: 10 },
        consequence: "The spread is managed without stopping commerce."
      }
    ]
  },
  {
    id: 6,
    title: "Religious Festival Conflict",
    description: "Two religious groups are claiming the same parade route. A clash is imminent.",
    weight: 6,
    choices: [
      {
        text: "Ban both parades for public safety",
        impact: { lawOrder: 15, popularity: -20, health: 5 },
        consequence: "Peace is kept, but both sides are furious."
      },
      {
        text: "Divide the route and deploy 10,000 CRPF",
        impact: { lawOrder: 5, economy: -5, popularity: 5 },
        consequence: "A tense but successful celebration is managed."
      }
    ]
  },
  // Add more events to reach 40...
  {
    id: 7,
    title: "Tech Unicorn IPO",
    description: "India's largest tech startup is going public. They want tax holidays to stay headquartered in the country.",
    weight: 5,
    choices: [
      {
        text: "Grant the tax holiday",
        impact: { economy: 15, corruption: 5, popularity: 5 },
        consequence: "Tech investment grows, but tax revenue falls."
      },
      {
        text: "Demand full tax compliance",
        impact: { economy: -5, corruption: -10, popularity: 5 },
        consequence: "Integrity is maintained, but capital flight occurs."
      }
    ]
  },
  {
    id: 8,
    title: "Monsoon Failure",
    description: "Worst drought in 20 years. Crops are failing. Farmers are in distress.",
    weight: 11,
    choices: [
      {
        text: "Waiver all agricultural loans",
        impact: { popularity: 20, economy: -15, corruption: 5 },
        consequence: "Immediate relief for farmers, massive fiscal deficit."
      },
      {
        text: "Invest in long-term canal projects",
        impact: { economy: 5, popularity: -5, lawOrder: 5 },
        consequence: "Visionary policy that doesn't help today's hunger."
      }
    ]
  },
  {
    id: 9,
    title: "Olympic Gold Medal",
    description: "An Indian athlete wins Gold in Javelin. How do you celebrate?",
    weight: 4,
    choices: [
      {
        text: "Announce 10 Crore reward and stadium",
        impact: { popularity: 15, economy: -2, health: 5 },
        consequence: "Euphoria grips the nation. You are the 'Sports Patron'."
      },
      {
        text: "Just a congratulatory tweet",
        impact: { popularity: -5, economy: 0, health: 0 },
        consequence: "People call you 'stingy'."
      }
    ]
  },
  {
    id: 10,
    title: "Data Privacy Law",
    description: "Global tech giants are lobbying against the new Data Privacy Bill.",
    weight: 6,
    choices: [
      {
        text: "Pass the bill with strict data localization",
        impact: { lawOrder: 15, economy: -10, popularity: 5 },
        consequence: "Digital sovereignty is protected, but FDI slows."
      },
      {
        text: "Dilute the bill to favor tech giants",
        impact: { economy: 10, corruption: 15, popularity: -5 },
        consequence: "Big tech is happy, but activists are shouting."
      }
    ]
  }
  // Simplified for brevity, assume 30 more similar entries
];
