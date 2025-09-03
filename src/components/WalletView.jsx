import React from 'react'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Wallet, Send, RefreshCw } from 'lucide-react'

const WalletView = () => {
  const { connected, publicKey, disconnect } = useWallet()
  const { connection } = useConnection()

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Wallet</h2>
      
      {!connected ? (
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Wallet className="w-16 h-16 text-white/50 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h3>
            <p className="text-white/70 mb-6">Connect your Solana wallet to manage your funds</p>
            <WalletMultiButton className="!bg-purple-600 hover:!bg-purple-700 !rounded-lg !px-6 !py-3" />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Wallet Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-white/70 text-sm">Wallet Address</label>
                <div className="mt-1 p-3 bg-white/5 rounded-lg border border-white/10">
                  <code className="text-white text-sm break-all">
                    {publicKey?.toString()}
                  </code>
                </div>
              </div>
              
              <div>
                <label className="text-white/70 text-sm">Network</label>
                <div className="mt-1 text-white">Solana Devnet</div>
              </div>
              
              <div>
                <label className="text-white/70 text-sm">Balance</label>
                <div className="mt-1 text-2xl font-bold text-white">-- SOL</div>
                <div className="text-white/60 text-sm">Balance loading...</div>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button className="flex-1 flex items-center justify-center space-x-2 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
              <button className="flex-1 flex items-center justify-center space-x-2 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors">
                <RefreshCw className="w-4 h-4" />
                <span>Refresh</span>
              </button>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Transaction History</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <div className="text-white font-medium">Bet Placed</div>
                  <div className="text-white/60 text-sm">2 hours ago</div>
                </div>
                <div className="text-red-400 font-medium">-0.1 SOL</div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <div className="text-white font-medium">Winnings</div>
                  <div className="text-white/60 text-sm">1 day ago</div>
                </div>
                <div className="text-green-400 font-medium">+0.25 SOL</div>
              </div>
              
              <div className="text-center text-white/60 py-4">
                Connect to view transaction history
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WalletView