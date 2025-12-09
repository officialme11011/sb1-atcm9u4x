import React from 'react';
import { 
  ShoppingCart, 
  Car, 
  Coffee, 
  Home, 
  Zap, 
  ArrowUpRight, 
  ArrowDownLeft 
} from 'lucide-react';

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  merchant: string;
  category: string;
  amount: number;
  date: string;
  icon: React.ComponentType<any>;
}

const transactions: Transaction[] = [
  {
    id: '1',
    type: 'debit',
    merchant: 'Whole Foods Market',
    category: 'Groceries',
    amount: 0.00,
    date: 'Today',
    icon: ShoppingCart
  },
  {
    id: '2',
    type: 'credit',
    merchant: 'Salary Deposit',
    category: 'Income',
    amount: 0.00,
    date: 'Yesterday',
    icon: ArrowDownLeft
  },
  {
    id: '3',
    type: 'debit',
    merchant: 'Shell Gas Station',
    category: 'Transport',
    amount: 0.00,
    date: 'Yesterday',
    icon: Car
  },
  {
    id: '4',
    type: 'debit',
    merchant: 'Starbucks',
    category: 'Food & Drink',
    amount: 0.00,
    date: '2 days ago',
    icon: Coffee
  },
  {
    id: '5',
    type: 'debit',
    merchant: 'ConEd Utilities',
    category: 'Utilities',
    amount: 0.00,
    date: '3 days ago',
    icon: Zap
  },
  {
    id: '6',
    type: 'debit',
    merchant: 'Rent Payment',
    category: 'Housing',
    amount: 0.00,
    date: '5 days ago',
    icon: Home
  }
];

export default function TransactionList() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Recent Transactions</h2>
        <button className="text-red-600 hover:text-red-700 text-sm font-medium">
        </button>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className={`
              p-2 rounded-lg
              ${transaction.type === 'credit' ? 'bg-green-100' : 'bg-gray-100'}
            `}>
              <transaction.icon className={`
                w-5 h-5
                ${transaction.type === 'credit' ? 'text-green-600' : 'text-gray-600'}
              `} />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">
                {transaction.merchant}
              </p>
              <p className="text-sm text-gray-500">
                {transaction.category} • {transaction.date}
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className={`
                font-semibold
                ${transaction.type === 'credit' ? 'text-green-600' : 'text-gray-900'}
              `}>
                {transaction.type === 'credit' ? '+' : '-'}${transaction.amount.toFixed(2)}
              </span>
              {transaction.type === 'credit' ? (
                <ArrowDownLeft className="w-4 h-4 text-green-500" />
              ) : (
                <ArrowUpRight className="w-4 h-4 text-red-500" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}