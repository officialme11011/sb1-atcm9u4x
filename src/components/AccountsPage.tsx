import React, { useState } from 'react';
import { 
  Eye, 
  EyeOff, 
  Plus, 
  ArrowRight, 
  CreditCard, 
  PiggyBank, 
  TrendingUp,
  MoreHorizontal,
  Download,
  Share,
  ArrowLeft
} from 'lucide-react';

interface Account {
  id: string;
  type: 'current' | 'savings' | 'credit' | 'investment';
  name: string;
  accountNumber: string;
  balance: number;
  availableBalance?: number;
  interestRate?: number;
  currency: string;
  isPrimary?: boolean;
}

interface AccountsPageProps {
  onNavigate?: (page: string) => void;
}

const accounts: Account[] = [
  {
    id: '1',
    type: 'current',
    name: 'Premier Current Account',
    accountNumber: '12345678',
    balance: 6690.04,
    availableBalance: 0.00,
    currency: 'AUD',
    isPrimary: true
  },
  {
    id: '2',
    type: 'savings',
    name: 'Advance Savings',
    accountNumber: '87654321',
    balance: 0.00,
    interestRate: 2.5,
    currency: 'AUD'
  },
  {
    id: '3',
    type: 'credit',
    name: 'Premier Credit Card',
    accountNumber: '4321',
    balance: 0.00,
    availableBalance: 0.00,
    currency: 'AUD'
  },
  {
    id: '4',
    type: 'investment',
    name: 'Investment ISA',
    accountNumber: '11223344',
    balance: 0.00,
    interestRate: 4.2,
    currency: 'AUD'
  }
];

export default function AccountsPage({ onNavigate }: AccountsPageProps) {
  const [showBalances, setShowBalances] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'current': return CreditCard;
      case 'savings': return PiggyBank;
      case 'credit': return CreditCard;
      case 'investment': return TrendingUp;
      default: return CreditCard;
    }
  };

  const getAccountColor = (type: string, isPrimary?: boolean) => {
    if (isPrimary) return 'from-red-600 to-red-700';
    switch (type) {
      case 'current': return 'from-blue-600 to-blue-700';
      case 'savings': return 'from-green-600 to-green-700';
      case 'credit': return 'from-purple-600 to-purple-700';
      case 'investment': return 'from-orange-600 to-orange-700';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  const formatCurrency = (amount: number) => {
    return `A$${Math.abs(amount).toLocaleString()}`;
  };

  const totalBalance = accounts.reduce((sum, account) => {
    return sum + (account.type === 'credit' ? 0 : account.balance);
  }, 0);

  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="flex items-center space-x-4 mb-2">
          <button
            onClick={handleGoBack}
            className="p-2 rounded-lg hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">My Accounts</h1>
        </div>
        <div className="flex justify-end items-center space-x-2">
          <button
            onClick={() => setShowBalances(!showBalances)}
            className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {showBalances ? <Eye className="w-5 h-5 text-gray-600" /> : <EyeOff className="w-5 h-5 text-gray-600" />}
          </button>
          <button className="p-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Plus className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Total Balance Card */}
      <div className="p-4">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white mb-6">
          <h2 className="text-lg font-semibold mb-2">Total Balance</h2>
          <div className="text-3xl font-bold mb-1">
            {showBalances ? `$${totalBalance.toLocaleString()}` : '••••••••'}
          </div>
          <div className="text-blue-200 text-sm">Across all accounts</div>
        </div>
      </div>

      {/* Account List */}
      <div className="px-4 space-y-4">
        {accounts.map((account) => {
          const IconComponent = getAccountIcon(account.type);
          const isSelected = selectedAccount === account.id;
          
          return (
            <div key={account.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div 
                className="p-6 cursor-pointer"
                onClick={() => setSelectedAccount(isSelected ? null : account.id)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${getAccountColor(account.type, account.isPrimary)}`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <p className="text-sm text-gray-500">•••• {account.accountNumber.slice(-4)}</p>
                    </div>
                  </div>
                  <ArrowRight className={`w-5 h-5 text-gray-400 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      {account.type === 'credit' ? 'Outstanding Balance' : 'Current Balance'}
                    </span>
                    <span className={`text-xl font-bold ${account.balance < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                      {showBalances ? formatCurrency(account.balance) : '••••••'}
                    </span>
                  </div>
                  
                  {account.availableBalance && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Available Balance</span>
                      <span className="text-sm font-medium text-green-600">
                        {showBalances ? formatCurrency(account.availableBalance) : '••••••'}
                      </span>
                    </div>
                  )}
                  
                  {account.interestRate && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Interest Rate</span>
                      <span className="text-sm font-medium text-blue-600">{account.interestRate}% AER</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Expanded Actions */}
              {isSelected && (
                <div className="border-t border-gray-100 p-4 bg-gray-50">
                  <div className="grid grid-cols-3 gap-3">
                    <button className="flex flex-col items-center p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                      <Download className="w-5 h-5 text-gray-600 mb-1" />
                      <span className="text-xs text-gray-600">Statement</span>
                    </button>
                    <button className="flex flex-col items-center p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                      <Share className="w-5 h-5 text-gray-600 mb-1" />
                      <span className="text-xs text-gray-600">Share</span>
                    </button>
                    <button className="flex flex-col items-center p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                      <MoreHorizontal className="w-5 h-5 text-gray-600 mb-1" />
                      <span className="text-xs text-gray-600">More</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Account Button */}
      <div className="p-4 mt-6">
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition-colors">
          Open New Account
        </button>
      </div>
    </div>
  );
}