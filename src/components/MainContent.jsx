import React from 'react'
import Overview from './Overview'
import Markets from './Markets'
import Events from './Events'
import Profile from './Profile'
import WalletView from './WalletView'

const MainContent = ({ activeTab, connected, userStats, userBets, onPlaceBet }) => {
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview userStats={userStats} userBets={userBets} connected={connected} />
      case 'markets':
        return <Markets onPlaceBet={onPlaceBet} connected={connected} />
      case 'events':
        return <Events />
      case 'profile':
        return <Profile userStats={userStats} userBets={userBets} />
      case 'wallet':
        return <WalletView />
      default:
        return <Overview userStats={userStats} userBets={userBets} connected={connected} />
    }
  }

  return (
    <main className="flex-1 p-6">
      {renderContent()}
    </main>
  )
}

export default MainContent