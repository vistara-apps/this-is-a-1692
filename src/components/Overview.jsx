import React from 'react'
import { TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react'
import StatsCard from './StatsCard'
import Chart from './Chart'

const Overview = ({ userStats, userBets, connected }) => {
  if (!connected) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
          <p className="text-white/70">Connect your Solana wallet to start betting</p>
        </div>
      </div>
    )
  }

  const stats = [
    {
      title: 'Total Winnings',
      value: `$${userStats.totalWinnings.toLocaleString()}`,
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      title: 'Total Bets',
      value: userStats.totalBetsPlaced.toString(),
      change: '+5',
      trend: 'up',
      icon: Target
    },
    {
      title: 'Success Rate',
      value: `${userStats.winRate}%`,
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      title: 'Total Staked',
      value: `$${userStats.totalStaked.toLocaleString()}`,
      change: '+$250',
      trend: 'up',
      icon: DollarSign
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-white">Dashboard Overview</h2>
        <div className="text-sm text-white/70">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Betting Performance</h3>
          <Chart />
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Bets</h3>
          <div className="space-y-3">
            {userBets.slice(-5).map((bet) => (
              <div key={bet.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <div className="text-white font-medium">Event #{bet.eventId}</div>
                  <div className="text-white/60 text-sm">{bet.outcome}</div>
                </div>
                <div className="text-right">
                  <div className="text-white font-medium">${bet.amount}</div>
                  <div className={`text-sm ${bet.status === 'won' ? 'text-green-400' : bet.status === 'lost' ? 'text-red-400' : 'text-yellow-400'}`}>
                    {bet.status}
                  </div>
                </div>
              </div>
            ))}
            {userBets.length === 0 && (
              <div className="text-center text-white/60 py-8">
                No bets placed yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Overview