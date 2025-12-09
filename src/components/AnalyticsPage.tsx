import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  BarChart3, 
  Calendar,
  Download,
  Target,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';

interface AnalyticsPageProps {
  onNavigate?: (page: string) => void;
}

const spendingData = [
  { category: 'Groceries', amount: 0, percentage: 32, change: 0, color: 'bg-blue-500' },
  { category: 'Transport', amount: 0, percentage: 18, change: 0, color: 'bg-green-500' },
  { category: 'Entertainment', amount: 0, percentage: 14, change: 0, color: 'bg-purple-500' },
  { category: 'Utilities', amount: 0, percentage: 11, change: 0, color: 'bg-orange-500' },
  { category: 'Shopping', amount: 0, percentage: 10, change: 0, color: 'bg-pink-500' },
  { category: 'Dining', amount: 0, percentage: 9, change: 0, color: 'bg-yellow-500' },
  { category: 'Other', amount: 0, percentage: 6, change: 0, color: 'bg-gray-500' },
];

const monthlyTrends = [
  { month: 'Jan', income: 0, spending: 0 },
  { month: 'Feb', income: 0, spending: 0 },
  { month: 'Mar', income: 0, spending: 0 },
  { month: 'Apr', income: 0, spending: 0 },
  { month: 'May', income: 0, spending: 0 },
  { month: 'Jun', income: 0, spending: 0 },
];

export default function AnalyticsPage({ onNavigate }: AnalyticsPageProps) {
  const [timeframe, setTimeframe] = useState('month');
  const [viewType, setViewType] = useState<'overview' | 'spending' | 'income' | 'goals'>('overview');

  const totalSpending = spendingData.reduce((sum, item) => sum + item.amount, 0);
  const avgMonthlySpending = monthlyTrends.reduce((sum, month) => sum + month.spending, 0) / monthlyTrends.length;

  const handleGoBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleGoBack}
              className="p-2 rounded-lg hover:bg-gray-50 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          </div>
          <button className="p-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        
        {/* Time Period Selector */}
        <div className="flex space-x-2">
          {['week', 'month', 'quarter', 'year'].map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeframe === period
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* View Type Tabs */}
      <div className="bg-white border-b border-gray-100 px-4">
        <div className="flex space-x-6">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'spending', label: 'Spending', icon: PieChart },
            { id: 'income', label: 'Income', icon: TrendingUp },
            { id: 'goals', label: 'Goals', icon: Target },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setViewType(tab.id as any)}
              className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                viewType === tab.id
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Overview */}
        {viewType === 'overview' && (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 border border-gray-200">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingDown className="w-5 h-5 text-red-500" />
                  <span className="text-sm font-medium text-gray-600">Total Spent</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">${totalSpending.toLocaleString()}</div>
                <div className="text-sm text-red-600">+12% vs last month</div>
              </div>
              
              <div className="bg-white rounded-xl p-4 border border-gray-200">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium text-gray-600">Avg Monthly</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">${Math.round(avgMonthlySpending).toLocaleString()}</div>
                <div className="text-sm text-green-600">-5% vs last period</div>
              </div>
            </div>

            {/* Monthly Trend Chart */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Trends</h3>
              <div className="space-y-4">
                {monthlyTrends.map((month, index) => (
                  <div key={month.month} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700">{month.month}</span>
                      <div className="space-x-4">
                        <span className="text-green-600">+${month.income}</span>
                        <span className="text-red-600">-${month.spending}</span>
                      </div>
                    </div>
                    <div className="flex space-x-1 h-2">
                      <div 
                        className="bg-green-500 rounded-l"
                        style={{ width: `${(month.income / 6000) * 100}%` }}
                      ></div>
                      <div 
                        className="bg-red-500 rounded-r"
                        style={{ width: `${(month.spending / 6000) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Spending Analysis */}
        {viewType === 'spending' && (
          <>
            {/* Spending Breakdown */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending by Category</h3>
              <div className="space-y-4">
                {spendingData.map((item, index) => (
                  <div key={item.category} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                        <span className="font-medium text-gray-700">{item.category}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">${item.amount}</div>
                        <div className={`text-sm flex items-center space-x-1 ${
                          item.change > 0 ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {item.change > 0 ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          <span>{Math.abs(item.change)}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${item.color}`}
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Spending Insights */}
            <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900">Spending Alert</h4>
                  <p className="text-sm text-orange-800 mt-1">
                    You've spent 15% more on groceries this month. Consider setting a budget to track expenses better.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Income Analysis */}
        {viewType === 'income' && (
          <>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Income Sources</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                  <div>
                    <div className="font-semibold text-gray-900">Salary</div>
                    <div className="text-sm text-gray-600">Monthly</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-green-600">$0</div>
                    <div className="text-sm text-green-600">Regular</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <div>
                    <div className="font-semibold text-gray-900">Freelance</div>
                    <div className="text-sm text-gray-600">Variable</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-blue-600">$0</div>
                    <div className="text-sm text-blue-600">This month</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                  <div>
                    <div className="font-semibold text-gray-900">Investments</div>
                    <div className="text-sm text-gray-600">Returns</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-purple-600">$0</div>
                    <div className="text-sm text-purple-600">This month</div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Goals */}
        {viewType === 'goals' && (
          <>
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Emergency Fund</h3>
                  <span className="text-sm text-gray-600">75% complete</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>A$0 of A$0</span>
                    <span className="text-green-600">A$0 to go</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-green-500 h-3 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Vacation Fund</h3>
                  <span className="text-sm text-gray-600">45% complete</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>A$0 of A$0</span>
                    <span className="text-blue-600">A$0 to go</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-blue-500 h-3 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}