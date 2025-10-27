'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Calendar, Clock, Users, TrendingUp, Search, Filter, Download } from 'lucide-react'
import { formatDateTime, formatDate } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'

interface AttendanceRecord {
  id: string
  date: string
  status: string
  checkIn?: string
  checkOut?: string
  hoursWorked?: number
  user: {
    id: string
    name: string
    email: string
    employeeId: string
    designation?: string
    department?: {
      name: string
    }
  }
}

const statusColors = {
  PRESENT: 'default',
  LATE: 'secondary',
  ABSENT: 'destructive',
  HALF_DAY: 'outline',
  REMOTE: 'outline'
} as const

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const { toast } = useToast()

  const [stats, setStats] = useState({
    totalEmployees: 0,
    present: 0,
    absent: 0,
    late: 0,
    attendanceRate: 0
  })

  useEffect(() => {
    fetchAttendance()
  }, [selectedDate])

  const fetchAttendance = async () => {
    try {
      setIsLoading(true)
      const params = new URLSearchParams()
      if (selectedDate) params.append('date', selectedDate)

      const response = await fetch(`/api/attendance?${params}`)
      if (response.ok) {
        const data = await response.json()
        setAttendance(data)
        calculateStats(data)
      } else {
        toast({
          title: 'Error',
          description: 'Failed to fetch attendance data',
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
      setIsLoading(false)
    }
  }

  const calculateStats = (data: AttendanceRecord[]) => {
    const present = data.filter(record => record.status === 'PRESENT').length
    const absent = data.filter(record => record.status === 'ABSENT').length
    const late = data.filter(record => record.status === 'LATE').length
    const total = data.length
    const attendanceRate = total > 0 ? Math.round(((present + late) / total) * 100) : 0

    setStats({
      totalEmployees: total,
      present,
      absent,
      late,
      attendanceRate
    })
  }

  const filteredAttendance = attendance.filter(record => {
    const matchesSearch = record.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         record.user.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         record.user.email.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = !selectedStatus || record.status === selectedStatus

    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout requiredRole="ADMIN">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Attendance Management</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Monitor and manage employee attendance
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Total Employees',
              value: stats.totalEmployees,
              icon: Users,
              color: 'text-blue-600'
            },
            {
              title: 'Present Today',
              value: stats.present,
              icon: Clock,
              color: 'text-green-600'
            },
            {
              title: 'Late Arrivals',
              value: stats.late,
              icon: TrendingUp,
              color: 'text-orange-600'
            },
            {
              title: 'Attendance Rate',
              value: `${stats.attendanceRate}%`,
              icon: Calendar,
              color: 'text-purple-600'
            }
          ].map((stat, index) => (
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
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[200px]">
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
                
                <div className="flex-1 min-w-[200px] relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search employees..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <Select value={selectedStatus || "all"} onValueChange={(value) => setSelectedStatus(value === "all" ? "" : value)}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="PRESENT">Present</SelectItem>
                    <SelectItem value="LATE">Late</SelectItem>
                    <SelectItem value="ABSENT">Absent</SelectItem>
                    <SelectItem value="HALF_DAY">Half Day</SelectItem>
                    <SelectItem value="REMOTE">Remote</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Attendance Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Attendance Records</CardTitle>
              <CardDescription>
                Attendance for {formatDate(selectedDate)}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-4 animate-pulse">
                      <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="w-1/4 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        <div className="w-1/3 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Check In</TableHead>
                      <TableHead>Check Out</TableHead>
                      <TableHead>Hours</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAttendance.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{record.user.name}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {record.user.employeeId} • {record.user.designation}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {record.user.department?.name || 'N/A'}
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

              {!isLoading && filteredAttendance.length === 0 && (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    No attendance records found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    No attendance data available for the selected date and filters.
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