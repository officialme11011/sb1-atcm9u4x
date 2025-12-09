import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Send, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  User,
  Mail,
  Phone,
  Building,
  Shield,
  Zap,
  DollarSign,
  Eye,
  EyeOff
} from 'lucide-react';

interface OskoPaymentPageProps {
  onNavigate?: (page: string) => void;
}

interface PaymentLimits {
  dailyLimit: number;
  dailySpent: number;
  dailyRemaining: number;
  monthlyLimit: number;
  monthlySpent: number;
  perTransactionLimit: number;
}

interface PaymentState {
  status: 'idle' | 'processing' | 'success' | 'error';
  transactionId?: string;
  nppTransactionId?: string;
  message?: string;
  estimatedCompletion?: string;
}

export default function OskoPaymentPage({ onNavigate }: OskoPaymentPageProps) {
  const [amount, setAmount] = useState('');
  const [receiverPayId, setReceiverPayId] = useState('');
  const [payIdType, setPayIdType] = useState<'email' | 'phone' | 'abn'>('email');
  const [reference, setReference] = useState('');
  const [description, setDescription] = useState('');
  const [showLimits, setShowLimits] = useState(false);
  const [paymentState, setPaymentState] = useState<PaymentState>({ status: 'idle' });
  const [limits, setLimits] = useState<PaymentLimits | null>(null);
  const [recentPayIds, setRecentPayIds] = useState<string[]>([]);

  // Mock data for demonstration
  useEffect(() => {
    setLimits({
      dailyLimit: 10000,
      dailySpent: 0,
      dailyRemaining: 10000,
      monthlyLimit: 100000,
      monthlySpent: 0,
      perTransactionLimit: 10000
    });
    
    setRecentPayIds([
      'john.doe@email.com',
      '+61412345678',
      'jane.smith@email.com'
    ]);
  }, []);

  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const validatePayId = (payid: string, type: string): boolean => {
    switch (type) {
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payid);
      case 'phone':
        return /^(\+61|0)[2-9]\d{8}$/.test(payid.replace(/\s/g, ''));
      case 'abn':
        return /^\d{11}$/.test(payid.replace(/\s/g, ''));
      default:
        return false;
    }
  };

  const handleSendPayment = async () => {
    if (!amount || !receiverPayId) {
      alert('Please fill in all required fields');
      return;
    }

    const amountNum = parseFloat(amount);
    if (amountNum <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (!validatePayId(receiverPayId, payIdType)) {
      alert(`Please enter a valid ${payIdType}`);
      return;
    }

    if (limits && amountNum > limits.perTransactionLimit) {
      alert(`Amount exceeds per-transaction limit of $${limits.perTransactionLimit.toLocaleString()}`);
      return;
    }

    if (limits && amountNum > limits.dailyRemaining) {
      alert(`Amount exceeds daily remaining limit of $${limits.dailyRemaining.toLocaleString()}`);
      return;
    }

    setPaymentState({ status: 'processing' });

    // Check if Supabase environment variables are configured
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseAnonKey) {
      setPaymentState({
        status: 'error',
        message: 'Supabase configuration is missing. Please check your environment variables.'
      });
      return;
    }
    try {
      // Mock API call - in production, this would call your Osko API
      const response = await fetch(`${supabaseUrl}/functions/v1/osko-initiate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify({
          amount: amountNum,
          receiverPayId,
          receiverPayIdType: payIdType,
          reference,
          description,
          senderAccountNumber: '12345678',
          senderBsb: '123456'
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Payment failed');
      }

      setPaymentState({
        status: 'success',
        transactionId: data.transactionId,
        nppTransactionId: data.nppTransactionId,
        message: 'Payment initiated successfully',
        estimatedCompletion: data.estimatedCompletion
      });

      // Update limits
      if (limits) {
        setLimits({
          ...limits,
          dailySpent: limits.dailySpent + amountNum,
          dailyRemaining: limits.dailyRemaining - amountNum,
          monthlySpent: limits.monthlySpent + amountNum
        });
      }

      // Add to recent PayIDs if not already there
      if (!recentPayIds.includes(receiverPayId)) {
        setRecentPayIds([receiverPayId, ...recentPayIds.slice(0, 4)]);
      }

      // Reset form after 3 seconds
      setTimeout(() => {
        setAmount('');
        setReceiverPayId('');
        setReference('');
        setDescription('');
        setPaymentState({ status: 'idle' });
      }, 3000);

    } catch (error) {
      setPaymentState({
        status: 'error',
        message: error instanceof Error ? error.message : 'Payment failed'
      });
    }
  };

  const getPayIdIcon = (type: string) => {
    switch (type) {
      case 'email': return Mail;
      case 'phone': return Phone;
      case 'abn': return Building;
      default: return User;
    }
  };

  const getPayIdPlaceholder = (type: string) => {
    switch (type) {
      case 'email': return 'john.doe@email.com';
      case 'phone': return '+61412345678';
      case 'abn': return '12345678901';
      default: return '';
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
          <div className="flex-1">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Osko Payment</h1>
                <p className="text-gray-600 mt-1">Send money instantly with PayID</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Limits Banner */}
      {limits && (
        <div className="p-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-blue-900">Daily Limit</h3>
                  <p className="text-sm text-blue-700">
                    ${limits.dailyRemaining.toLocaleString()} remaining of ${limits.dailyLimit.toLocaleString()}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowLimits(!showLimits)}
                className="p-2 rounded-lg hover:bg-blue-100 transition-colors"
              >
                {showLimits ? <EyeOff className="w-5 h-5 text-blue-600" /> : <Eye className="w-5 h-5 text-blue-600" />}
              </button>
            </div>
            
            {showLimits && (
              <div className="mt-4 pt-4 border-t border-blue-200 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-blue-700">Per Transaction:</span>
                  <span className="font-semibold text-blue-900 ml-2">
                    ${limits.perTransactionLimit.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-blue-700">Monthly Spent:</span>
                  <span className="font-semibold text-blue-900 ml-2">
                    ${limits.monthlySpent.toLocaleString()}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Payment Form */}
      <div className="px-4 space-y-6">
        {/* Amount */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-3">Amount</label>
          <div className="relative">
            <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-3xl font-bold border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="0.00"
              step="0.01"
              min="0.01"
              max={limits?.perTransactionLimit || 10000}
            />
          </div>
          <div className="flex space-x-2 mt-3">
            {['50', '100', '500', '1000'].map((preset) => (
              <button
                key={preset}
                onClick={() => setAmount(preset)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
              >
                ${preset}
              </button>
            ))}
          </div>
        </div>

        {/* PayID Selection */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-3">Send to PayID</label>
          
          {/* PayID Type Selector */}
          <div className="flex space-x-2 mb-4">
            {[
              { type: 'email', label: 'Email', icon: Mail },
              { type: 'phone', label: 'Phone', icon: Phone },
              { type: 'abn', label: 'ABN', icon: Building }
            ].map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                onClick={() => setPayIdType(type as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all ${
                  payIdType === type
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>

          {/* PayID Input */}
          <div className="relative">
            {React.createElement(getPayIdIcon(payIdType), {
              className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
            })}
            <input
              type="text"
              value={receiverPayId}
              onChange={(e) => setReceiverPayId(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder={getPayIdPlaceholder(payIdType)}
            />
          </div>

          {/* Recent PayIDs */}
          {recentPayIds.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Recent</p>
              <div className="space-y-2">
                {recentPayIds.slice(0, 3).map((payid, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setReceiverPayId(payid);
                      // Auto-detect PayID type
                      if (payid.includes('@')) setPayIdType('email');
                      else if (payid.startsWith('+') || payid.startsWith('0')) setPayIdType('phone');
                      else if (payid.length === 11) setPayIdType('abn');
                    }}
                    className="w-full p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="font-medium text-gray-900">{payid}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Reference and Description */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Reference</label>
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="Payment reference"
              maxLength={18}
            />
            <p className="text-xs text-gray-500 mt-1">Will appear on recipient's statement</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="What's this payment for?"
              maxLength={280}
            />
          </div>
        </div>

        {/* Payment Status */}
        {paymentState.status !== 'idle' && (
          <div className={`rounded-xl p-6 border-2 ${
            paymentState.status === 'processing' ? 'bg-blue-50 border-blue-200' :
            paymentState.status === 'success' ? 'bg-green-50 border-green-200' :
            'bg-red-50 border-red-200'
          }`}>
            <div className="flex items-center space-x-3">
              {paymentState.status === 'processing' && (
                <>
                  <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <div>
                    <h3 className="font-semibold text-blue-900">Processing Payment</h3>
                    <p className="text-sm text-blue-700">Your Osko payment is being processed...</p>
                  </div>
                </>
              )}
              
              {paymentState.status === 'success' && (
                <>
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-900">Payment Sent</h3>
                    <p className="text-sm text-green-700">{paymentState.message}</p>
                    {paymentState.nppTransactionId && (
                      <p className="text-xs text-green-600 mt-1">
                        Transaction ID: {paymentState.nppTransactionId}
                      </p>
                    )}
                  </div>
                </>
              )}
              
              {paymentState.status === 'error' && (
                <>
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                  <div>
                    <h3 className="font-semibold text-red-900">Payment Failed</h3>
                    <p className="text-sm text-red-700">{paymentState.message}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Send Button */}
        <button
          onClick={handleSendPayment}
          disabled={paymentState.status === 'processing' || !amount || !receiverPayId}
          className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
            paymentState.status === 'processing' || !amount || !receiverPayId
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-orange-600 hover:bg-orange-700 text-white hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          <Send className="w-5 h-5" />
          <span>
            {paymentState.status === 'processing' ? 'Processing...' : 'Send Osko Payment'}
          </span>
        </button>

        {/* Security Notice */}
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-gray-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">Secure & Instant</h4>
              <p className="text-xs text-gray-600 mt-1">
                Osko payments are processed instantly through Australia's New Payments Platform (NPP) 
                with bank-grade security and fraud protection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}