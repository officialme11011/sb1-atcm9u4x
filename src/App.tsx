import React, { useState } from 'react';
import { supabase } from './lib/supabase'
import HomePage from './components/HomePage';
import SignInPage from './components/SignInPage';
import Header from './components/Header';
import Navigation from './components/Navigation';
import AccountCard from './components/AccountCard';
import QuickActions from './components/QuickActions';
import TransactionList from './components/TransactionList';
import AccountsPage from './components/AccountsPage';
import TransferPage from './components/TransferPage';
import AnalyticsPage from './components/AnalyticsPage';
import SettingsPage from './components/SettingsPage';
import HelpPage from './components/HelpPage';
import CryptoExchangePage from './components/CryptoExchangePage';
import SignUpPage from './components/SignUpPage';
import AdminLoginPage from './components/AdminLoginPage';
import AdminDashboard from './components/AdminDashboard';
import OskoPaymentPage from './components/OskoPaymentPage';
import OskoHistoryPage from './components/OskoHistoryPage';
import PayIDManagementPage from './components/PayIDManagementPage';
import AboutPage from './components/AboutPage';
import { Zap, Send, Clock, User } from 'lucide-react';

type PageType = 'dashboard' | 'accounts' | 'transfers' | 'osko' | 'osko-history' | 'payid-management' | 'crypto' | 'analytics' | 'settings' | 'help' | 'about';

function App() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showHomePage, setShowHomePage] = useState(true);
  const [showAboutPage, setShowAboutPage] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');

  // Check for existing session on app load
  React.useEffect(() => {
    const sessionExists = localStorage.getItem('userSession');
    const storedAdminToken = localStorage.getItem('adminToken');
    const storedAdminUser = localStorage.getItem('adminUser');
    
    if (sessionExists === 'active') {
      setIsSignedIn(true);
    } else if (storedAdminToken && storedAdminUser) {
      setAdminToken(storedAdminToken);
      setAdminUser(JSON.parse(storedAdminUser));
      setIsAdminLoggedIn(true);
    }
  }, []);

  const handleSignOut = () => {
    setIsSignedIn(false);
    setIsAdminLoggedIn(false);
    setAdminToken(null);
    setAdminUser(null);
    setCurrentPage('dashboard');
    setSidebarOpen(false);
    // Clear all stored session data
    localStorage.removeItem('userSession');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    sessionStorage.clear();
    // Clear any other potential storage
    localStorage.clear();
  };

  const handleSignIn = () => {
    setIsSignedIn(true);
    setShowSignUp(false);
    setShowHomePage(false);
    setShowAdminLogin(false);
    // Store session data if needed
    localStorage.setItem('userSession', 'active');
  };

  const handleShowSignUp = () => {
    setShowSignUp(true);
    setShowHomePage(false);
    setShowAdminLogin(false);
  };

  const handleBackToSignIn = () => {
    setShowSignUp(false);
    setShowHomePage(false);
    setShowAdminLogin(false);
  };

  const handleShowSignIn = () => {
    setShowHomePage(false);
    setShowAboutPage(false);
    setShowSignUp(false);
    setShowAdminLogin(false);
  };

  const handleBackToHome = () => {
    setShowHomePage(true);
    setShowAboutPage(false);
    setShowSignUp(false);
    setShowAdminLogin(false);
  };

  const handleSignUp = () => {
    setIsSignedIn(true);
    setShowSignUp(false);
    setShowHomePage(false);
    setShowAboutPage(false);
    setShowAdminLogin(false);
    // Store session data
    localStorage.setItem('userSession', 'active');
  };

  const handleShowAdminLogin = () => {
    setShowAdminLogin(true);
    setShowAboutPage(false);
    setShowSignUp(false);
    setShowHomePage(false);
  };

  const handleAdminLogin = (token: string, admin: any) => {
    setAdminToken(token);
    setAdminUser(admin);
    setIsAdminLoggedIn(true);
    setShowAdminLogin(false);
    setShowAboutPage(false);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setAdminToken(null);
    setAdminUser(null);
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  };

  const handleShowAbout = () => {
    setShowAboutPage(true);
    setShowHomePage(false);
  };

  // Show admin dashboard if admin is logged in
  if (isAdminLoggedIn && adminToken && adminUser) {
    return (
      <AdminDashboard 
        onLogout={handleAdminLogout}
        adminToken={adminToken}
        adminUser={adminUser}
      />
    );
  }

  // Show admin login page
  if (showAdminLogin) {
    return (
      <AdminLoginPage 
        onAdminLogin={handleAdminLogin}
        onBackToUser={handleBackToSignIn}
      />
    );
  }

  // Show about page
  if (showAboutPage) {
    return (
      <AboutPage 
        onNavigate={(page) => page === 'home' ? handleBackToHome() : setCurrentPage(page as PageType)}
      />
    );
  }

  // Show homepage if not signed in and no other page is active
  if (!isSignedIn && showHomePage) {
    return (
      <HomePage 
        onShowSignIn={handleShowSignIn} onShowAbout={handleShowAbout}
        onShowSignUp={handleShowSignUp}
      />
    );
  }

  // Show sign-in page if not authenticated
  if (!isSignedIn) {
    if (showSignUp) {
      return (
        <SignUpPage 
          onSignUp={handleSignUp} 
          onBackToSignIn={handleBackToSignIn}
          onBackToHome={handleBackToHome}
        />
      );
    }
    return (
      <SignInPage 
        onSignIn={handleSignIn}
        onShowSignUp={handleShowSignUp}
        onShowAdminLogin={handleShowAdminLogin}
        onBackToHome={handleBackToHome}
      />
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'accounts':
        return <AccountsPage onNavigate={setCurrentPage} />;
      case 'transfers':
        return <TransferPage onNavigate={setCurrentPage} onSignOut={handleSignOut} />;
      case 'osko':
        return <OskoPaymentPage onNavigate={setCurrentPage} />;
      case 'osko-history':
        return <OskoHistoryPage onNavigate={setCurrentPage} />;
      case 'payid-management':
        return <PayIDManagementPage onNavigate={setCurrentPage} />;
      case 'crypto':
        return <CryptoExchangePage onNavigate={setCurrentPage} />;
      case 'analytics':
        return <AnalyticsPage onNavigate={setCurrentPage} />;
      case 'settings':
        return <SettingsPage onSignOut={handleSignOut} onNavigate={setCurrentPage} />;
      case 'help':
        return <HelpPage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage onNavigate={(page) => page === 'home' ? handleBackToHome() : setCurrentPage(page as PageType)} />;
      default:
        return <DashboardPage />;
    }
  };

  const DashboardPage = () => (
    <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Welcome Section with Profile */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Hello Thien 👋
            </h1>
            <p className="text-gray-600">
              Here's your financial overview for today
            </p>
          </div>
        </div>
      </div>

      {/* Account Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <AccountCard
          title="Current Account"
          accountNumber="12345678"
          balance={6690.40}
          change={0.00}
          changeType="increase"
          currency="AUD"
          isPrimary={true}
        />
        <AccountCard
          title="Savings Account"
          accountNumber="87654321"
          balance={0.00}
          change={0.00}
          changeType="increase"
          currency="AUD"
        />
      </div>

      {/* Quick Actions */}
      {/* Banking Services Section */}
      <div className="mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Our Banking Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Personal Banking */}
            {/* Business Banking */}
            <div className="text-center">
              <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg mb-4 flex items-center justify-center">
                <img 
                  src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400" 
                  alt="Business Banking Services" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Business Banking</h3>
              <p className="text-sm text-gray-600">Professional banking services to help your business grow and succeed</p>
            </div>
            
            {/* Investment Services */}
            <div className="text-center">
              <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg mb-4 flex items-center justify-center">
                <img 
                  src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=400" 
                  alt="Investment Services" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Investment Services</h3>
              <p className="text-sm text-gray-600">Professional investment advice and portfolio management services</p>
            </div>
          </div>
        </div>
      </div>

          {/* Osko Quick Access */}
          <div className="mb-8">
            <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl shadow-sm p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold mb-2">Osko Instant Payments</h2>
                  <p className="text-orange-100">Send money instantly with PayID - available 24/7</p>
                </div>
              </div>
            </div>
          </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          {/* Credit Score Card */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-sm p-6 text-white">
            <h3 className="text-lg font-semibold mb-2">Credit Score</h3>
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <div className="text-3xl font-bold mb-1">742</div>
                <div className="text-blue-200 text-sm">Excellent</div>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-blue-300 flex items-center justify-center">
                <span className="text-xl font-bold">A+</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-600 rounded-lg">
              <p className="text-sm text-blue-100">
                Your credit score improved by 12 points this month. Keep up the good work!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Investment Summary */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Investment Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 mb-1">$0</div>
            <div className="text-sm text-blue-800">Total Value</div>
            <div className="text-xs text-green-600 mt-1">+2.4% today</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600 mb-1">+A$0</div>
            <div className="text-sm text-purple-800">Monthly Gain</div>
            <div className="text-xs text-green-600 mt-1">+1.9% this month</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600 mb-1">12</div>
            <div className="text-sm text-orange-800">Holdings</div>
            <div className="text-xs text-gray-600 mt-1">Diversified</div>
          </div>
        </div>
      </div>

    </main>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'dashboard' && (
        <>
          <Header 
            onMenuToggle={() => setSidebarOpen(true)} 
            onSignOut={handleSignOut}
          />
          <div className="flex">
            <Navigation 
              isOpen={sidebarOpen} 
              onClose={() => setSidebarOpen(false)}
              onNavigate={setCurrentPage}
              currentPage={currentPage}
            />
            {renderPage()}
          </div>
        </>
      )}
      
      {currentPage !== 'dashboard' && renderPage()}
    </div>
  );
}

export default App;