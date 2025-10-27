'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Users, Calendar, CheckCircle, FileText, UserCheck, Briefcase } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import Link from 'next/link'

const stats = [
  {
    title: 'Team Members',
    value: '156',
    change: '+3 this month',
    changeType: 'positive' as const,
    icon: Users,
    iconColor: 'text-blue-600',
    description: 'Active employees',
    trend: [145, 148, 152, 154, 156, 156]
  },
  {
    title: 'Pending Leaves',
    value: '12',
    change: 'Need approval',
    changeType: 'neutral' as const,
    icon: Calendar,
    iconColor: 'text-orange-600',
    description: 'Awaiting review',
    trend: [8, 10, 15, 12, 9, 12]
  },
  {
    title: 'Present Today',
    value: '142',
    change: '91% attendance',
    changeType: 'positive' as const,
    icon: UserCheck,
    iconColor: 'text-green-600',
    description: 'Current attendance',
    trend: [88, 89, 92, 90, 91, 91]
  },
  {
    title: 'Open Positions',
    value: '8',
    change: '3 urgent',
    changeType: 'neutral' as const,
    icon: Briefcase,
    iconColor: 'text-purple-600',
    description: 'Active job postings',
    trend: [5, 6, 8, 7, 8, 8]
  }
]

const leaveData = [
  { month: 'Jan', approved: 45, pending: 8, rejected: 2 },
  { month: 'Feb', approved: 52, pending: 12, rejected: 3 },
  { month: 'Mar', approved: 48, pending: 15, rejected: 1 },
  { month: 'Apr', approved: 61, pending: 9, rejected: 4 },
  { month: 'May', approved: 55, pending: 12, rejected: 2 },
  { month: 'Jun', approved: 58, pending: 11, rejected: 3 },
]

const recruitmentData = [
  { stage: 'Applied', count: 245 },
  { stage: 'Screening', count: 89 },
  { stage: 'Interview', count: 34 },
  { stage: 'Final', count: 12 },
  { stage: 'Offer', count: 8 },
]

export default function HRDashboard() {
  return (
    <DashboardLayout requiredRole="HR">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">HR Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Manage your team and HR operations efficiently.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className={`h-4 w-4 ${stat.iconColor}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.change}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Leave Management */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Leave Management</CardTitle>
                <CardDescription>
                  Monthly leave requests and approvals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={leaveData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="approved" stroke="#10B981" name="Approved" />
                    <Line type="monotone" dataKey="pending" stroke="#F59E0B" name="Pending" />
                    <Line type="monotone" dataKey="rejected" stroke="#EF4444" name="Rejected" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recruitment Pipeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Recruitment Pipeline</CardTitle>
                <CardDescription>
                  Current hiring process status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={recruitmentData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="stage" type="category" width={80} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Pending Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Pending Tasks</CardTitle>
              <CardDescription>
                Items requiring your attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: 'Leave Approval - John Doe',
                    description: 'Sick leave for 2 days starting tomorrow',
                    priority: 'high',
                    time: '2 hours ago'
                  },
                  {
                    title: 'Interview Scheduled - Sarah Wilson',
                    description: 'Senior Developer position - Tomorrow 2:00 PM',
                    priority: 'medium',
                    time: '4 hours ago'
                  },
                  {
                    title: 'Performance Review Due - Mike Johnson',
                    description: 'Q2 performance review pending submission',
                    priority: 'low',
                    time: '1 day ago'
                  },
                  {
                    title: 'Document Upload - New Hire',
                    description: 'Emma Davis - Missing ID proof documents',
                    priority: 'medium',
                    time: '2 days ago'
                  }
                ].map((task, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${task.priority === 'high' ? 'bg-red-500' :
                        task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`} />
                      <div>
                        <h4 className="font-medium">{task.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{task.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">{task.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Frequently used HR tasks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Calendar, label: 'Approve Leaves', href: '/hr/leaves' },
                  { icon: Users, label: 'Add Employee', href: '/hr/employees/new' },
                  { icon: FileText, label: 'Create Announcement', href: '/hr/announcements' },
                  { icon: CheckCircle, label: 'Review Performance', href: '/hr/performance' },
                ].map((action, index) => (
                  <Link key={action.label} href={action.href}>
                    <div className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors">
                      <action.icon className="w-8 h-8 text-primary mb-2" />
                      <span className="text-sm font-medium text-center">{action.label}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}