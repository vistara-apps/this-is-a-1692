import React from 'react'

const Chart = () => {
  const data = [
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 80 },
    { day: 'Wed', value: 45 },
    { day: 'Thu', value: 90 },
    { day: 'Fri', value: 75 },
    { day: 'Sat', value: 85 },
    { day: 'Sun', value: 95 }
  ]

  const maxValue = Math.max(...data.map(d => d.value))

  return (
    <div className="h-48">
      <div className="flex items-end justify-between h-full space-x-2">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div 
              className="w-full bg-gradient-to-t from-purple-500 to-pink-500 rounded-t-sm"
              style={{ height: `${(item.value / maxValue) * 100}%` }}
            ></div>
            <div className="text-white/60 text-xs mt-2">{item.day}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Chart