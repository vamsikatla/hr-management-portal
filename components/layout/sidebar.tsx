'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  Settings, 
  Home,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  Clock,
  MessageSquare,
  BarChart3
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface SidebarProps {
  role: 'ADMIN' | 'HR' | 'EMPLOYEE'
}

const menuItems = {
  ADMIN: [
    { icon: Home, label: 'Dashboard', href: '/admin/dashboard' },
    { icon: Users, label: 'Employees', href: '/admin/employees' },
    { icon: Calendar, label: 'Attendance', href: '/admin/attendance' },
    { icon: DollarSign, label: 'Payroll', href: '/admin/payroll' },
    { icon: TrendingUp, label: 'Performance', href: '/admin/performance' },
    { icon: Briefcase, label: 'Recruitment', href: '/admin/recruitment' },
    { icon: MessageSquare, label: 'Announcements', href: '/admin/announcements' },
    { icon: FileText, label: 'Documents', href: '/admin/documents' },
    { icon: BarChart3, label: 'Reports', href: '/admin/reports' },
    { icon: Settings, label: 'Settings', href: '/admin/settings' },
  ],
  HR: [
    { icon: Home, label: 'Dashboard', href: '/hr/dashboard' },
    { icon: Users, label: 'Employees', href: '/hr/employees' },
    { icon: Calendar, label: 'Attendance', href: '/hr/attendance' },
    { icon: Clock, label: 'Leaves', href: '/hr/leaves' },
    { icon: DollarSign, label: 'Payroll', href: '/hr/payroll' },
    { icon: TrendingUp, label: 'Performance', href: '/hr/performance' },
    { icon: Briefcase, label: 'Recruitment', href: '/hr/recruitment' },
    { icon: MessageSquare, label: 'Announcements', href: '/hr/announcements' },
    { icon: FileText, label: 'Documents', href: '/hr/documents' },
  ],
  EMPLOYEE: [
    { icon: Home, label: 'Dashboard', href: '/employee/dashboard' },
    { icon: Calendar, label: 'My Attendance', href: '/employee/attendance' },
    { icon: Clock, label: 'Leave Requests', href: '/employee/leaves' },
    { icon: DollarSign, label: 'Payslips', href: '/employee/payroll' },
    { icon: TrendingUp, label: 'Performance', href: '/employee/performance' },
    { icon: MessageSquare, label: 'Announcements', href: '/employee/announcements' },
    { icon: FileText, label: 'Documents', href: '/employee/documents' },
  ]
}

export function Sidebar({ role }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const items = menuItems[role]

  return (
    <motion.div
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className={cn(
        'bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 h-full flex flex-col transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold">HR Portal</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {items.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? 'default' : 'ghost'}
                className={cn(
                  'w-full justify-start',
                  collapsed && 'px-2'
                )}
              >
                <item.icon className={cn('w-4 h-4', !collapsed && 'mr-2')} />
                {!collapsed && item.label}
              </Button>
            </Link>
          )
        })}
      </nav>
    </motion.div>
  )
}