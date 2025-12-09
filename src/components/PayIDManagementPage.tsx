import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  Mail, 
  Phone, 
  Building, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  Eye,
  EyeOff,
  Trash2,
  Edit,
  Shield
} from 'lucide-react';

interface PayIDManagementPageProps {
  onNavigate?: (page: string) => void;
}

interface PayID {
  id: string;
  payid: string;
  payidType: 'email' | 'phone' | 'abn';
  accountNumber: string;
  bsb: string;
  accountName: string;
  isActive: boolean;
  isVerified: boolean;
  verificationCode?: string;
  verificationExpiresAt?: string;
  createdAt: string;
}

export default function PayIDManagementPage({ onNavigate }: PayIDManagementPageProps) {
  const [payids, setPayids] = useState<PayID[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [selectedPayId, setSelectedPayId] = useState<PayID | null>(null);
  const [verificationCode, setVerificationCode] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    payid: '',
    payidType: 'email' as 'email' | 'phone' | 'abn',
    accountNumber: '12345678',
    bsb: '123456',
    accountName: 'Chok Lan Thien'
  });

  // Mock data for demonstration
  useEffect(() => {
    loadPayIds();
  }, []);

  const loadPayIds = async () => {
    setLoading(true);
    
    // Mock API call - in production, this would call your PayID management API
    setTimeout(() => {
      const mockPayIds: PayID[] = [
        {
          id: '1',
          payid: 'vivieninvest2023@gmail.com',
          payidType: 'email',
          accountNumber: '12345678',
          bsb: '123456',
          accountName: 'Chok Lan Thien',
          isActive: true,
          isVerified: true,
          createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '2',
          payid: '+61412345678',
          payidType: 'phone',
          accountNumber: '12345678',
          bsb: '123456',
          accountName: 'Chok Lan Thien',
          isActive: true,
          isVerified: false,
          verificationCode: 'ABC123',
          verificationExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      
      setPayids(mockPayIds);
      setLoading(false);
    }, 1000);
  };

  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const getPayIdIcon = (type: string) => {
    switch (type) {
      case 'email': return Mail;
      case 'phone': return Phone;
      case 'abn': return Building;
      default: return Mail;
    }
  };

  const getPayIdPlaceholder = (type: string) => {
    switch (type) {
      case 'email': return 'your.email@example.com';
      case 'phone': return '+61412345678';
      case 'abn': return '12345678901';
      default: return '';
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

  const handleAddPayId = async () => {
    if (!formData.payid || !validatePayId(formData.payid, formData.payidType)) {
      alert(`Please enter a valid ${formData.payidType}`);
      return;
    }

    // Check if PayID already exists
    const exists = payids.some(p => p.payid === formData.payid && p.payidType === formData.payidType);
    if (exists) {
      alert('This PayID is already registered');
      return;
    }

    setLoading(true);

    // Mock API call
    setTimeout(() => {
      const newPayId: PayID = {
        id: Date.now().toString(),
        payid: formData.payid,
        payidType: formData.payidType,
        accountNumber: formData.accountNumber,
        bsb: formData.bsb,
        accountName: formData.accountName,
        isActive: true,
        isVerified: formData.payidType === 'abn', // ABN doesn't need verification in this mock
        verificationCode: formData.payidType !== 'abn' ? 'ABC123' : undefined,
        verificationExpiresAt: formData.payidType !== 'abn' ? 
          new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() : undefined,
        createdAt: new Date().toISOString()
      };

      setPayids([newPayId, ...payids]);
      setShowAddForm(false);
      setFormData({
        payid: '',
        payidType: 'email',
        accountNumber: '12345678',
        bsb: '123456',
        accountName: 'Chok Lan Thien'
      });
      setLoading(false);

      if (formData.payidType !== 'abn') {
        alert(`Verification code sent to ${formData.payid}`);
      }
    }, 1000);
  };

  const handleVerifyPayId = async () => {
    if (!selectedPayId || !verificationCode) {
      alert('Please enter the verification code');
      return;
    }

    if (verificationCode !== selectedPayId.verificationCode) {
      alert('Invalid verification code');
      return;
    }

    setLoading(true);

    // Mock API call
    setTimeout(() => {
      setPayids(payids.map(p => 
        p.id === selectedPayId.id 
          ? { ...p, isVerified: true, verificationCode: undefined, verificationExpiresAt: undefined }
          : p
      ));
      
      setShowVerificationModal(false);
      setSelectedPayId(null);
      setVerificationCode('');
      setLoading(false);
      
      alert('PayID verified successfully!');
    }, 1000);
  };

  const handleToggleActive = async (payidId: string) => {
    setLoading(true);

    // Mock API call
    setTimeout(() => {
      setPayids(payids.map(p => 
        p.id === payidId ? { ...p, isActive: !p.isActive } : p
      ));
      setLoading(false);
    }, 500);
  };

  const handleDeletePayId = async (payidId: string) => {
    if (!confirm('Are you sure you want to remove this PayID?')) {
      return;
    }

    setLoading(true);

    // Mock API call
    setTimeout(() => {
      setPayids(payids.filter(p => p.id !== payidId));
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleGoBack}
              className="p-2 rounded-lg hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">PayID Management</h1>
              <p className="text-gray-600 mt-1">Manage your PayID registrations</p>
            </div>
          </div>
          
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add PayID</span>
          </button>
        </div>
      </div>

      {/* Info Banner */}
      <div className="p-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900">About PayID</h3>
              <p className="text-sm text-blue-800 mt-1">
                PayID lets you use your email, phone number, or ABN instead of BSB and account numbers 
                to receive payments. It's secure, convenient, and works with all Australian banks.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* PayID List */}
      <div className="px-4">
        {loading && payids.length === 0 ? (
          <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
            <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading PayIDs...</p>
          </div>
        ) : payids.length === 0 ? (
          <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
            <Mail className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No PayIDs registered</h3>
            <p className="text-gray-600 mb-4">Add your first PayID to start receiving instant payments</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
            >
              Add PayID
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {payids.map((payid) => {
              const IconComponent = getPayIdIcon(payid.payidType);
              
              return (
                <div key={payid.id} className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        payid.payidType === 'email' ? 'bg-blue-100' :
                        payid.payidType === 'phone' ? 'bg-green-100' :
                        'bg-purple-100'
                      }`}>
                        <IconComponent className={`w-5 h-5 ${
                          payid.payidType === 'email' ? 'text-blue-600' :
                          payid.payidType === 'phone' ? 'text-green-600' :
                          'text-purple-600'
                        }`} />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{payid.payid}</div>
                        <div className="text-sm text-gray-600 capitalize">{payid.payidType} PayID</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {payid.isVerified ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-yellow-500" />
                      )}
                      
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        payid.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {payid.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Account:</span>
                      <span className="font-medium text-gray-900">
                        {payid.bsb} {payid.accountNumber}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium text-gray-900">{payid.accountName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`font-medium ${
                        payid.isVerified ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        {payid.isVerified ? 'Verified' : 'Pending Verification'}
                      </span>
                    </div>
                  </div>

                  {!payid.isVerified && payid.verificationCode && (
                    <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm font-medium text-yellow-900">Verification Required</span>
                      </div>
                      <p className="text-sm text-yellow-800 mb-3">
                        A verification code has been sent to {payid.payid}. Please verify to activate this PayID.
                      </p>
                      <button
                        onClick={() => {
                          setSelectedPayId(payid);
                          setShowVerificationModal(true);
                        }}
                        className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm font-medium transition-colors"
                      >
                        Verify Now
                      </button>
                    </div>
                  )}

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleToggleActive(payid.id)}
                      disabled={loading}
                      className={`flex items-center space-x-1 px-3 py-1 rounded text-sm font-medium transition-colors ${
                        payid.isActive
                          ? 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                          : 'bg-green-100 hover:bg-green-200 text-green-700'
                      }`}
                    >
                      {payid.isActive ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      <span>{payid.isActive ? 'Deactivate' : 'Activate'}</span>
                    </button>
                    
                    <button
                      onClick={() => handleDeletePayId(payid.id)}
                      disabled={loading}
                      className="flex items-center space-x-1 px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded text-sm font-medium transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add PayID Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Add New PayID</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <XCircle className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-4">
              {/* PayID Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">PayID Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { type: 'email', label: 'Email', icon: Mail },
                    { type: 'phone', label: 'Phone', icon: Phone },
                    { type: 'abn', label: 'ABN', icon: Building }
                  ].map(({ type, label, icon: Icon }) => (
                    <button
                      key={type}
                      onClick={() => setFormData({ ...formData, payidType: type as any })}
                      className={`flex flex-col items-center p-3 rounded-lg border-2 transition-all ${
                        formData.payidType === type
                          ? 'border-orange-500 bg-orange-50 text-orange-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-5 h-5 mb-1" />
                      <span className="text-xs font-medium">{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* PayID Value */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {formData.payidType.charAt(0).toUpperCase() + formData.payidType.slice(1)}
                </label>
                <input
                  type="text"
                  value={formData.payid}
                  onChange={(e) => setFormData({ ...formData, payid: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder={getPayIdPlaceholder(formData.payidType)}
                />
              </div>

              {/* Account Details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">BSB</label>
                  <input
                    type="text"
                    value={formData.bsb}
                    onChange={(e) => setFormData({ ...formData, bsb: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="123456"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
                  <input
                    type="text"
                    value={formData.accountNumber}
                    onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="12345678"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                <input
                  type="text"
                  value={formData.accountName}
                  onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Chok Lan Thien"
                />
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPayId}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add PayID'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Verification Modal */}
      {showVerificationModal && selectedPayId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Verify PayID</h3>
              <button
                onClick={() => {
                  setShowVerificationModal(false);
                  setSelectedPayId(null);
                  setVerificationCode('');
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <XCircle className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-yellow-600" />
              </div>
              <p className="text-gray-600">
                Enter the verification code sent to <strong>{selectedPayId.payid}</strong>
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Verification Code</label>
                <input
                  type="text"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.toUpperCase())}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-center text-lg font-mono"
                  placeholder="ABC123"
                  maxLength={6}
                />
                <p className="text-xs text-gray-500 mt-1 text-center">
                  Demo code: <strong>ABC123</strong>
                </p>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowVerificationModal(false);
                  setSelectedPayId(null);
                  setVerificationCode('');
                }}
                className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleVerifyPayId}
                disabled={loading || !verificationCode}
                className="flex-1 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {loading ? 'Verifying...' : 'Verify'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}