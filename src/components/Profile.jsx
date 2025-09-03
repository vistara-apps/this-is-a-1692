import React from 'react'
import { Trophy, Target, TrendingUp, Calendar } from 'lucide-react'

const Profile = ({ userStats, userBets }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Profile</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
          <h3 className="text-xl font-semibold text-white mb-6">Betting Statistics</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <span className="text-white">Total Winnings</span>
              </div>
              <span className="text-white font-bold">${userStats.totalWinnings.toLocaleString()}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Target className="w-5 h-5 text-blue-400" />
                <span className="text-white">Bets Placed</span>
              </div>
              <span className="text-white font-bold">{userStats.totalBetsPlaced}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-white">Win Rate</span>
              </div>
              <span className="text-white font-bold">{userStats.winRate}%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-purple-400" />
                <span className="text-white">Member Since</span>
              </div>
              <span className="text-white font-bold">Jan 2024</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
          <h3 className="text-xl font-semibold text-white mb-6">Recent Activity</h3>
          
          <div className="space-y-3">
            {userBets.slice(-10).map((bet, index) => (
              <div key={bet.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <div className="text-white font-medium">Bet #{bet.id}</div>
                  <div className="text-white/60 text-sm">{bet.outcome}</div>
                </div>
                <div className="text-right">
                  <div className="text-white font-medium">${bet.amount}</div>
                  <div className={`text-sm ${
                    bet.status === 'won' ? 'text-green-400' : 
                    bet.status === 'lost' ? 'text-red-400' : 
                    'text-yellow-400'
                  }`}>
                    {bet.status}
                  </div>
                </div>
              </div>
            ))}
            
            {userBets.length === 0 && (
              <div className="text-center text-white/60 py-8">
                No betting history yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile