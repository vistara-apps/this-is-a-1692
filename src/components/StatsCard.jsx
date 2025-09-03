import React from 'react'

const StatsCard = ({ title, value, change, trend, icon: Icon }) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-white/10 rounded-lg">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`text-sm font-medium ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
          {change}
        </div>
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className="text-white/60 text-sm">{title}</div>
    </div>
  )
}

export default StatsCard