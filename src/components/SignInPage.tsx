import React, { useState } from 'react';
import { 
  Eye, 
  EyeOff, 
  Fingerprint, 
  Smartphone, 
  Shield, 
  Lock,
  User,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

interface SignInPageProps {
  onSignIn: () => void;
  onShowSignUp: () => void;
  onShowAdminLogin?: () => void;
  onBackToHome?: () => void;
}

export default function SignInPage({ onSignIn, onShowSignUp, onShowAdminLogin, onBackToHome }: SignInPageProps) {
  const [step, setStep] = useState<'username' | 'password' | 'biometric'>('username');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [biometricAvailable] = useState(true);
  const [showSupportEmail, setShowSupportEmail] = useState(false);

  // Approved credentials
  const VALID_USERNAME = 'vivieninvest2023';
  const VALID_PASSWORD = 'vivieninvest2023@gmail.com';

  const handleUsernameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      if (username.trim() === VALID_USERNAME) {
        setError('');
        setStep('password');
      } else {
        setError('Username not recognized. Please check and try again.');
      }
    } else {
      setError('Please enter your username');
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Clear any existing sessions before new login
    localStorage.clear();
    sessionStorage.clear();
    
    if (password.length >= 6) {
      if (password === VALID_PASSWORD) {
        setIsLoading(true);
        setError('');
        // Simulate authentication
        setTimeout(() => {
          setIsLoading(false);
          onSignIn();
        }, 1500);
      } else {
        setError('Incorrect password. Please try again.');
      }
    } else {
      setError('Password must be at least 6 characters');
    }
  };

  const handleBiometricAuth = () => {
    setIsLoading(true);
    // Clear any existing sessions before new login
    localStorage.clear();
    sessionStorage.clear();
    
    // Simulate biometric authentication - only works if username is correct
    setTimeout(() => {
      setIsLoading(false);
      if (username === VALID_USERNAME) {
        onSignIn();
      } else {
        setError('Biometric authentication failed. Please use password.');
        setStep('password');
      }
    }, 2000);
  };

  const resetToUsername = () => {
    setStep('username');
    setPassword('');
    setError('');
  };

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      >
        <div className="absolute inset-0 bg-blue-900/70 backdrop-blur-sm"></div>
      </div>
      
      {/* Header */}
      <div className="relative flex-shrink-0 p-6 text-center z-10">
        {/* Go Back Button */}
        <div className="absolute top-6 left-6">
          <button
            onClick={onBackToHome}
            className="group flex items-center space-x-2 px-4 py-2 bg-white/90 hover:bg-white backdrop-blur-md text-gray-700 hover:text-gray-900 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <div className="w-5 h-5 flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <span className="font-medium text-sm">Back to Home</span>
            {/* Hover gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
          </button>
        </div>
        
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-blue-600 font-bold text-xl">O</span>
          </div>
          <span className="text-white font-bold text-2xl">ONE PRO WORLDWIDE</span>
        </div>
        <p className="text-blue-100 text-sm">Secure mobile banking for Travelers</p>
      </div>

      {/* Main Content */}
      <div className="relative flex-1 flex items-center justify-center p-6 z-10">
        <div className="w-full max-w-md">
          {/* Sign In Form */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 space-y-6 border border-white/20">
            {/* Progress Indicator */}
            <div className="flex items-center space-x-2 mb-6">
              <div className={`w-3 h-3 rounded-full ${step === 'username' ? 'bg-blue-600' : 'bg-green-500'}`}></div>
              <div className={`flex-1 h-1 rounded ${step === 'password' || step === 'biometric' ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
              <div className={`w-3 h-3 rounded-full ${step === 'biometric' ? 'bg-blue-600' : step === 'password' ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            </div>

            {/* Username Step */}
            {step === 'username' && (
              <form onSubmit={handleUsernameSubmit} className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome back</h2>
                  <p className="text-gray-600">Enter your username to continue</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Enter your username"
                        autoComplete="username"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center space-x-2 text-blue-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-colors"
                  >
                    Continue
                  </button>
                </div>
              </form>
            )}

            {/* Password Step */}
            {step === 'password' && (
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div>
                  <button
                    type="button"
                    onClick={resetToUsername}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-2"
                  >
                    ← Change username
                  </button>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Hi Chok Lan</h2>
                  <p className="text-gray-600">Enter your password to sign in</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-600">Remember me</span>
                    </label>
                    <button
                      type="button"
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {error && (
                    <div className="flex items-center space-x-2 text-blue-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Signing in...</span>
                      </>
                    ) : (
                      <span>Sign In</span>
                    )}
                  </button>

                  {/* Biometric Option */}
                  {biometricAvailable && (
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">or</span>
                      </div>
                    </div>
                  )}

                  {biometricAvailable && (
                    <button
                      type="button"
                      onClick={() => setStep('biometric')}
                      className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                    >
                      <Fingerprint className="w-5 h-5" />
                      <span>Use Biometric</span>
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* Biometric Step */}
            {step === 'biometric' && (
              <div className="text-center space-y-6">
                <div>
                  <button
                    type="button"
                    onClick={() => setStep('password')}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-4"
                  >
                    ← Use password instead
                  </button>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Biometric Authentication</h2>
                  <p className="text-gray-600">Use your fingerprint or face to sign in</p>
                </div>

                <div className="flex justify-center">
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isLoading ? 'bg-blue-100 animate-pulse' : 'bg-gray-100 hover:bg-gray-200'
                  }`}>
                    <Fingerprint className={`w-12 h-12 transition-colors ${
                      isLoading ? 'text-blue-600' : 'text-gray-600'
                    }`} />
                  </div>
                </div>

                {isLoading ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2 text-blue-600">
                      <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      <span className="font-medium">Authenticating...</span>
                    </div>
                    <p className="text-sm text-gray-500">Please complete biometric verification</p>
                  </div>
                ) : (
                  <button
                    onClick={handleBiometricAuth}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-colors"
                  >
                    Authenticate with Biometric
                  </button>
                )}

                {error && (
                  <div className="flex items-center justify-center space-x-2 text-blue-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-6 text-center">
            <div className="flex items-center justify-center space-x-4 text-blue-100 text-sm">
              <div className="flex items-center space-x-1">
                <Shield className="w-4 h-4" />
                <span>Secure</span>
              </div>
              <div className="flex items-center space-x-1">
                <Lock className="w-4 h-4" />
                <span>Encrypted</span>
              </div>
              <div className="flex items-center space-x-1">
                <CheckCircle className="w-4 h-4" />
                <span>Protected</span>
              </div>
            </div>
            <button 
              onClick={onShowSignUp}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors mt-4"
            >
              Create an Account
            </button>
            {onShowAdminLogin && (
              <button 
                onClick={onShowAdminLogin}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors mt-2 ml-4"
              >
                Admin Access
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Banking Features Strip */}
      <div className="relative flex-shrink-0 bg-white/15 backdrop-blur-md border-t border-white/30 p-4 z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=200" 
                  alt="Professional Banking" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-white font-medium text-sm">Professional Service</div>
                <div className="text-blue-200 text-xs">Expert financial guidance</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=200" 
                  alt="Investment Solutions" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-white font-medium text-sm">Investment Solutions</div>
                <div className="text-blue-200 text-xs">Grow your wealth securely</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=200" 
                  alt="Global Banking" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-white font-medium text-sm">Global Banking</div>
                <div className="text-blue-200 text-xs">Worldwide accessibility</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="relative flex-shrink-0 p-6 text-center z-10">
        <div className="space-y-2">
          <button 
            onClick={() => setShowSupportEmail(!showSupportEmail)}
            className="text-blue-100 hover:text-white text-sm font-medium"
          >
            Need help?
          </button>
          {showSupportEmail && (
            <div className="mt-2 p-3 bg-blue-900/80 backdrop-blur-md rounded-lg border border-blue-600/50">
              <p className="text-blue-100 text-sm mb-1">Contact Support:</p>
              <a 
                href="mailto:support@oneprollc.com"
                className="text-white font-medium text-sm hover:underline"
              >
                support@oneprollc.com
              </a>
            </div>
          )}
          <div className="flex items-center justify-center space-x-4 text-blue-200 text-xs">
            <span>Call: 1-800-ONE-WORLDWIDE</span>
            <span>•</span>
            <span>Available 24/7</span>
          </div>
        </div>
      </div>
    </div>
  );
}