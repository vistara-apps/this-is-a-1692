export const mockEvents = [
  {
    eventId: 1,
    eventName: "Lakers vs Warriors",
    eventTimestamp: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    status: "pending",
    location: "Crypto.com Arena",
    description: "NBA Regular Season Match",
    participants: "Lakers vs Warriors",
    outcomes: [
      { name: "Lakers Win", odds: "2.1x" },
      { name: "Warriors Win", odds: "1.8x" },
      { name: "Draw", odds: "3.5x" }
    ]
  },
  {
    eventId: 2,
    eventName: "Bitcoin Price Prediction",
    eventTimestamp: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    status: "pending",
    location: "Global Markets",
    description: "Will Bitcoin reach $50,000 by end of week?",
    participants: "Market Prediction",
    outcomes: [
      { name: "Yes", odds: "1.5x" },
      { name: "No", odds: "2.3x" }
    ]
  },
  {
    eventId: 3,
    eventName: "Champions League Final",
    eventTimestamp: new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString(),
    status: "pending",
    location: "Wembley Stadium",
    description: "UEFA Champions League Final Match",
    participants: "TBD vs TBD",
    outcomes: [
      { name: "Team A Win", odds: "1.9x" },
      { name: "Team B Win", odds: "2.0x" },
      { name: "Draw", odds: "3.2x" }
    ]
  },
  {
    eventId: 4,
    eventName: "Solana Network Uptime",
    eventTimestamp: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: "live",
    location: "Solana Network",
    description: "Will Solana maintain 99%+ uptime this week?",
    participants: "Network Performance",
    outcomes: [
      { name: "Yes", odds: "1.3x" },
      { name: "No", odds: "3.1x" }
    ]
  }
]

export const mockUserStats = {
  totalWinnings: 1250.75,
  totalLosses: 890.25,
  totalBetsPlaced: 47,
  totalStaked: 2500.00,
  winRate: 68
}