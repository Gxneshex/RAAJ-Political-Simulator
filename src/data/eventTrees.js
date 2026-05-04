export const eventTrees = [
  {
    id: 'bribe_chain_1',
    title: "The Clandestine Envelope",
    description: "A billionaire tycoon offers a 'donation' of ₹500 Cr for your campaign in exchange for a port contract.",
    choices: [
      { 
        text: "Accept the Donation", 
        impact: { corruption: 15, popularity: 5 }, 
        nextEventId: 'bribe_chain_2_discovery' 
      },
      { 
        text: "Reject and Leak to Media", 
        impact: { popularity: 15, corruption: -5 }, 
        nextEventId: 'bribe_chain_2_retaliation' 
      }
    ]
  },
  {
    id: 'bribe_chain_2_discovery',
    title: "The Internal Leak",
    description: "Your Principal Secretary has found the offshore account details. He is visibly disturbed.",
    choices: [
      { 
        text: "Silence him with a share", 
        impact: { corruption: 20, lawOrder: -10 }, 
        nextEventId: 'bribe_chain_3_complicity' 
      },
      { 
        text: "Transfer him to a remote post", 
        impact: { lawOrder: -5, popularity: -5 }, 
        nextEventId: 'bribe_chain_3_leak' 
      }
    ]
  },
  {
    id: 'bribe_chain_3_complicity',
    title: "A Web of Lies",
    description: "The Secretary is now your accomplice, but the CBI is sniffing around his bank accounts.",
    choices: [
      { 
        text: "Frame him for the entire scam", 
        impact: { corruption: -10, popularity: -10, lawOrder: -15 }, 
        nextEventId: 'bribe_chain_4_jail_officer' 
      },
      { 
        text: "Use state machinery to block the probe", 
        impact: { corruption: 25, lawOrder: -20 }, 
        nextEventId: 'bribe_chain_4_constitutional_crisis' 
      }
    ]
  },
  {
    id: 'bribe_chain_4_jail_officer',
    title: "The Fall Guy",
    description: "The Secretary is in jail, but he has written a 'suicide note' detailing your involvement.",
    choices: [
      { text: "Destroy the note", impact: { corruption: 10, lawOrder: -10 } },
      { text: "Resign before it goes public", impact: { popularity: -50, health: -20 } }
    ]
  }
];
