import React from 'react'
import BetCard from './BetCard'
import { mockEvents } from '../data/mockData'

const Markets = ({ onPlaceBet, connected }) => {
  if (!connected) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Connect Wallet to View Markets</h2>
          <p className="text-white/70">You need to connect your Solana wallet to participate in betting markets</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white">Betting Markets</h2>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors">
            All Sports
          </button>
          <button className="px-4 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors">
            Live
          </button>
          <button className="px-4 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors">
            Upcoming
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockEvents.map((event) => (
          <BetCard 
            key={event.eventId} 
            event={event} 
            onPlaceBet={onPlaceBet}
          />
        ))}
      </div>
    </div>
  )
}

export default Markets