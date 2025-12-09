import React from 'react';
import { Shield, Globe, Clock, ArrowRight, CheckCircle, Users, TrendingUp } from 'lucide-react';
import DarkModeToggle from './DarkModeToggle';

interface HomePageProps {
  onShowSignIn: () => void;
  onShowSignUp: () => void;
  onShowAbout?: () => void;
}

export default function HomePage({ onShowSignIn, onShowSignUp, onShowAbout }: HomePageProps) {
  const features = [
    {
      icon: Shield,
      title: 'Secure Transactions',
      description: 'Bank-grade encryption and multi-layer security protect your money and data.',
      emoji: '🔒'
    },
    {
      icon: Globe,
      title: 'Global Payments',
      description: 'Send and receive money worldwide with competitive exchange rates.',
      emoji: '🌍'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer service whenever you need assistance.',
      emoji: '⏰'
    }
  ];

  const stats = [
    { number: '2M+', label: 'Active Customers' },
    { number: '150+', label: 'Countries Served' },
    { number: '99.9%', label: 'Uptime Guarantee' },
    { number: '$50B+', label: 'Transactions Processed' }
  ];

  const services = [
    {
      icon: Users,
      title: 'Personal Banking',
      description: 'Comprehensive banking solutions for individuals and families.',
      features: ['Current & Savings Accounts', 'Debit & Credit Cards', 'Personal Loans', 'Investment Options']
    },
    {
      icon: TrendingUp,
      title: 'Business Banking',
      description: 'Tailored financial services to help your business grow.',
      features: ['Business Accounts', 'Merchant Services', 'Business Loans', 'Cash Management']
    },
    {
      icon: Globe,
      title: 'International Services',
      description: 'Seamless cross-border banking and payment solutions.',
      features: ['Foreign Exchange', 'International Transfers', 'Multi-Currency Accounts', 'Trade Finance']
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-100 dark:border-gray-700 sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">O</span>
              </div>
              <div>
                <span className="font-bold text-xl text-gray-900 dark:text-white">ONE PRO WORLDWIDE</span>
                <div className="text-xs text-gray-600 dark:text-gray-300">BANK</div>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors">Services</a>
              <button onClick={onShowAbout} className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors">About</button>
              <a href="#contact" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors">Contact</a>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-3">
              <DarkModeToggle />
              <button
                onClick={onShowSignIn}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors"
              >
                Login
              </button>
              <button
                onClick={onShowSignUp}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 hover:shadow-lg transform hover:scale-105"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 py-20 lg:py-32 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 transition-colors duration-300">
              One Pro Worldwide
              <span className="block text-blue-600">Bank</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto transition-colors duration-300">
              Global Banking, Simplified
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto transition-colors duration-300">
              Experience the future of banking with secure, fast, and reliable financial services 
              designed for the modern world.
            </p>
            <button
              onClick={onShowSignUp}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition-all duration-200 hover:shadow-xl transform hover:scale-105"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 dark:bg-blue-800 rounded-full opacity-20 animate-pulse transition-colors duration-300"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-300 dark:bg-blue-700 rounded-full opacity-20 animate-pulse delay-1000 transition-colors duration-300"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2 transition-colors duration-300">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-300 font-medium transition-colors duration-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
              Why Choose One Pro Worldwide?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
              We combine cutting-edge technology with personalized service to deliver 
              exceptional banking experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-2xl mb-6 mx-auto transition-colors duration-300">
                  <span className="text-2xl">{feature.emoji}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-center transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
              Comprehensive financial solutions tailored to meet your unique needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-2xl mb-6 transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 transition-colors duration-300">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-gray-600 dark:text-gray-300 text-sm transition-colors duration-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 transition-colors duration-300">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 dark:text-blue-200 mb-8 max-w-2xl mx-auto transition-colors duration-300">
            Join millions of customers who trust One Pro Worldwide Bank for their financial needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onShowSignUp}
              className="px-8 py-4 bg-white dark:bg-gray-100 text-blue-600 dark:text-blue-700 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-200 transition-all duration-200 hover:shadow-lg transform hover:scale-105"
            >
              Open Account Today
            </button>
            <button
              onClick={onShowSignIn}
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-600 dark:hover:bg-gray-100 dark:hover:text-blue-700 transition-all duration-200"
            >
              Existing Customer Login
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">O</span>
                </div>
                <div>
                  <span className="font-bold text-xl">ONE PRO WORLDWIDE</span>
                  <div className="text-sm text-gray-400 dark:text-gray-500 transition-colors duration-300">BANK</div>
                </div>
              </div>
              <p className="text-gray-400 dark:text-gray-500 mb-4 max-w-md transition-colors duration-300">
                Your trusted partner for secure, innovative, and accessible banking solutions worldwide.
              </p>
              <div className="text-sm text-gray-400 dark:text-gray-500 transition-colors duration-300">
                <p>Licensed and regulated by financial authorities</p>
                <p>Member of deposit insurance schemes</p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400 dark:text-gray-500">
                <li><button onClick={onShowAbout} className="hover:text-white dark:hover:text-gray-200 transition-colors">About Us</button></li>
                <li><a href="#services" className="hover:text-white dark:hover:text-gray-200 transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-white dark:hover:text-gray-200 transition-colors">Contact</a></li>
                <li><a href="#careers" className="hover:text-white dark:hover:text-gray-200 transition-colors">Careers</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400 dark:text-gray-500">
                <li><a href="#privacy" className="hover:text-white dark:hover:text-gray-200 transition-colors">Privacy Policy</a></li>
                <li><a href="#terms" className="hover:text-white dark:hover:text-gray-200 transition-colors">Terms of Service</a></li>
                <li><a href="#security" className="hover:text-white dark:hover:text-gray-200 transition-colors">Security</a></li>
                <li><a href="#compliance" className="hover:text-white dark:hover:text-gray-200 transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 dark:border-gray-700 mt-12 pt-8 text-center text-gray-400 dark:text-gray-500 transition-colors duration-300">
            <p>&copy; 2025 One Pro Worldwide Bank. All rights reserved.</p>
            <p className="mt-2 text-sm">
              Banking services provided by One Pro Worldwide Bank, Member FDIC.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}