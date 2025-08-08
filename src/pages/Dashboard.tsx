import React from 'react';
import { Users, UserCheck, DollarSign, TrendingUp, Activity, Calendar, Clock, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Jan', amount: 45000 },
  { month: 'Feb', amount: 52000 },
  { month: 'Mar', amount: 48000 },
  { month: 'Apr', amount: 51000 },
  { month: 'May', amount: 53000 },
  { month: 'Jun', amount: 49000 },
];

const patientDistributionData = [
  { name: 'Critical Care', value: 30 },
  { name: 'Long-term Care', value: 45 },
  { name: 'Rehabilitation', value: 25 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

const stats = [
  { name: 'Total Staff', value: '12', icon: Users, change: '+2.5%', changeType: 'increase' },
  { name: 'Active Patients', value: '28', icon: UserCheck, change: '+3.7%', changeType: 'increase' },
  { name: 'Monthly Revenue', value: '$48,574', icon: DollarSign, change: '+5.2%', changeType: 'increase' },
  { name: 'Profit Margin', value: '24.3%', icon: TrendingUp, change: '+2.1%', changeType: 'increase' },
];

const taskCompletionData = [
  { day: 'Mon', completed: 85 },
  { day: 'Tue', completed: 92 },
  { day: 'Wed', completed: 88 },
  { day: 'Thu', completed: 90 },
  { day: 'Fri', completed: 87 },
  { day: 'Sat', completed: 86 },
  { day: 'Sun', completed: 89 },
];

function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Dashboard</h1>
            <p className="text-lg text-secondary-600">
              Welcome back! Here's what's happening with your healthcare system today.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="badge badge-success animate-pulse-soft">
              <div className="w-2 h-2 bg-success-500 rounded-full mr-2" />
              System Online
            </div>
            <div className="text-right">
              <p className="text-sm text-secondary-500">Last updated</p>
              <p className="text-sm font-medium text-secondary-700">{new Date().toLocaleTimeString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={item.name}
            className="card card-hover animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-secondary-600 mb-1">
                    {item.name}
                  </p>
                  <p className="text-3xl font-bold text-secondary-900 mb-2">{item.value}</p>
                  <div className="flex items-center space-x-2">
                    <span className={`badge ${
                      item.changeType === 'increase' ? 'badge-success' : 'badge-danger'
                    }`}>
                      {item.change}
                    </span>
                    <span className="text-xs text-secondary-500">vs last month</span>
                  </div>
                </div>
                <div className={`p-4 rounded-2xl ${
                  index === 0 ? 'bg-gradient-to-br from-primary-500 to-primary-600' :
                  index === 1 ? 'bg-gradient-to-br from-success-500 to-success-600' :
                  index === 2 ? 'bg-gradient-to-br from-warning-500 to-warning-600' :
                  'bg-gradient-to-br from-purple-500 to-purple-600'
                } shadow-colored`}>
                  <item.icon className="h-8 w-8 text-white" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Analytics Section */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Revenue Trend Chart */}
        <div className="card card-hover animate-slide-up animation-delay-150">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-secondary-900">Revenue Trend</h3>
                <p className="text-sm text-secondary-600">Monthly revenue performance</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-colored">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: 'none', 
                      borderRadius: '12px', 
                      boxShadow: '0 4px 25px -5px rgba(0, 0, 0, 0.1)' 
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#0ea5e9" 
                    strokeWidth={3}
                    fill="url(#colorRevenue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Patient Distribution Chart */}
        <div className="card card-hover animate-slide-up animation-delay-300">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-secondary-900">Patient Distribution</h3>
                <p className="text-sm text-secondary-600">Care type breakdown</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-success-500 to-success-600 rounded-xl shadow-colored">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={patientDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    strokeWidth={2}
                    stroke="#ffffff"
                  >
                    {patientDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#0ea5e9', '#22c55e', '#f59e0b'][index % 3]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: 'none', 
                      borderRadius: '12px', 
                      boxShadow: '0 4px 25px -5px rgba(0, 0, 0, 0.1)' 
                    }} 
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Task Completion Chart */}
        <div className="card card-hover animate-slide-up animation-delay-150">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-secondary-900">Task Completion Rate</h3>
                <p className="text-sm text-secondary-600">Weekly performance tracking</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-warning-500 to-warning-600 rounded-xl shadow-colored">
                <Activity className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={taskCompletionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: 'none', 
                      borderRadius: '12px', 
                      boxShadow: '0 4px 25px -5px rgba(0, 0, 0, 0.1)' 
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="completed" 
                    stroke="#f59e0b" 
                    strokeWidth={3}
                    dot={{ fill: '#f59e0b', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: '#f59e0b', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="card card-hover animate-slide-up animation-delay-300">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-secondary-900">Recent Activities</h3>
                <p className="text-sm text-secondary-600">Latest system updates</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-colored">
                <Clock className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-primary-50 to-primary-100/50 rounded-xl border border-primary-200/50 transition-all duration-200 hover:shadow-soft">
                <div className="p-3 bg-primary-500 rounded-xl shadow-colored">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-secondary-900">New patient admitted</p>
                  <p className="text-sm text-secondary-600">John Doe - Room 204</p>
                </div>
                <div className="text-right">
                  <span className="badge badge-info">2h ago</span>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-success-50 to-success-100/50 rounded-xl border border-success-200/50 transition-all duration-200 hover:shadow-soft">
                <div className="p-3 bg-success-500 rounded-xl shadow-colored">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-secondary-900">Schedule updated</p>
                  <p className="text-sm text-secondary-600">3 new appointments added</p>
                </div>
                <div className="text-right">
                  <span className="badge badge-success">4h ago</span>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-warning-50 to-warning-100/50 rounded-xl border border-warning-200/50 transition-all duration-200 hover:shadow-soft">
                <div className="p-3 bg-warning-500 rounded-xl shadow-colored">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-secondary-900">Shift change</p>
                  <p className="text-sm text-secondary-600">Evening shift started</p>
                </div>
                <div className="text-right">
                  <span className="badge badge-warning">6h ago</span>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-danger-50 to-danger-100/50 rounded-xl border border-danger-200/50 transition-all duration-200 hover:shadow-soft">
                <div className="p-3 bg-danger-500 rounded-xl shadow-colored">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-secondary-900">Equipment maintenance</p>
                  <p className="text-sm text-secondary-600">Regular check-up completed</p>
                </div>
                <div className="text-right">
                  <span className="badge badge-danger">8h ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;