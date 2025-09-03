import React from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Bell, Settings } from 'lucide-react'

const Header = () => {
  const { connected, publicKey } = useWallet()

  return (
    <header className="bg-white/10 backdrop-blur-md border-b border-white/20 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-white">Solana BetFlow</h1>
          <span className="text-sm text-white/70">Trustless Betting Platform</span>
        </div>
        
        <div className="flex items-center space-x-4">
          {connected && (
            <div className="text-sm text-white/80">
              {publicKey?.toString().slice(0, 8)}...{publicKey?.toString().slice(-8)}
            </div>
          )}
          <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
            <Bell className="w-5 h-5 text-white" />
          </button>
          <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
            <Settings className="w-5 h-5 text-white" />
          </button>
          <WalletMultiButton className="!bg-purple-600 hover:!bg-purple-700 !rounded-lg !px-4 !py-2" />
        </div>
      </div>
    </header>
  )
}

export default Header