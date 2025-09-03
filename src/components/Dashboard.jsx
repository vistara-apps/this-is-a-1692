import React, { useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import Header from './Header'
import Sidebar from './Sidebar'
import MainContent from './MainContent'
import { mockEvents, mockUserStats } from '../data/mockData'

const Dashboard = () => {
  const { connected } = useWallet()
  const [activeTab, setActiveTab] = useState('overview')
  const [userBets, setUserBets] = useState([])
  const [userStats, setUserStats] = useState(mockUserStats)

  const placeBet = (eventId, outcome, amount) => {
    const newBet = {
      id: Date.now(),
      eventId,
      outcome,
      amount,
      timestamp: new Date(),
      status: 'pending'
    }
    setUserBets(prev => [...prev, newBet])
    
    // Update user stats
    setUserStats(prev => ({
      ...prev,
      totalBetsPlaced: prev.totalBetsPlaced + 1,
      totalStaked: prev.totalStaked + amount
    }))
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col">
        <Header />
        <MainContent 
          activeTab={activeTab}
          connected={connected}
          userStats={userStats}
          userBets={userBets}
          onPlaceBet={placeBet}
        />
      </div>
    </div>
  )
}

export default Dashboard