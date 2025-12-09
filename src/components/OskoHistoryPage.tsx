import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Filter, 
  Search, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  DollarSign,
  User,
  RefreshCw
} from 'lucide-react';

interface OskoHistoryPageProps {
  onNavigate?: (page: string) => void;
}

interface Transaction {
  id: string;
  nppTransactionId: string;
  type: 'send' | 'receive';
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  amount: number;
  currency: string;
  counterparty: {
    name: string;
    payId: string;
    payIdType: string;
  };
  reference: string;
  description: string;
  timing: {
    initiatedAt: string;
    completedAt?: string;
    settlementDate?: string;
  };
  fraudScore: number;
  error?: {
    code: string;
    message: string;
  };
}

interface Summary {
  totalTransactions: number;
  totalSent: number;
  totalReceived: number;
  pendingCount: number;
  completedCount: number;
  failedCount: number;
}

export default function OskoHistoryPage({ onNavigate }: OskoHistoryPageProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  // Mock data for demonstration
  useEffect(() => {
    loadTransactions();
  }, [statusFilter, typeFilter, page]);

  const loadTransactions = async () => {
    setLoading(true);
    
    // Mock API call - in production, this would call your Osko history API
    setTimeout(() => {
      const mockTransactions: Transaction[] = [
        {
          id: '1',
          nppTransactionId: 'NPP1234567890',
          type: 'send',
          status: 'completed',
          amount: 0.00,
          currency: 'AUD',
          counterparty: {
            name: 'John Doe',
            payId: 'john.doe@email.com',
            payIdType: 'email'
          },
          reference: 'Dinner split',
          description: 'Thanks for dinner!',
          timing: {
            initiatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 30000).toISOString(),
            settlementDate: new Date().toISOString().split('T')[0]
          },
          fraudScore: 0.1
        },
        {
          id: '2',
          nppTransactionId: 'NPP0987654321',
          type: 'receive',
          status: 'completed',
          amount: 0.00,
          currency: 'AUD',
          counterparty: {
            name: 'Jane Smith',
            payId: '+61412345678',
            payIdType: 'phone'
          },
          reference: 'Rent payment',
          description: 'Monthly rent',
          timing: {
            initiatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
            completedAt: new Date(Date.now() - 24 * 60 * 60 * 1000 + 45000).toISOString(),
            settlementDate: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          },
          fraudScore: 0.05
        },
        {
          id: '3',
          nppTransactionId: 'NPP1122334455',
          type: 'send',
          status: 'processing',
          amount: 0.00,
          currency: 'AUD',
          counterparty: {
            name: 'Mike Johnson',
            payId: 'mike@business.com.au',
            payIdType: 'email'
          },
          reference: 'Invoice payment',
          description: 'Payment for services',
          timing: {
            initiatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString()
          },
          fraudScore: 0.2
        },
        {
          id: '4',
          nppTransactionId: 'NPP5566778899',
          type: 'send',
          status: 'failed',
          amount: 0.00,
          currency: 'AUD',
          counterparty: {
            name: 'Unknown',
            payId: 'invalid@email.com',
            payIdType: 'email'
          },
          reference: 'Test payment',
          description: '',
          timing: {
            initiatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
          },
          fraudScore: 0.0,
          error: {
            code: 'INVALID_PAYID',
            message: 'PayID could not be resolved'
          }
        }
      ];

      // Apply filters
      let filteredTransactions = mockTransactions;
      
      if (statusFilter !== 'all') {
        filteredTransactions = filteredTransactions.filter(tx => tx.status === statusFilter);
      }
      
      if (typeFilter !== 'all') {
        filteredTransactions = filteredTransactions.filter(tx => tx.type === typeFilter);
      }
      
      if (searchQuery) {
        filteredTransactions = filteredTransactions.filter(tx => 
          tx.counterparty.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tx.counterparty.payId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tx.reference.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      setTransactions(filteredTransactions);
      
      // Calculate summary
      setSummary({
        totalTransactions: mockTransactions.length,
        totalSent: mockTransactions.filter(tx => tx.type === 'send').reduce((sum, tx) => sum + tx.amount, 0),
        totalReceived: mockTransactions.filter(tx => tx.type === 'receive').reduce((sum, tx) => sum + tx.amount, 0),
        pendingCount: mockTransactions.filter(tx => ['pending', 'processing'].includes(tx.status)).length,
        completedCount: mockTransactions.filter(tx => tx.status === 'completed').length,
        failedCount: mockTransactions.filter(tx => ['failed', 'cancelled'].includes(tx.status)).length
      });
      
      setLoading(false);
    }, 1000);
  };

  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'processing':
      case 'pending':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'failed':
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'processing':
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      case 'failed':
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={handleGoBack}
            className="p-2 rounded-lg hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">Osko History</h1>
            <p className="text-gray-600 mt-1">View your instant payment transactions</p>
          </div>
          <button
            onClick={loadTransactions}
            className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className={`w-5 h-5 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="Search transactions..."
            />
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filters</span>
            </button>

            {(statusFilter !== 'all' || typeFilter !== 'all') && (
              <button
                onClick={() => {
                  setStatusFilter('all');
                  setTypeFilter('all');
                }}
                className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium"
              >
                Clear filters
              </button>
            )}
          </div>

          {showFilters && (
            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="processing">Processing</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="all">All Types</option>
                    <option value="send">Sent</option>
                    <option value="receive">Received</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Received</span>
              </div>
              <div className="text-xl font-bold text-green-600">
                ${summary.totalReceived.toLocaleString()}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center space-x-2 mb-2">
                <ArrowUpRight className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-600">Sent</span>
              </div>
              <div className="text-xl font-bold text-red-600">
                ${summary.totalSent.toLocaleString()}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Completed</span>
              </div>
              <div className="text-xl font-bold text-gray-900">
                {summary.completedCount}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">Pending</span>
              </div>
              <div className="text-xl font-bold text-blue-600">
                {summary.pendingCount}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transactions List */}
      <div className="px-4">
        {loading ? (
          <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
            <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading transactions...</p>
          </div>
        ) : transactions.length === 0 ? (
          <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No transactions found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="bg-white rounded-xl p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      transaction.type === 'send' ? 'bg-red-100' : 'bg-green-100'
                    }`}>
                      {transaction.type === 'send' ? (
                        <ArrowUpRight className="w-5 h-5 text-red-600" />
                      ) : (
                        <ArrowDownLeft className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {transaction.counterparty.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {transaction.counterparty.payId}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`text-lg font-bold ${
                      transaction.type === 'send' ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {transaction.type === 'send' ? '-' : '+'}${transaction.amount.toLocaleString()}
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(transaction.status)}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                        {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  {transaction.reference && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Reference:</span>
                      <span className="font-medium text-gray-900">{transaction.reference}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Initiated:</span>
                    <span className="font-medium text-gray-900">
                      {formatDate(transaction.timing.initiatedAt)}
                    </span>
                  </div>
                  
                  {transaction.timing.completedAt && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Completed:</span>
                      <span className="font-medium text-gray-900">
                        {formatDate(transaction.timing.completedAt)}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID:</span>
                    <span className="font-mono text-xs text-gray-700">
                      {transaction.nppTransactionId}
                    </span>
                  </div>

                  {transaction.error && (
                    <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <span className="text-sm font-medium text-red-900">Error</span>
                      </div>
                      <p className="text-sm text-red-700 mt-1">{transaction.error.message}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}