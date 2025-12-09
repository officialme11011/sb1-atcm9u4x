import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Copy, 
  Check, 
  QrCode, 
  AlertTriangle,
  Bitcoin,
  Coins,
  DollarSign,
  Zap
} from 'lucide-react';

interface CryptoExchangePageProps {
  onNavigate?: (page: string) => void;
}

interface Asset {
  symbol: string;
  name: string;
  icon: string;
  networks: Network[];
}

interface Network {
  name: string;
  code: string;
  address: string;
}

const assets: Asset[] = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    icon: '₿',
    networks: [
      {
        name: 'Bitcoin Network',
        code: 'BTC',
        address: 'bc1qfun0n50jy8vx3up48c65vqvwqgkmdhce254jrq'
      }
    ]
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    icon: 'Ξ',
    networks: [
      {
        name: 'Ethereum (ERC-20)',
        code: 'ERC20',
        address: '0x9B8c3A5a74f7F2304CB8D7fABdf4F44C9C2a4847'
      }
    ]
  },
  {
    symbol: 'USDT',
    name: 'Tether',
    icon: '💵',
    networks: [
      {
        name: 'Ethereum (ERC-20)',
        code: 'ERC20',
        address: '0x9B8c3A5a74f7F2304CB8D7fABdf4F44C9C2a4847'
      },
      {
        name: 'Tron (TRC-20)',
        code: 'TRC20',
        address: 'TU8Ftij6rcEUYTx8g2QK9r3AGztqMt2bL1'
      },
      {
        name: 'BSC (BEP-20)',
        code: 'BEP20',
        address: '0x9B8c3A5a74f7F2304CB8D7fABdf4F44C9C2a4847'
      }
    ]
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    icon: '◎',
    networks: [
      {
        name: 'Solana Network',
        code: 'SOL',
        address: 'EqfN4UJoZQPq7cp9iyoepvSPqhHnDdLjnQQ9DatfpjqK'
      }
    ]
  }
];

export default function CryptoExchangePage({ onNavigate }: CryptoExchangePageProps) {
  const [activeTab, setActiveTab] = useState<'fiat-to-crypto' | 'crypto-to-fiat'>('crypto-to-fiat');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [selectedNetwork, setSelectedNetwork] = useState<Network | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleAssetSelect = (asset: Asset) => {
    setSelectedAsset(asset);
    setSelectedNetwork(asset.networks[0]); // Auto-select first network
  };

  const handleNetworkSelect = (network: Network) => {
    setSelectedNetwork(network);
  };

  const handleCopyAddress = async () => {
    if (selectedNetwork?.address) {
      try {
        await navigator.clipboard.writeText(selectedNetwork.address);
        setCopiedAddress(true);
        setTimeout(() => setCopiedAddress(false), 2000);
      } catch (err) {
        console.error('Failed to copy address:', err);
      }
    }
  };

  const generateQRCode = (address: string) => {
    // In production, you would use a QR code library
    // For now, we'll use a placeholder QR code service
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(address)}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleGoBack}
            className="p-2 rounded-lg hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex-1">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg">
                <Bitcoin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Crypto Exchange</h1>
                <p className="text-gray-600 mt-1">Convert between crypto and fiat currencies</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-100 px-4">
        <div className="flex space-x-8">
          <button
            onClick={() => setActiveTab('crypto-to-fiat')}
            className={`py-4 border-b-2 transition-colors ${
              activeTab === 'crypto-to-fiat'
                ? 'border-teal-600 text-teal-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Coins className="w-5 h-5" />
              <span className="font-semibold">Crypto to Fiat</span>
            </div>
          </button>
          
          <button
            onClick={() => setActiveTab('fiat-to-crypto')}
            className={`py-4 border-b-2 transition-colors ${
              activeTab === 'fiat-to-crypto'
                ? 'border-teal-600 text-teal-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5" />
              <span className="font-semibold">Fiat to Crypto</span>
            </div>
          </button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Crypto to Fiat Tab */}
        {activeTab === 'crypto-to-fiat' && (
          <>
            {/* Asset Selection */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Cryptocurrency</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {assets.map((asset) => (
                  <button
                    key={asset.symbol}
                    onClick={() => handleAssetSelect(asset)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-lg transform hover:scale-105 ${
                      selectedAsset?.symbol === asset.symbol
                        ? 'border-teal-500 bg-teal-50 shadow-teal-200'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-3xl mb-2">{asset.icon}</div>
                      <div className="font-bold text-gray-900">{asset.symbol}</div>
                      <div className="text-sm text-gray-600">{asset.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Network Selection */}
            {selectedAsset && (
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Network</h2>
                <div className="space-y-3">
                  {selectedAsset.networks.map((network) => (
                    <button
                      key={network.code}
                      onClick={() => handleNetworkSelect(network)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-300 hover:shadow-md ${
                        selectedNetwork?.code === network.code
                          ? 'border-teal-500 bg-teal-50'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-gray-900">{network.name}</div>
                          <div className="text-sm text-gray-600">{network.code}</div>
                        </div>
                        {selectedNetwork?.code === network.code && (
                          <Check className="w-5 h-5 text-teal-600" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Wallet Address Section */}
            {selectedNetwork && (
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Bank Wallet Address</h2>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        {selectedAsset?.symbol} ({selectedNetwork.code})
                      </span>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setShowQR(!showQR)}
                          className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-105"
                        >
                          <QrCode className="w-4 h-4 text-gray-600" />
                        </button>
                        <button
                          onClick={handleCopyAddress}
                          className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105 ${
                            copiedAddress
                              ? 'bg-green-100 text-green-700'
                              : 'bg-teal-600 hover:bg-teal-700 text-white'
                          }`}
                        >
                          {copiedAddress ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <code className="text-sm font-mono text-gray-900 break-all">
                        {selectedNetwork.address}
                      </code>
                    </div>
                  </div>

                  {/* QR Code */}
                  {showQR && (
                    <div className="bg-gray-50 rounded-xl p-6 text-center">
                      <h3 className="font-semibold text-gray-900 mb-4">QR Code</h3>
                      <div className="inline-block p-4 bg-white rounded-xl shadow-sm">
                        <img
                          src={generateQRCode(selectedNetwork.address)}
                          alt="Wallet Address QR Code"
                          className="w-48 h-48 mx-auto"
                        />
                      </div>
                      <p className="text-sm text-gray-600 mt-4">
                        Scan this QR code to copy the wallet address
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Security Warning */}
            {selectedAsset && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-amber-600 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-amber-900 mb-2">Security Notice</h3>
                    <p className="text-sm text-amber-800 leading-relaxed">
                      ⚠️ Always select the correct network before sending. Sending to the wrong network may result in lost funds. 
                      Double-check the network matches your wallet before initiating any transfer.
                    </p>
                    <div className="mt-3 p-3 bg-amber-100 rounded-lg">
                      <p className="text-xs text-amber-700 font-medium">
                        💡 Tip: Always send a small test amount first for new addresses
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Instructions */}
            {selectedAsset && selectedNetwork && (
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">How to Convert</h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-bold text-sm">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Send Cryptocurrency</h3>
                      <p className="text-sm text-gray-600">
                        Send your {selectedAsset.symbol} to the address above using the {selectedNetwork.name}.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-bold text-sm">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Automatic Processing</h3>
                      <p className="text-sm text-gray-600">
                        We'll automatically detect your transaction and process the conversion at current market rates.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-bold text-sm">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Receive Fiat</h3>
                      <p className="text-sm text-gray-600">
                        The equivalent AUD amount will be credited to your account within 10-30 minutes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Exchange Rates */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Exchange Rates</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {assets.map((asset) => (
                  <div key={asset.symbol} className="text-center p-4 bg-gray-50 rounded-xl">
                    <div className="text-2xl mb-2">{asset.icon}</div>
                    <div className="font-bold text-gray-900">{asset.symbol}</div>
                    <div className="text-sm text-gray-600">
                      {asset.symbol === 'BTC' ? 'A$169,552' :
                       asset.symbol === 'ETH' ? 'A$6,533' :
                       asset.symbol === 'USDT' ? 'A$1.52' :
                       'A$317'}
                    </div>
                    <div className="text-xs text-green-600 mt-1">
                      {asset.symbol === 'BTC' ? '+2.4%' :
                       asset.symbol === 'ETH' ? '+1.8%' :
                       asset.symbol === 'USDT' ? '+0.1%' :
                       '+5.2%'}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4 text-center">
                Rates updated every 30 seconds • 0.5% conversion fee applies
              </p>
            </div>
          </>
        )}

        {/* Fiat to Crypto Tab */}
        {activeTab === 'fiat-to-crypto' && (
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Fiat to Crypto</h2>
            <div className="text-center py-8">
              {/* Progress Circle */}
              <div className="relative w-24 h-24 mx-auto mb-6">
                <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-gray-200"
                  />
                  {/* Progress circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray="251.2"
                    strokeDashoffset="62.8"
                    className="text-teal-600 transition-all duration-1000 ease-out"
                    strokeLinecap="round"
                  />
                </svg>
                {/* Percentage text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-teal-600">75%</span>
                </div>
              </div>
              
              {/* Status text */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Feature in Development</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-4">
                We're working hard to bring you fiat to crypto conversion. Purchase cryptocurrencies 
                directly from your bank account with competitive rates.
              </p>
              
              {/* Progress bar */}
              <div className="max-w-xs mx-auto mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Development Progress</span>
                  <span>75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-teal-500 to-teal-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: '75%' }}
                  ></div>
                </div>
              </div>
              
              {/* Timeline */}
              <div className="bg-teal-50 rounded-lg p-4 max-w-sm mx-auto">
                <div className="flex items-center space-x-2 text-teal-800">
                  <div className="w-2 h-2 bg-teal-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Expected Launch: Q1 2026</span>
                </div>
                <p className="text-xs text-teal-700 mt-1">
                  Get notified when this feature becomes available
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Support Information */}
        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Need Help?</h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold">?</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Crypto Support</h3>
                <p className="text-sm text-gray-600">
                  support@oneprollc.com
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-bold">📞</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">24/7 Hotline</h3>
                <p className="text-sm text-gray-600">
                  Call us anytime: 1-800-ONE-CRYPTO
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {copiedAddress && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 animate-pulse">
          <div className="flex items-center space-x-2">
            <Check className="w-5 h-5" />
            <span className="font-medium">Address Copied!</span>
          </div>
        </div>
      )}
    </div>
  );
}