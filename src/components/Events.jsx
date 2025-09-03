import React from 'react'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { mockEvents } from '../data/mockData'

const Events = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Upcoming Events</h2>
      
      <div className="space-y-4">
        {mockEvents.map((event) => (
          <div key={event.eventId} className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">{event.eventName}</h3>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                event.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                event.status === 'live' ? 'bg-green-500/20 text-green-400' :
                'bg-gray-500/20 text-gray-400'
              }`}>
                {event.status}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white/70">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(event.eventTimestamp).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{new Date(event.eventTimestamp).toLocaleTimeString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>{event.location || 'TBD'}</span>
              </div>
            </div>
            
            {event.description && (
              <p className="text-white/70 mt-4">{event.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Events