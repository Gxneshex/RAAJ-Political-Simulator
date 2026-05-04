export const eras = {
  "Post-COVID Recovery": {
    desc: "The healthcare system is fragile, and the economy is in a sluggish rebound.",
    statWeights: { health: 1.5, economy: 1.2 },
    events: [
      { 
        id: 'vaccine_hesitancy', 
        title: "Vaccine Skepticism", 
        description: "A viral rumor about side effects is slowing down the booster drive.", 
        choices: [
          { text: "Launch Science Campaign", impact: { health: 15, popularity: -5 } },
          { text: "Ignore the Rumors", impact: { health: -15, popularity: 5 } }
        ]
      },
      { 
        id: 'stimulus_package', 
        title: "Economic Stimulus", 
        description: "Small businesses are demanding a bailout package.", 
        choices: [
          { text: "Release ₹50,000 Cr", impact: { economy: 15, popularity: 20, corruption: 5 } },
          { text: "Austerity Measures", impact: { economy: 5, popularity: -15 } }
        ]
      }
    ]
  },
  "Communal Tension": {
    desc: "Sects are at odds. Law and order is under extreme pressure.",
    statWeights: { lawOrder: 1.8, popularity: 0.8 },
    events: [
      { 
        id: 'protest_rally', 
        title: "Flash Protest", 
        description: "A controversial speech has triggered spontaneous protests.", 
        choices: [
          { text: "Deploy Rapid Action Force", impact: { lawOrder: 20, popularity: -15 } },
          { text: "Call for Dialogue", impact: { lawOrder: -10, popularity: 10 } }
        ]
      },
      { 
        id: 'peace_committee', 
        title: "Interfaith Meet", 
        description: "Hosting a peace committee can calm the streets.", 
        choices: [
          { text: "Host High-Level Meet", impact: { lawOrder: 15, popularity: 5 } },
          { text: "Cancel Public Gatherings", impact: { lawOrder: 10, popularity: -10 } }
        ]
      }
    ]
  },
  "Economic Boom": {
    desc: "Global capital is flowing. Infrastructure is the priority.",
    statWeights: { economy: 2.0, popularity: 1.2 },
    events: [
      { 
        id: 'fdi_surge', 
        title: "Foreign Direct Investment", 
        description: "A tech giant wants to build a hub. Tax breaks required.", 
        choices: [
          { text: "Grant 10-Year Holiday", impact: { economy: 25, corruption: 10 } },
          { text: "Demand Local Hiring", impact: { economy: 15, popularity: 10 } }
        ]
      },
      { 
        id: 'stock_rally', 
        title: "Market Bull Run", 
        description: "The markets are up. Time to divest?", 
        choices: [
          { text: "Sell PSU Stakes", impact: { economy: 20, popularity: -15 } },
          { text: "Hold Strategic Assets", impact: { economy: -5, popularity: 5 } }
        ]
      }
    ]
  },
  "Climate Crisis": {
    desc: "Extreme weather patterns are the new normal.",
    statWeights: { health: 1.5, lawOrder: 1.2 },
    events: [
      { 
        id: 'crop_failure', 
        title: "Drought Warning", 
        description: "The monsoon has failed. Farmers are desperate.", 
        choices: [
          { text: "Loan Waiver Scheme", impact: { economy: -25, popularity: 25 } },
          { text: "Invest in Canals", impact: { economy: -15, popularity: 5 } }
        ]
      },
      { 
        id: 'green_energy', 
        title: "Solar Initiative", 
        description: "A push for massive solar farms.", 
        choices: [
          { text: "Subsidize Solar Panels", impact: { economy: -10, health: 15 } },
          { text: "Strict Carbon Tax", impact: { economy: -20, popularity: -15 } }
        ]
      }
    ]
  },
  "Tech Revolution": {
    desc: "AI and digitisation are transforming the state.",
    statWeights: { economy: 1.5, lawOrder: 1.5 },
    events: [
      { 
        id: 'ai_governance', 
        title: "AI in Bureaucracy", 
        description: "Implementing AI to track files.", 
        choices: [
          { text: "Full Automation", impact: { corruption: -30, popularity: -15 } },
          { text: "Hybrid Monitoring", impact: { corruption: -15, popularity: 5 } }
        ]
      },
      { 
        id: 'cyber_heist', 
        title: "State Bank Breach", 
        description: "A massive cyber-heist drained accounts.", 
        choices: [
          { text: "Central Govt Bailout", impact: { economy: 10, popularity: -5 } },
          { text: "Emergency Treasury Lock", impact: { economy: -20, lawOrder: 15 } }
        ]
      }
    ]
  }
};
