'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Clock, Calendar, TrendingUp, LogIn, LogOut, MapPin, Timer, Target, Award, CheckCircle } from 'lucide-react'
import { formatDateTime, formatDate } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'
import { useSession } from 'next-auth/react'

interface AttendanceRecord {
  id: string
  date: string
  status: string
  checkIn?: string
  checkOut?: string
  hoursWorked?: number
}

interface TodayAttendance {
  id?: string
  status?: string
  checkIn?: string
  checkOut?: string
  hoursWorked?: number
}

const statusColors = {
  PRESENT: 'default',
  LATE: 'secondary',
  ABSENT: 'destructive',
  HALF_DAY: 'outline',
  REMOTE: 'outline'
} as const

export default function EmployeeAttendancePage() {
  const { data: session } = useSession()
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([])
  const [todayAttendance, setTodayAttendance] = useState<TodayAttendance>({})
  const [isLoading, setIsLoading] = useState(true)
  const [isCheckingIn, setIsCheckingIn] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const { toast } = useToast()

  const [stats, setStats] = useState({
    totalDays: 0,
    presentDays: 0,
    lateDays: 0,
    avgHours: 0,
    attendanceRate: 0
  })

  useEffect(() => {
    if (session?.user?.id) {
      fetchAttendance()
      fetchTodayAttendance()
    }
  }, [session])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const fetchAttendance = async () => {
    try {
      const currentMonth = new Date().getMonth() + 1
      const currentYear = new Date().getFullYear()
      
      const response = await fetch(`/api/attendance?userId=${session?.user?.id}&month=${currentMonth}&year=${currentYear}`)
      if (response.ok) {
        const data = await response.json()
        setAttendance(data)
        calculateStats(data)
      }
    } catch (error) {
      console.error('Error fetching attendance:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchTodayAttendance = async () => {
    try {
      const today = new Date().toISOString().split('T')[0]
      const response = await fetch(`/api/attendance?userId=${session?.user?.id}&date=${today}`)
      if (response.ok) {
        const data = await response.json()
        if (data.length > 0) {
          setTodayAttendance(data[0])
        }
      }
    } catch (error) {
      console.error('Error fetching today attendance:', error)
    }
  }

  const calculateStats = (data: AttendanceRecord[]) => {
    const totalDays = data.length
    const presentDays = data.filter(record => record.status === 'PRESENT' || record.status === 'LATE').length
    const lateDays = data.filter(record => record.status === 'LATE').length
    const totalHours = data.reduce((sum, record) => sum + (record.hoursWorked || 0), 0)
    const avgHours = totalDays > 0 ? totalHours / totalDays : 0
    const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0

    setStats({
      totalDays,
      presentDays,
      lateDays,
      avgHours,
      attendanceRate
    })
  }

  const handleCheckIn = async () => {
    setIsCheckingIn(true)
    try {
      const response = await fetch('/api/attendance/checkin', {
        method: 'POST',
      })

      if (response.ok) {
        const data = await response.json()
        setTodayAttendance(data)
        toast({
          title: 'Success',
          description: 'Checked in successfully!',
        })
        fetchAttendance()
      } else {
        const error = await response.json()
        toast({
          title: 'Error',
          description: error.error || 'Failed to check in',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong',
        variant: 'destructive',
      })
    } finally {
      setIsCheckingIn(false)
    }
  }

  const handleCheckOut = async () => {
    setIsCheckingOut(true)
    try {
      const response = await fetch('/api/attendance/checkout', {
        method: 'POST',
      })

      if (response.ok) {
        const data = await response.json()
        setTodayAttendance(data)
        toast({
          title: 'Success',
          description: 'Checked out successfully!',
        })
        fetchAttendance()
      } else {
        const error = await response.json()
        toast({
          title: 'Error',
          description: error.error || 'Failed to check out',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong',
        variant: 'destructive',
      })
    } finally {
      setIsCheckingOut(false)
    }
  }

  return (
    <DashboardLayout requiredRole="EMPLOYEE">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 p-8 text-white"
        >
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">My Attendance</h1>
                <p className="text-green-100">
                  Track your daily attendance and working hours
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-green-300" />
                <span>{stats.attendanceRate}% attendance rate</span>
              </div>
              <div className="flex items-center space-x-2">
                <Timer className="h-4 w-4 text-blue-300" />
                <span>{stats.avgHours.toFixed(1)}h average daily</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4 text-purple-300" />
                <span>{stats.presentDays} days present</span>
              </div>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 backdrop-blur-sm" />
          <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-24 w-24 rounded-full bg-white/5 backdrop-blur-sm" />
        </motion.div>

        {/* Current Time & Check-in/out */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-t-lg">
              <CardTitle className="flex items-center space-x-2">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <span>Today's Attendance</span>
              </CardTitle>
              <CardDescription>
                {formatDate(new Date().toISOString())} • Live tracking
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Current Time Display */}
                <div className="text-center md:text-left">
                  <div className="relative">
                    <div className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {currentTime.toLocaleTimeString()}
                    </div>
                    <div className="flex items-center justify-center md:justify-start space-x-2 text-sm text-gray-600 dark:text-gray-300">
                      <MapPin className="w-4 h-4" />
                      <span>Office Location</span>
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {/* Check-in/out Actions */}
                <div className="flex flex-col items-center space-y-6">
                  {todayAttendance.status && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex items-center space-x-2"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <Badge 
                        variant={statusColors[todayAttendance.status as keyof typeof statusColors]} 
                        className="text-sm px-3 py-1"
                      >
                        {todayAttendance.status}
                      </Badge>
                    </motion.div>
                  )}

                  <div className="flex flex-col space-y-4 w-full max-w-xs">
                    {!todayAttendance.checkIn ? (
                      <Button 
                        onClick={handleCheckIn} 
                        disabled={isCheckingIn}
                        size="lg"
                        className="btn-gradient text-white w-full py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <LogIn className="w-5 h-5 mr-2" />
                        {isCheckingIn ? 'Checking In...' : 'Check In'}
                      </Button>
                    ) : !todayAttendance.checkOut ? (
                      <Button 
                        onClick={handleCheckOut} 
                        disabled={isCheckingOut}
                        variant="outline"
                        size="lg"
                        className="w-full py-4 text-lg font-semibold border-2 hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-all duration-300"
                      >
                        <LogOut className="w-5 h-5 mr-2" />
                        {isCheckingOut ? 'Checking Out...' : 'Check Out'}
                      </Button>
                    ) : (
                      <motion.div 
                        className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                      >
                        <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                        <div className="text-sm text-green-700 dark:text-green-300 font-medium">
                          Work completed for today
                        </div>
                        <div className="text-lg font-bold text-green-800 dark:text-green-200">
                          {todayAttendance.hoursWorked?.toFixed(1)}h worked
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {todayAttendance.checkIn && (
                    <motion.div 
                      className="text-center text-sm bg-gray-50 dark:bg-gray-800 p-3 rounded-lg w-full max-w-xs"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-gray-600 dark:text-gray-400">Check-in:</span>
                        <span className="font-medium">{formatDateTime(todayAttendance.checkIn).split(',')[1]}</span>
                      </div>
                      {todayAttendance.checkOut && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Check-out:</span>
                          <span className="font-medium">{formatDateTime(todayAttendance.checkOut).split(',')[1]}</span>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Days This Month',
              value: stats.totalDays,
              icon: Calendar,
              color: 'text-blue-600',
              bgColor: 'bg-blue-50 dark:bg-blue-900/20',
              change: 'Working days'
            },
            {
              title: 'Present Days',
              value: stats.presentDays,
              icon: CheckCircle,
              color: 'text-green-600',
              bgColor: 'bg-green-50 dark:bg-green-900/20',
              change: `${stats.attendanceRate}% rate`
            },
            {
              title: 'Late Arrivals',
              value: stats.lateDays,
              icon: Clock,
              color: 'text-orange-600',
              bgColor: 'bg-orange-50 dark:bg-orange-900/20',
              change: 'This month'
            },
            {
              title: 'Avg Hours/Day',
              value: `${stats.avgHours.toFixed(1)}h`,
              icon: Timer,
              color: 'text-purple-600',
              bgColor: 'bg-purple-50 dark:bg-purple-900/20',
              change: 'Daily average'
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="card-hover border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {stat.change}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Attendance History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Attendance History</CardTitle>
              <CardDescription>
                Your attendance records for this month
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-4 animate-pulse">
                      <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Check In</TableHead>
                      <TableHead>Check Out</TableHead>
                      <TableHead>Hours</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendance.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell>
                          {formatDate(record.date)}
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusColors[record.status as keyof typeof statusColors]}>
                            {record.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {record.checkIn ? formatDateTime(record.checkIn).split(',')[1] : '-'}
                        </TableCell>
                        <TableCell>
                          {record.checkOut ? formatDateTime(record.checkOut).split(',')[1] : '-'}
                        </TableCell>
                        <TableCell>
                          {record.hoursWorked ? `${record.hoursWorked.toFixed(1)}h` : '-'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}

              {!isLoading && attendance.length === 0 && (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    No attendance records
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Start by checking in to track your attendance.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}