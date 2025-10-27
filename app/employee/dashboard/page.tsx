'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { StatsCard } from '@/components/ui/stats-card'
import { Clock, Calendar, DollarSign, TrendingUp, CheckCircle, AlertCircle, User, Target, Award, Bell } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

const stats = [
  {
    title: 'Hours This Month',
    value: '168',
    change: '95% of target',
    changeType: 'positive' as const,
    icon: Clock,
    iconColor: 'text-blue-600',
    description: 'Target: 176 hrs',
    trend: [85, 88, 92, 95, 98, 95]
  },
  {
    title: 'Leave Balance',
    value: '18',
    change: '75% remaining',
    changeType: 'positive' as const,
    icon: Calendar,
    iconColor: 'text-green-600',
    description: 'Days available',
    trend: [100, 95, 88, 85, 78, 75]
  },
  {
    title: 'Last Payslip',
    value: '₹85,000',
    change: '+5% from last month',
    changeType: 'positive' as const,
    icon: DollarSign,
    iconColor: 'text-purple-600',
    description: 'May 2024',
    trend: [78, 82, 85, 88, 90, 85]
  },
  {
    title: 'Performance',
    value: '4.2/5',
    change: '+0.2 improvement',
    changeType: 'positive' as const,
    icon: Award,
    iconColor: 'text-orange-600',
    description: 'Last review',
    trend: [75, 78, 80, 82, 84, 84]
  }
]

const attendanceData = [
  { date: '1', hours: 8.5 },
  { date: '2', hours: 8.0 },
  { date: '3', hours: 9.0 },
  { date: '4', hours: 8.5 },
  { date: '5', hours: 8.0 },
  { date: '8', hours: 8.5 },
  { date: '9', hours: 8.0 },
  { date: '10', hours: 8.5 },
  { date: '11', hours: 9.0 },
  { date: '12', hours: 8.0 },
]

const leaveHistory = [
  { month: 'Jan', used: 2, available: 20 },
  { month: 'Feb', used: 1, available: 19 },
  { month: 'Mar', used: 3, available: 18 },
  { month: 'Apr', used: 0, available: 18 },
  { month: 'May', used: 2, available: 18 },
  { month: 'Jun', used: 0, available: 18 },
]

export default function EmployeeDashboard() {
  return (
    <DashboardLayout requiredRole="EMPLOYEE">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-8 text-white"
        >
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Welcome back, John!</h1>
                <p className="text-blue-100">
                  Here's your personal overview for today
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-300" />
                <span>Checked in at 9:15 AM</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-blue-300" />
                <span>8.5 hours today</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-purple-300" />
                <span>95% monthly target</span>
              </div>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 backdrop-blur-sm" />
          <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-24 w-24 rounded-full bg-white/5 backdrop-blur-sm" />
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              changeType={stat.changeType}
              icon={stat.icon}
              iconColor={stat.iconColor}
              description={stat.description}
              trend={stat.trend}
              index={index}
            />
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-t-lg">
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-primary" />
                <span>Quick Actions</span>
              </CardTitle>
              <CardDescription>
                Common tasks and actions for your daily workflow
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { 
                    href: '/employee/attendance', 
                    icon: Clock, 
                    label: 'Check In/Out', 
                    color: 'bg-blue-500',
                    description: 'Track your time'
                  },
                  { 
                    href: '/employee/leaves', 
                    icon: Calendar, 
                    label: 'Request Leave', 
                    color: 'bg-green-500',
                    description: 'Plan time off'
                  },
                  { 
                    href: '/employee/payroll', 
                    icon: DollarSign, 
                    label: 'View Payslip', 
                    color: 'bg-purple-500',
                    description: 'Check earnings'
                  },
                  { 
                    href: '/employee/performance', 
                    icon: TrendingUp, 
                    label: 'Performance', 
                    color: 'bg-orange-500',
                    description: 'Track progress'
                  }
                ].map((action, actionIndex) => (
                  <Link key={action.label} href={action.href}>
                    <motion.div 
                      className="group relative overflow-hidden rounded-xl bg-white dark:bg-gray-800 p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 dark:border-gray-700"
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + actionIndex * 0.1 }}
                    >
                      <div className="flex flex-col items-center text-center space-y-3">
                        <div className={`p-3 rounded-full ${action.color} text-white group-hover:scale-110 transition-transform duration-200`}>
                          <action.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-gray-100 group-hover:text-primary transition-colors">
                            {action.label}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {action.description}
                          </div>
                        </div>
                      </div>
                      
                      {/* Hover effect overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily Hours */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="card-hover border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span>Daily Hours (This Month)</span>
                </CardTitle>
                <CardDescription>
                  Your working hours and productivity trends
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={attendanceData}>
                    <defs>
                      <linearGradient id="hoursGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: 'none', 
                        borderRadius: '8px', 
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="hours" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      fill="url(#hoursGradient)"
                      dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Leave Balance */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="card-hover border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-green-600" />
                  <span>Leave Balance Trend</span>
                </CardTitle>
                <CardDescription>
                  Your leave usage and balance over time
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={leaveHistory}>
                    <defs>
                      <linearGradient id="availableGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                      </linearGradient>
                      <linearGradient id="usedGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: 'none', 
                        borderRadius: '8px', 
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="available" 
                      stackId="1"
                      stroke="#10B981" 
                      fill="url(#availableGradient)" 
                      name="Available"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="used" 
                      stackId="2"
                      stroke="#EF4444" 
                      fill="url(#usedGradient)" 
                      name="Used"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Activities & Announcements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="card-hover border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-purple-600" />
                  <span>Recent Activities</span>
                </CardTitle>
                <CardDescription>
                  Your recent actions and updates
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {[
                    {
                      action: 'Checked in',
                      time: '9:15 AM today',
                      icon: CheckCircle,
                      color: 'text-green-600',
                      bgColor: 'bg-green-50 dark:bg-green-900/20'
                    },
                    {
                      action: 'Leave request submitted',
                      time: 'Yesterday',
                      icon: Calendar,
                      color: 'text-blue-600',
                      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
                    },
                    {
                      action: 'Performance review completed',
                      time: '3 days ago',
                      icon: TrendingUp,
                      color: 'text-purple-600',
                      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
                    },
                    {
                      action: 'Payslip downloaded',
                      time: '1 week ago',
                      icon: DollarSign,
                      color: 'text-orange-600',
                      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
                    }
                  ].map((activity, activityIndex) => (
                    <motion.div 
                      key={activityIndex} 
                      className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + activityIndex * 0.1 }}
                    >
                      <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                        <activity.icon className={`w-5 h-5 ${activity.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-gray-100">{activity.action}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{activity.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Announcements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card className="card-hover border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-orange-600" />
                  <span>Company Announcements</span>
                </CardTitle>
                <CardDescription>
                  Latest updates and news from the company
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {[
                    {
                      title: 'New Health Insurance Policy',
                      content: 'Enhanced coverage starting next month. Check your email for details.',
                      priority: 'high',
                      time: '2 hours ago'
                    },
                    {
                      title: 'Team Building Event',
                      content: 'Annual team outing scheduled for next Friday. RSVP required.',
                      priority: 'medium',
                      time: '1 day ago'
                    },
                    {
                      title: 'Office Maintenance',
                      content: 'Elevator maintenance on Saturday. Use stairs if needed.',
                      priority: 'low',
                      time: '3 days ago'
                    }
                  ].map((announcement, announcementIndex) => (
                    <motion.div 
                      key={announcementIndex} 
                      className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 hover:shadow-md transition-shadow"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + announcementIndex * 0.1 }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium text-gray-900 dark:text-gray-100">
                              {announcement.title}
                            </h4>
                            {announcement.priority === 'high' && (
                              <Badge variant="destructive" className="text-xs">
                                <AlertCircle className="w-3 h-3 mr-1" />
                                Urgent
                              </Badge>
                            )}
                            {announcement.priority === 'medium' && (
                              <Badge variant="default" className="text-xs">
                                Important
                              </Badge>
                            )}
                            {announcement.priority === 'low' && (
                              <Badge variant="secondary" className="text-xs">
                                Info
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                            {announcement.content}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {announcement.time}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  )
}