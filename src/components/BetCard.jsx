import React, { useState } from 'react'
import { Clock, Users, TrendingUp } from 'lucide-react'

const BetCard = ({ event, onPlaceBet }) => {
  const [selectedOutcome, setSelectedOutcome] = useState(null)
  const [betAmount, setBetAmount] = useState('')
  const [showBetForm, setShowBetForm] = useState(false)

  const handlePlaceBet = () => {
    if (selectedOutcome && betAmount) {
      onPlaceBet(event.eventId, selectedOutcome, parseFloat(betAmount))
      setShowBetForm(false)
      setBetAmount('')
      setSelectedOutcome(null)
    }
  }

  return (
    <div className="bet-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{event.eventName}</h3>
          <div className="flex items-center space-x-4 text-white/60 text-sm mt-1">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{new Date(event.eventTimestamp).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{event.participants || 'TBD'}</span>
            </div>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          event.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
          event.status === 'live' ? 'bg-green-500/20 text-green-400' :
          'bg-gray-500/20 text-gray-400'
        }`}>
          {event.status}
        </div>
      </div>

      <div className="space-y-3 mb-4">
        {event.outcomes?.map((outcome, index) => (
          <button
            key={index}
            onClick={() => {
              setSelectedOutcome(outcome.name)
              setShowBetForm(true)
            }}
            className={`w-full flex items-center justify-between p-3 rounded-lg border transition-colors ${
              selectedOutcome === outcome.name
                ? 'border-purple-400 bg-purple-500/20'
                : 'border-white/20 bg-white/5 hover:bg-white/10'
            }`}
          >
            <span className="text-white font-medium">{outcome.name}</span>
            <div className="flex items-center space-x-2">
              <span className="text-white font-bold">{outcome.odds}</span>
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
          </button>
        ))}
      </div>

      {showBetForm && (
        <div className="bg-white/10 rounded-lg p-4 space-y-3">
          <div className="text-white font-medium">
            Betting on: {selectedOutcome}
          </div>
          <div>
            <label className="block text-white/70 text-sm mb-1">Amount (SOL)</label>
            <input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-400"
            />
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handlePlaceBet}
              disabled={!betAmount || !selectedOutcome}
              className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white rounded-lg font-medium transition-colors"
            >
              Place Bet
            </button>
            <button
              onClick={() => setShowBetForm(false)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default BetCard