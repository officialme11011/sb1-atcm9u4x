import React, { useState } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  CreditCard, 
  Smartphone, 
  Globe, 
  HelpCircle,
  ChevronRight,
  Eye,
  EyeOff,
  Fingerprint,
  Lock,
  Mail,
  Phone,
  LogOut,
  ArrowLeft
} from 'lucide-react';

interface SettingsPageProps {
  onSignOut?: () => void;
  onNavigate?: (page: string) => void;
}

export default function SettingsPage({ onSignOut, onNavigate }: SettingsPageProps) {
  const [notifications, setNotifications] = useState({
    transactions: true,
    marketing: false,
    security: true,
    statements: true
  });
  
  const [biometrics, setBiometrics] = useState(true);
  const [showAccountNumbers, setShowAccountNumbers] = useState(false);
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);

  const handleSignOut = () => {
    setShowSignOutConfirm(false);
    // Add a small delay for better UX
    setTimeout(() => {
      if (onSignOut) {
        onSignOut();
      }
    }, 100);
  };

  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const settingSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Personal Information', desc: 'Update your details', action: 'navigate' },
        { icon: CreditCard, label: 'Manage Cards', desc: '3 active cards', action: 'navigate' },
        { icon: Eye, label: 'Privacy Settings', desc: 'Control what you share', action: 'navigate' },
      ]
    },
    {
      title: 'Security',
      items: [
        { icon: Shield, label: 'Security Centre', desc: 'Manage your security', action: 'navigate' },
        { icon: Fingerprint, label: 'Biometric Login', desc: 'Touch ID & Face ID', action: 'toggle', value: biometrics, onChange: setBiometrics },
        { icon: Lock, label: 'Change PIN', desc: 'Update your PIN', action: 'navigate' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', desc: 'Manage alerts', action: 'navigate' },
        { icon: Globe, label: 'Language & Region', desc: 'English (US)', action: 'navigate' },
        { icon: Smartphone, label: 'App Settings', desc: 'Customize your experience', action: 'navigate' },
      ]
    }
  ];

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
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-1">Manage your account and preferences</p>
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="p-4">
        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900">Chok Lan Thien</h2>
              <p className="text-gray-600">vivieninvest2023@gmail.com</p>
              <p className="text-sm text-gray-500">Premier Customer since 2025</p>
            </div>
            <button className="p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="px-4 space-y-6">
        {settingSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">{section.title}</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="px-6 py-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <item.icon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{item.label}</div>
                      <div className="text-sm text-gray-600">{item.desc}</div>
                    </div>
                    {item.action === 'toggle' && (
                      <button
                        onClick={() => item.onChange && item.onChange(!item.value)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          item.value ? 'bg-red-600' : 'bg-gray-200'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            item.value ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    )}
                    {item.action === 'navigate' && (
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Notification Settings */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Notification Preferences</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900 capitalize">
                      {key === 'transactions' ? 'Transaction Alerts' : 
                       key === 'marketing' ? 'Marketing Communications' :
                       key === 'security' ? 'Security Notifications' :
                       'Monthly Statements'}
                    </div>
                    <div className="text-sm text-gray-600">
                      {key === 'transactions' ? 'Get notified of all transactions' : 
                       key === 'marketing' ? 'Receive offers and promotions' :
                       key === 'security' ? 'Important security updates' :
                       'Monthly account statements'}
                    </div>
                  </div>
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      value ? 'bg-red-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition-colors">
              <Mail className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="text-sm font-medium text-blue-900">Contact Support</div>
            </button>
            <button className="p-4 bg-green-50 rounded-lg text-center hover:bg-green-100 transition-colors">
              <Phone className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-sm font-medium text-green-900">Book Appointment</div>
            </button>
          </div>
        </div>

        {/* Sign Out */}
        <div className="pb-6">
          <button 
            onClick={() => setShowSignOutConfirm(true)}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Sign Out Confirmation Modal */}
      {showSignOutConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogOut className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sign Out</h3>
              <p className="text-gray-600 mb-6">Are you sure you want to sign out of your account?</p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowSignOutConfirm(false)}
                  className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSignOut}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}