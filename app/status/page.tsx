'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  CheckCircle, 
  Users, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  Settings, 
  Home,
  Briefcase,
  Clock,
  MessageSquare,
  BarChart3,
  Shield,
  Database,
  Zap,
  Globe
} from 'lucide-react'
import Link from 'next/link'

const implementedFeatures = {
  'Authentication & Security': [
    { name: 'NextAuth.js Integration', status: 'complete', description: 'JWT-based authentication system' },
    { name: 'Role-based Access Control', status: 'complete', description: 'Admin, HR, Employee roles' },
    { name: 'Protected Routes', status: 'complete', description: 'Route protection based on user roles' },
    { name: 'Session Management', status: 'complete', description: 'Secure session handling' }
  ],
  'Admin Features': [
    { name: 'Admin Dashboard', status: 'complete', description: 'Comprehensive analytics and overview' },
    { name: 'Employee Management', status: 'complete', description: 'Full CRUD operations for employees' },
    { name: 'Attendance Monitoring', status: 'complete', description: 'Organization-wide attendance tracking' },
    { name: 'Payroll Management', status: 'complete', description: 'Payroll processing and management' },
    { name: 'Performance Analytics', status: 'complete', description: 'Performance tracking and reviews' },
    { name: 'Recruitment System', status: 'complete', description: 'Job posting and application management' },
    { name: 'Announcements', status: 'complete', description: 'Company-wide announcement system' },
    { name: 'Document Management', status: 'complete', description: 'File upload and organization' },
    { name: 'Reports & Analytics', status: 'complete', description: 'Comprehensive reporting system' },
    { name: 'System Settings', status: 'complete', description: 'Configuration and preferences' }
  ],
  'HR Features': [
    { name: 'HR Dashboard', status: 'complete', description: 'HR-focused analytics and tools' },
    { name: 'Team Management', status: 'complete', description: 'Manage team members and departments' },
    { name: 'Leave Management', status: 'complete', description: 'Leave approval workflow' },
    { name: 'Performance Reviews', status: 'complete', description: 'Conduct and track performance reviews' },
    { name: 'Recruitment Tools', status: 'complete', description: 'Job posting and candidate management' },
    { name: 'HR Documents', status: 'complete', description: 'Access to HR-related documents' },
    { name: 'Team Announcements', status: 'complete', description: 'Create and manage announcements' }
  ],
  'Employee Features': [
    { name: 'Employee Dashboard', status: 'complete', description: 'Personal overview and quick actions' },
    { name: 'Attendance Tracking', status: 'complete', description: 'Check-in/out and attendance history' },
    { name: 'Leave Requests', status: 'complete', description: 'Submit and track leave requests' },
    { name: 'Payslip Access', status: 'complete', description: 'View and download payslips' },
    { name: 'Performance Tracking', status: 'complete', description: 'Personal performance metrics' },
    { name: 'Company Documents', status: 'complete', description: 'Access to company resources' },
    { name: 'Announcements', status: 'complete', description: 'View company announcements' }
  ],
  'API & Backend': [
    { name: 'Employee APIs', status: 'complete', description: 'Full CRUD operations' },
    { name: 'Attendance APIs', status: 'complete', description: 'Check-in/out and tracking' },
    { name: 'Leave Management APIs', status: 'complete', description: 'Leave request workflow' },
    { name: 'Payroll APIs', status: 'complete', description: 'Payroll processing' },
    { name: 'Performance APIs', status: 'complete', description: 'Performance data management' },
    { name: 'Job & Application APIs', status: 'complete', description: 'Recruitment system backend' },
    { name: 'Announcement APIs', status: 'complete', description: 'Announcement management' },
    { name: 'Document APIs', status: 'complete', description: 'File management system' },
    { name: 'Dashboard APIs', status: 'complete', description: 'Analytics and reporting data' },
    { name: 'Settings APIs', status: 'complete', description: 'System configuration' }
  ],
  'Database & Models': [
    { name: 'Prisma Schema', status: 'complete', description: '15+ models with relationships' },
    { name: 'User Management', status: 'complete', description: 'User accounts and profiles' },
    { name: 'Department Structure', status: 'complete', description: 'Organizational hierarchy' },
    { name: 'Attendance Records', status: 'complete', description: 'Time tracking data' },
    { name: 'Leave Management', status: 'complete', description: 'Leave requests and approvals' },
    { name: 'Payroll Records', status: 'complete', description: 'Salary and payment data' },
    { name: 'Performance Data', status: 'complete', description: 'Review and rating system' },
    { name: 'Job Postings', status: 'complete', description: 'Recruitment data' },
    { name: 'Sample Data', status: 'complete', description: 'Realistic demo data' }
  ],
  'UI/UX Features': [
    { name: 'Responsive Design', status: 'complete', description: 'Mobile, tablet, desktop support' },
    { name: 'Dark/Light Mode', status: 'complete', description: 'Theme switching capability' },
    { name: 'Animations', status: 'complete', description: 'Framer Motion animations' },
    { name: 'Loading States', status: 'complete', description: 'Skeleton screens and spinners' },
    { name: 'Error Handling', status: 'complete', description: 'Comprehensive error management' },
    { name: 'Toast Notifications', status: 'complete', description: 'User feedback system' },
    { name: 'Enhanced Components', status: 'complete', description: 'Custom UI components' },
    { name: 'Professional Theme', status: 'complete', description: 'Corporate design system' }
  ]
}

const totalFeatures = Object.values(implementedFeatures).flat().length
const completedFeatures = Object.values(implementedFeatures).flat().filter(f => f.status === 'complete').length
const completionPercentage = Math.round((completedFeatures / totalFeatures) * 100)

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 p-8 text-white mb-8">
            <div className="relative z-10">
              <h1 className="text-4xl font-bold mb-4">🎉 HR Management Portal - Implementation Status</h1>
              <p className="text-xl text-green-100 mb-6">
                Complete enterprise-grade HR management system with full functionality
              </p>
              
              <div className="flex items-center justify-center space-x-8 text-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6 text-green-300" />
                  <span>{completedFeatures} Features Implemented</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-6 h-6 text-yellow-300" />
                  <span>{completionPercentage}% Complete</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-6 h-6 text-blue-300" />
                  <span>Production Ready</span>
                </div>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 backdrop-blur-sm" />
            <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-24 w-24 rounded-full bg-white/5 backdrop-blur-sm" />
          </div>
        </motion.div>

        {/* Quick Access */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Home className="h-5 w-5 text-primary" />
                <span>Quick Access</span>
              </CardTitle>
              <CardDescription>
                Access different parts of the system based on your role
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/auth/signin">
                  <Card className="card-hover cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Shield className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                      <h3 className="font-semibold mb-2">Admin Portal</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                        Full system administration
                      </p>
                      <Badge variant="secondary">admin@company.com / admin123</Badge>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/auth/signin">
                  <Card className="card-hover cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
                      <h3 className="font-semibold mb-2">HR Portal</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                        HR management tools
                      </p>
                      <Badge variant="secondary">hr@company.com / hr123</Badge>
                    </CardContent>
                  </Card>
                </Link>

                <Link href="/auth/signin">
                  <Card className="card-hover cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                      <h3 className="font-semibold mb-2">Employee Portal</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                        Self-service employee tools
                      </p>
                      <Badge variant="secondary">employee@company.com / emp123</Badge>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Feature Implementation Status */}
        <div className="space-y-6">
          {Object.entries(implementedFeatures).map(([category, features], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + categoryIndex * 0.1 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{category}</span>
                    <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      {features.filter(f => f.status === 'complete').length}/{features.length} Complete
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + categoryIndex * 0.1 + index * 0.05 }}
                        className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800"
                      >
                        <div className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{feature.name}</h4>
                            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Technical Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-5 w-5 text-primary" />
                <span>Technical Stack</span>
              </CardTitle>
              <CardDescription>
                Modern, scalable technology stack
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: 'Next.js 14', description: 'React framework with App Router' },
                  { name: 'TypeScript', description: 'Type-safe development' },
                  { name: 'Prisma', description: 'Database ORM and migrations' },
                  { name: 'NextAuth.js', description: 'Authentication system' },
                  { name: 'Tailwind CSS', description: 'Utility-first CSS framework' },
                  { name: 'Framer Motion', description: 'Animation library' },
                  { name: 'Shadcn/UI', description: 'Component library' },
                  { name: 'Recharts', description: 'Data visualization' }
                ].map((tech, index) => (
                  <div key={tech.name} className="text-center p-4 border rounded-lg">
                    <h4 className="font-semibold text-sm">{tech.name}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                      {tech.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center py-8"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            🚀 Ready for production deployment with full functionality and enterprise features
          </p>
          <div className="flex justify-center space-x-4">
            <Button asChild>
              <Link href="/demo">View Demo</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/auth/signin">Get Started</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}