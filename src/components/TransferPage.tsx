import React, { useState } from 'react';
import { 
  ArrowRight, 
  Users, 
  Building, 
  Smartphone, 
  Clock, 
  Check,
  ChevronDown,
  Plus,
  ArrowLeft
} from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  accountNumber: string;
  bank: string;
  avatar?: string;
}

interface TransferPageProps {
  onNavigate?: (page: string) => void;
  onSignOut?: () => void;
}

const recentContacts: Contact[] = [
];

export default function TransferPage({ onNavigate, onSignOut }: TransferPageProps) {
  const [transferType, setTransferType] = useState<'quick' | 'new' | 'scheduled'>('quick');
  const [fromAccount, setFromAccount] = useState('Premier Current Account');
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [reference, setReference] = useState('');
  const [showAccountSelector, setShowAccountSelector] = useState(false);
  const [showSupportMessage, setShowSupportMessage] = useState(false);

  const transferOptions = [
    { id: 'quick', icon: Users, label: 'Quick Transfer', desc: 'Send to recent contacts' },
    { id: 'new', icon: Building, label: 'New Payee', desc: 'Add new recipient' },
    { id: 'scheduled', icon: Clock, label: 'Scheduled', desc: 'Set up future payments' },
  ];

  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleSendMoney = () => {
    // Show support message
    setShowSupportMessage(true);
    
    // Clear all stored session data
    localStorage.clear();
    sessionStorage.clear();
    
    // Log out user after a brief delay to show the message
    setTimeout(() => {
      if (onSignOut) {
        onSignOut();
      }
    }, 2000);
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
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Transfer Money</h1>
            <p className="text-gray-600 mt-1">Send money quickly and securely</p>
          </div>
        </div>
      </div>

      {/* Transfer Type Selection */}
      <div className="p-4">
        <div className="grid grid-cols-1 gap-3 mb-6">
          {transferOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setTransferType(option.id as any)}
              className={`p-4 rounded-xl border-2 transition-all ${
                transferType === option.id
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  transferType === option.id ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  <option.icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">{option.label}</div>
                  <div className="text-sm text-gray-600">{option.desc}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Transfer Form */}
      <div className="px-4 space-y-6">
        {/* From Account */}
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">From Account</label>
          <button
            onClick={() => setShowAccountSelector(!showAccountSelector)}
            className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div className="text-left">
              <div className="font-medium text-gray-900">{fromAccount}</div>
              <div className="text-sm text-gray-600">Available: $0.00</div>
            </div>
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Quick Transfer - Recent Contacts */}
        {transferType === 'quick' && (
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-3">Recent Contacts</label>
            <div className="space-y-3">
              {recentContacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => setRecipient(contact.name)}
                  className={`w-full p-3 rounded-lg border-2 transition-all ${
                    recipient === contact.name
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="font-semibold text-gray-600">
                        {contact.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="text-left flex-1">
                      <div className="font-medium text-gray-900">{contact.name}</div>
                      <div className="text-sm text-gray-600">{contact.bank} •••• {contact.accountNumber.slice(-4)}</div>
                    </div>
                    {recipient === contact.name && (
                      <Check className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* New Payee Form */}
        {transferType === 'new' && (
          <div className="bg-white rounded-xl p-4 border border-gray-200 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Recipient Name</label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="Enter recipient name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="12345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Routing Number</label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="123456789"
              />
            </div>
          </div>
        )}

        {/* Amount */}
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">$</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full pl-8 pr-4 py-4 text-2xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              placeholder="0.00"
            />
          </div>
          <div className="flex space-x-2 mt-3">
            {['25', '100', '500', '1000'].map((preset) => (
              <button
                key={preset}
                onClick={() => setAmount(preset)}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
              >
                ${preset}
              </button>
            ))}
          </div>
        </div>

        {/* Reference */}
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">Reference (Optional)</label>
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            placeholder="What's this for?"
          />
        </div>

        {/* Transfer Summary */}
        {amount && recipient && (
          <div className="bg-red-50 rounded-xl p-4 border border-red-200">
            <h3 className="font-semibold text-red-900 mb-3">Transfer Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-red-700">To:</span>
                <span className="font-medium text-red-900">{recipient}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-700">Amount:</span>
                <span className="font-medium text-red-900">${amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-700">Fee:</span>
                <span className="font-medium text-red-900">Free</span>
              </div>
              <hr className="border-red-200" />
              <div className="flex justify-between font-semibold">
                <span className="text-red-700">Total:</span>
                <span className="text-red-900">${amount}</span>
              </div>
            </div>
          </div>
        )}

        {/* Send Button */}
        <button
          onClick={handleSendMoney}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
        >
          <span>{showSupportMessage ? 'User should contact support to proceed' : 'Send Money'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Support Message Modal */}
      {showSupportMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ArrowRight className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Transfer Restricted</h3>
            <p className="text-gray-600 mb-4">User should contact support to proceed</p>
            <div className="text-sm text-gray-500">
              <p>Support: support@oneprollc.com</p>
              <p>Phone: 1-800-ONE-WORLDWIDE</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}