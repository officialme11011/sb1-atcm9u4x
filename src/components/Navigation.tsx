import React from 'react';
import { 
  Home, 
  CreditCard, 
  ArrowUpDown, 
  PieChart, 
  Settings, 
  HelpCircle,
  X,
  Zap,
  Bitcoin
} from 'lucide-react';

interface NavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const navItems = [
  { icon: Home, label: 'Dashboard', page: 'dashboard' },
  { icon: CreditCard, label: 'Accounts', page: 'accounts' },
  { icon: ArrowUpDown, label: 'Transfers', page: 'transfers' },
  { icon: Zap, label: 'Osko Payments', page: 'osko' },
  { icon: Bitcoin, label: 'Crypto Exchange', page: 'crypto' },
  { icon: PieChart, label: 'Analytics', page: 'analytics' },
  { icon: Settings, label: 'Settings', page: 'settings' },
  { icon: HelpCircle, label: 'Help', page: 'help' },
];

export default function Navigation({ isOpen, onClose, onNavigate, currentPage }: NavigationProps) {
  const handleNavigation = (page: string) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <nav className={`
        fixed left-0 top-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50
        md:relative md:transform-none md:shadow-none md:border-r md:border-gray-100
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 border-b border-gray-100 md:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">O</span>
              </div>
              <span className="font-bold text-xl text-gray-900">ONE PRO WORLDWIDE</span>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-50">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
        
        <div className="p-4 space-y-2">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(item.page)}
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors
                ${currentPage === item.page
                  ? 'bg-blue-50 text-blue-600 border border-blue-100' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}