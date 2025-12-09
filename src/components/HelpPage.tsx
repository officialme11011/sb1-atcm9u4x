import React, { useState } from 'react';
import { 
  Search, 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  Shield,
  CreditCard,
  Smartphone,
  AlertTriangle,
  ArrowLeft
} from 'lucide-react';

interface HelpPageProps {
  onNavigate?: (page: string) => void;
}

const faqData = [
  {
    category: 'Account Management',
    icon: HelpCircle,
    questions: [
      {
        q: 'How do I reset my password?',
        a: 'You can reset your password by clicking "Forgot Password" on the login screen, or through the Security Centre in Settings.'
      },
      {
        q: 'How do I update my personal information?',
        a: 'Go to Settings > Personal Information to update your details. Some changes may require verification.'
      },
      {
        q: 'Can I change my account type?',
        a: 'Yes, you can upgrade or change your account type by contacting us or visiting a branch.'
      }
    ]
  },
  {
    category: 'Security',
    icon: Shield,
    questions: [
      {
        q: 'How do I enable biometric login?',
        a: 'Go to Settings > Security > Biometric Login and follow the setup instructions for Touch ID or Face ID.'
      },
      {
        q: 'What should I do if I suspect fraud?',
        a: 'Contact us immediately on our fraud hotline: 1-800-ONE-NETLIFY. We\'ll help secure your account right away.'
      },
      {
        q: 'How secure is mobile banking?',
        a: 'We use bank-grade encryption and multiple security layers to protect your data and transactions.'
      }
    ]
  },
  {
    category: 'Payments & Transfers',
    icon: CreditCard,
    questions: [
      {
        q: 'What are the transfer limits?',
        a: 'Daily transfer limits vary by account type. Check your account details or contact us for specific limits.'
      },
      {
        q: 'How long do transfers take?',
        a: 'Internal transfers are instant. External transfers typically take 1-2 business days.'
      },
      {
        q: 'Can I cancel a transfer?',
        a: 'You can cancel scheduled transfers before they\'re processed. Contact us immediately for urgent cancellations.'
      }
    ]
  }
];

export default function HelpPage({ onNavigate }: HelpPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const contactOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      desc: 'Chat with our support team',
      availability: 'Available 24/7',
      color: 'bg-blue-500'
    },
    {
      icon: Phone,
      title: 'Call Us',
      desc: '1-800-ONE-NETLIFY',
      availability: 'Mon-Sun 8am-8pm',
      color: 'bg-green-500'
    },
    {
      icon: Mail,
      title: 'Email Support',
      desc: 'support@oneprollc.com',
      availability: 'Response within 24hrs',
      color: 'bg-purple-500'
    },
    {
      icon: MapPin,
      title: 'Find a Branch',
      desc: 'Visit us in person',
      availability: 'Branch locator',
      color: 'bg-orange-500'
    }
  ];

  const emergencyContacts = [
    { title: 'Lost/Stolen Cards', number: '1-800-WORLDWIDE-CARD', available: '24/7' },
    { title: 'Fraud Reporting', number: '1-800-WORLDWIDE-FRAUD', available: '24/7' },
    { title: 'Technical Support', number: '1-800-WORLDWIDE-TECH', available: 'Mon-Sun 8am-8pm' }
  ];

  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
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
            <h1 className="text-2xl font-bold text-gray-900">Help & Support</h1>
            <p className="text-gray-600 mt-1">We're here to help you 24/7</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for help..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
      </div>

      {/* Emergency Alert */}
      <div className="px-4 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900">Emergency?</h3>
              <p className="text-sm text-red-800 mt-1">
                If you've lost your card or suspect fraud, call us immediately on <strong>1-800-ONE-CARD</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Options */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h2>
        <div className="grid grid-cols-2 gap-4">
          {contactOptions.map((option, index) => (
            <button
              key={index}
              className="bg-white p-4 rounded-xl border border-gray-200 hover:shadow-md transition-all text-left"
            >
              <div className={`w-10 h-10 ${option.color} rounded-lg flex items-center justify-center mb-3`}>
                <option.icon className="w-5 h-5 text-white" />
              </div>
              <div className="font-semibold text-gray-900 mb-1">{option.title}</div>
              <div className="text-sm text-gray-600 mb-1">{option.desc}</div>
              <div className="text-xs text-gray-500">{option.availability}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contacts</h2>
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className="p-4">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium text-gray-900">{contact.title}</div>
                  <div className="text-sm text-gray-600">{contact.available}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-red-600">{contact.number}</div>
                  <button className="text-sm text-red-600 hover:text-red-700">Call Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="px-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqData.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => setSelectedCategory(selectedCategory === category.category ? null : category.category)}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <category.icon className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="font-semibold text-gray-900">{category.category}</span>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                  selectedCategory === category.category ? 'rotate-180' : ''
                }`} />
              </button>
              
              {selectedCategory === category.category && (
                <div className="border-t border-gray-100">
                  {category.questions.map((faq, faqIndex) => (
                    <div key={faqIndex} className="border-b border-gray-100 last:border-b-0">
                      <button
                        onClick={() => setExpandedFAQ(expandedFAQ === `${categoryIndex}-${faqIndex}` ? null : `${categoryIndex}-${faqIndex}`)}
                        className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-gray-900">{faq.q}</span>
                          <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${
                            expandedFAQ === `${categoryIndex}-${faqIndex}` ? 'rotate-90' : ''
                          }`} />
                        </div>
                      </button>
                      {expandedFAQ === `${categoryIndex}-${faqIndex}` && (
                        <div className="px-4 pb-4">
                          <p className="text-gray-600">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Additional Resources */}
      <div className="px-4 mt-6 pb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Resources</h2>
        <div className="space-y-3">
          <button className="w-full bg-white p-4 rounded-xl border border-gray-200 flex items-center justify-between hover:shadow-md transition-all">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Smartphone className="w-5 h-5 text-blue-600" />
              </div>
              <span className="font-medium text-gray-900">App Tutorial</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          
          <button className="w-full bg-white p-4 rounded-xl border border-gray-200 flex items-center justify-between hover:shadow-md transition-all">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <HelpCircle className="w-5 h-5 text-green-600" />
              </div>
              <span className="font-medium text-gray-900">User Guide</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
}