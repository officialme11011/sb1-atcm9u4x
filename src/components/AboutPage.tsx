import React from 'react';
import { 
  ArrowLeft, 
  Globe, 
  Lightbulb, 
  Handshake, 
  ArrowRightLeft,
  Shield,
  Users,
  TrendingUp,
  Award
} from 'lucide-react';

interface AboutPageProps {
  onNavigate?: (page: string) => void;
}

const features = [
  {
    icon: Globe,
    title: 'Our Mission',
    emoji: '🌍',
    description: 'To democratize global banking by providing secure, accessible, and innovative financial services that connect people and businesses worldwide, regardless of their location or background.'
  },
  {
    icon: Lightbulb,
    title: 'Our Vision',
    emoji: '💡',
    description: 'To become the world\'s most trusted digital bank, leading the transformation of traditional banking through cutting-edge technology and exceptional customer experience.'
  },
  {
    icon: Handshake,
    title: 'Our Values',
    emoji: '🤝',
    description: 'Integrity, innovation, and inclusivity drive everything we do. We believe in transparent practices, continuous improvement, and creating opportunities for all our customers.'
  },
  {
    icon: ArrowRightLeft,
    title: 'Fiat ↔ Crypto Conversions',
    emoji: '💱',
    description: 'Seamlessly bridge traditional and digital currencies with our integrated crypto exchange. Convert between fiat and cryptocurrencies with competitive rates and instant settlements.'
  }
];

const teamMembers = [
  {
    name: 'Sarah Chen',
    position: 'Chief Executive Officer',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Former Goldman Sachs executive with 15+ years in global banking'
  },
  {
    name: 'Michael Rodriguez',
    position: 'Chief Technology Officer',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Tech innovator specializing in fintech and blockchain solutions'
  },
  {
    name: 'Emily Watson',
    position: 'Chief Financial Officer',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Expert in international finance and regulatory compliance'
  },
  {
    name: 'David Kim',
    position: 'Head of Security',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Cybersecurity specialist ensuring world-class protection'
  }
];

const stats = [
  { icon: Users, number: '2M+', label: 'Active Customers' },
  { icon: Globe, number: '150+', label: 'Countries Served' },
  { icon: Shield, number: '99.9%', label: 'Security Uptime' },
  { icon: TrendingUp, number: '$50B+', label: 'Transactions Processed' }
];

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('home');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-100 dark:border-gray-700 p-4 sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex items-center space-x-4">
          <button
            onClick={handleGoBack}
            className="group flex items-center space-x-2 px-4 py-2 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <div className="w-5 h-5 flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-1">
              <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="font-medium text-sm">Back to Home</span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <div>
              <span className="font-bold text-xl text-gray-900 dark:text-white transition-colors duration-300">ONE PRO WORLDWIDE</span>
              <div className="text-xs text-gray-600 dark:text-gray-300 transition-colors duration-300">BANK</div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 py-20 lg:py-32 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 transition-colors duration-300">
              About One Pro Worldwide Bank
            </h1>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                We are a global digital bank committed to secure transactions, worldwide payments, and 24/7 customer support. 
                Our mission is to simplify global banking for everyone. We also provide seamless fiat-to-crypto and crypto-to-fiat 
                conversions, giving our customers full flexibility in the digital economy.
              </p>
            </div>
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
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl transition-colors duration-300">
                    <stat.icon className="w-8 h-8 text-blue-600 dark:text-blue-400 transition-colors duration-300" />
                  </div>
                </div>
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
              What Drives Us
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
              Our core principles and innovative services that set us apart in the digital banking landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-2xl mb-6 mx-auto transition-colors duration-300">
                  <span className="text-3xl">{feature.emoji}</span>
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

      {/* Team Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
              Experienced professionals dedicated to revolutionizing global banking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-3 transition-colors duration-300">
                    {member.position}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed transition-colors duration-300">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
              Awards & Recognition
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
              Industry recognition for our commitment to excellence and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-2xl transition-colors duration-300">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">Best Digital Bank 2024</h3>
              <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Global Banking Excellence Awards</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 rounded-2xl transition-colors duration-300">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">Top Security Rating</h3>
              <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">International Security Institute</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 rounded-2xl transition-colors duration-300">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">Innovation Leader</h3>
              <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">Fintech Innovation Summit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 transition-colors duration-300">
            Ready to Join Us?
          </h2>
          <p className="text-xl text-blue-100 dark:text-blue-200 mb-8 max-w-2xl mx-auto transition-colors duration-300">
            Experience the future of banking with One Pro Worldwide Bank. Join millions of satisfied customers worldwide.
          </p>
          <button
            onClick={handleGoBack}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white dark:bg-gray-100 text-blue-600 dark:text-blue-700 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-200 transition-all duration-200 hover:shadow-lg transform hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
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
                <li><button onClick={handleGoBack} className="hover:text-white dark:hover:text-gray-200 transition-colors">Home</button></li>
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