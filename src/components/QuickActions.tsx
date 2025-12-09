import React from 'react';
import { 
  Send, 
  Download, 
  CreditCard, 
  Smartphone, 
  PiggyBank, 
  FileText,
  Zap
} from 'lucide-react';

interface QuickActionsProps {
  onNavigate?: (page: string) => void;
}

const actions = [
  { icon: Send, label: 'Transfer', color: 'bg-blue-600 hover:bg-blue-700', action: 'transfers' },
  { icon: Zap, label: 'Osko Pay', color: 'bg-orange-500 hover:bg-orange-600', action: 'osko' },
  { icon: Download, label: 'Receive', color: 'bg-green-500 hover:bg-green-600', action: null },
  { icon: CreditCard, label: 'Pay Bills', color: 'bg-purple-500 hover:bg-purple-600', action: null },
  { icon: Smartphone, label: 'Mobile Top-up', color: 'bg-orange-500 hover:bg-orange-600', action: null },
  { icon: PiggyBank, label: 'Save', color: 'bg-pink-500 hover:bg-pink-600', action: null },
];

export default function QuickActions({ onNavigate }: QuickActionsProps) {
  const handleActionClick = (action: string | null) => {
    if (action && onNavigate) {
      onNavigate(action);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={() => handleActionClick(action.action)}
            className={`
              ${action.color} text-white p-4 rounded-lg transition-all duration-200
              transform hover:scale-105 hover:shadow-lg flex flex-col items-center space-y-2
              ${action.action ? 'cursor-pointer' : 'cursor-default opacity-90'}
            `}
          >
            <action.icon className="w-6 h-6" />
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}