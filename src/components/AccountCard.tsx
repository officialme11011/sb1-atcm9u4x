import React from 'react';
import { Eye, EyeOff, TrendingUp, TrendingDown } from 'lucide-react';

interface AccountCardProps {
  title: string;
  accountNumber: string;
  balance: number;
  change: number;
  changeType: 'increase' | 'decrease';
  currency?: string;
  isPrimary?: boolean;
}

export default function AccountCard({ 
  title, 
  accountNumber, 
  balance, 
  change, 
  changeType,
  currency = 'USD',
  isPrimary = false
}: AccountCardProps) {
  const [showBalance, setShowBalance] = React.useState(true);

  const formatCurrency = (amount: number) => {
    return currency === 'AUD' ? `A$${amount.toLocaleString()}` : currency === 'USD' ? `$${amount.toLocaleString()}` : `£${amount.toLocaleString()}`;
  };

  return (
    <div className={`
      p-6 rounded-xl shadow-sm border transition-all duration-200 hover:shadow-md
      ${isPrimary 
        ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white border-blue-600' 
        : 'bg-white border-gray-200'
      }
    `}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className={`font-semibold text-lg ${isPrimary ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </h3>
          <p className={`text-sm ${isPrimary ? 'text-red-100' : 'text-gray-500'}`}>
            •••• {accountNumber.slice(-4)}
          </p>
        </div>
        <button
          onClick={() => setShowBalance(!showBalance)}
          className={`p-2 rounded-lg transition-colors ${
            isPrimary 
              ? 'hover:bg-blue-500 text-blue-100' 
              : 'hover:bg-gray-100 text-gray-500'
          }`}
        >
          {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
        </button>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-baseline space-x-2">
          <span className={`text-3xl font-bold ${isPrimary ? 'text-white' : 'text-gray-900'}`}>
            {showBalance ? formatCurrency(balance) : '••••••'}
          </span>
          <span className={`text-sm ${isPrimary ? 'text-red-200' : 'text-gray-500'}`}>
          </span>
          <span className={`text-sm ${isPrimary ? 'text-blue-200' : 'text-gray-500'}`}>
            {currency}
          </span>
        </div>
        
        <div className="flex items-center space-x-1">
          {changeType === 'increase' ? (
            <TrendingUp className={`w-4 h-4 ${isPrimary ? 'text-green-300' : 'text-green-500'}`} />
          ) : (
            <TrendingDown className={`w-4 h-4 ${isPrimary ? 'text-red-300' : 'text-red-500'}`} />
          )}
          <span className={`text-sm font-medium ${
            changeType === 'increase' 
              ? (isPrimary ? 'text-green-300' : 'text-green-600') 
              : (isPrimary ? 'text-blue-300' : 'text-blue-600')
          }`}>
            {changeType === 'increase' ? '+' : ''}${Math.abs(change).toLocaleString()}
          </span>
          <span className={`text-sm ${isPrimary ? 'text-blue-200' : 'text-gray-500'}`}>
            this month
          </span>
        </div>
      </div>
    </div>
  );
}