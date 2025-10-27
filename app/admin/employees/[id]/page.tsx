'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ArrowLeft, Edit, Mail, Phone, MapPin, Calendar, Building, User, Clock, DollarSign } from 'lucide-react'
import { formatDate, formatCurrency, getInitials } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'
import Link from 'next/link'

interface Employee {
  id: string
  name: string
  email: string
  phone?: string
  address?: string
  dateOfBirth?: string
  joinDate?: string
  salary?: number
  designation?: string
  employeeId?: string
  role: string
  isActive: boolean
  image?: string
  department?: {
    id: string
    name: string
  }
  manager?: {
    name: string
    email: string
  }
  subordinates?: Array<{
    id: string
    name: string
    email: string
    designation: string
  }>
}

interface AttendanceRecord {
  id: string
  date: string
  status: string
  checkIn?: string
  checkOut?: string
  hoursWorked?: number
}

interface LeaveRecord {
  id: string
  type: string
  startDate: string
  endDate: string
  days: number
  status: string
  reason?: string
}

export default function EmployeeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([])
  const [leaves, setLeaves] = useState<LeaveRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      fetchEmployee()
      fetchAttendance()
      fetchLeaves()
    }
  }, [params.id])

  const fetchEmployee = async () => {
    try {
      const response = await fetch(`/api/employees/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setEmployee(data)
      } else {
        toast({
          title: 'Error',
          description: 'Failed to fetch employee details',
          variant: 'destructive',
        })
        router.push('/admin/employees')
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

  const fetchAttendance = async () => {
    try {
      const currentMonth = new Date().getMonth() + 1
      const currentYear = new Date().getFullYear()
      const response = await fetch(`/api/attendance?userId=${params.id}&month=${currentMonth}&year=${currentYear}`)
      if (response.ok) {
        const data = await response.json()
        setAttendance(data.slice(0, 10)) // Show last 10 records
      }
    } catch (error) {
      console.error('Error fetching attendance:', error)
    }
  }

  const fetchLeaves = async () => {
    try {
      const response = await fetch(`/api/leaves?userId=${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setLeaves(data.slice(0, 10)) // Show last 10 records
      }
    } catch (error) {
      console.error('Error fetching leaves:', error)
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout requiredRole="ADMIN">
        <div className="space-y-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!employee) {
    return (
      <DashboardLayout requiredRole="ADMIN">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Employee Not Found</h2>
          <Button asChild>
            <Link href="/admin/employees">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Employees
            </Link>
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout requiredRole="ADMIN">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="icon" asChild>
              <Link href="/admin/employees">
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Employee Details</h1>
              <p className="text-gray-600 dark:text-gray-300">
                View and manage employee information
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href={`/admin/employees/${employee.id}/edit`}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Employee
            </Link>
          </Button>
        </motion.div>

        {/* Employee Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={employee.image || ''} alt={employee.name} />
                  <AvatarFallback className="text-2xl">
                    {getInitials(employee.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h2 className="text-2xl font-bold">{employee.name}</h2>
                    <Badge variant={employee.isActive ? 'default' : 'destructive'}>
                      {employee.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                    <Badge variant="outline">{employee.role}</Badge>
                  </div>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                    {employee.designation}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{employee.employeeId}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{employee.department?.name || 'N/A'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">
                        Joined {employee.joinDate ? formatDate(employee.joinDate) : 'N/A'}
                      </span>
                    </div>
                    {employee.salary && (
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{formatCurrency(employee.salary)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList>
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="attendance">Attendance</TabsTrigger>
              <TabsTrigger value="leaves">Leaves</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
            </TabsList>

            <TabsContent value="personal">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Email</p>
                        <p className="font-medium">{employee.email}</p>
                      </div>
                    </div>
                    {employee.phone && (
                      <div className="flex items-center space-x-3">
                        <Phone className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Phone</p>
                          <p className="font-medium">{employee.phone}</p>
                        </div>
                      </div>
                    )}
                    {employee.address && (
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Address</p>
                          <p className="font-medium">{employee.address}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Work Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Department</p>
                      <p className="font-medium">{employee.department?.name || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Designation</p>
                      <p className="font-medium">{employee.designation || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Manager</p>
                      <p className="font-medium">{employee.manager?.name || 'N/A'}</p>
                    </div>
                    {employee.dateOfBirth && (
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Date of Birth</p>
                        <p className="font-medium">{formatDate(employee.dateOfBirth)}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="attendance">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Attendance</CardTitle>
                  <CardDescription>Last 10 attendance records</CardDescription>
                </CardHeader>
                <CardContent>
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
                          <TableCell>{formatDate(record.date)}</TableCell>
                          <TableCell>
                            <Badge variant={record.status === 'PRESENT' ? 'default' : 'secondary'}>
                              {record.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {record.checkIn ? new Date(record.checkIn).toLocaleTimeString() : '-'}
                          </TableCell>
                          <TableCell>
                            {record.checkOut ? new Date(record.checkOut).toLocaleTimeString() : '-'}
                          </TableCell>
                          <TableCell>
                            {record.hoursWorked ? `${record.hoursWorked.toFixed(1)}h` : '-'}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="leaves">
              <Card>
                <CardHeader>
                  <CardTitle>Leave History</CardTitle>
                  <CardDescription>Recent leave requests</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Days</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Reason</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {leaves.map((leave) => (
                        <TableRow key={leave.id}>
                          <TableCell>{leave.type}</TableCell>
                          <TableCell>
                            {formatDate(leave.startDate)} - {formatDate(leave.endDate)}
                          </TableCell>
                          <TableCell>{leave.days}</TableCell>
                          <TableCell>
                            <Badge variant={leave.status === 'APPROVED' ? 'default' : 'secondary'}>
                              {leave.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-xs truncate">
                            {leave.reason || '-'}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="team">
              <Card>
                <CardHeader>
                  <CardTitle>Team Members</CardTitle>
                  <CardDescription>Direct reports</CardDescription>
                </CardHeader>
                <CardContent>
                  {employee.subordinates && employee.subordinates.length > 0 ? (
                    <div className="space-y-4">
                      {employee.subordinates.map((subordinate) => (
                        <div key={subordinate.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                          <Avatar>
                            <AvatarFallback>{getInitials(subordinate.name)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h4 className="font-medium">{subordinate.name}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              {subordinate.designation}
                            </p>
                            <p className="text-sm text-gray-500">{subordinate.email}</p>
                          </div>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/admin/employees/${subordinate.id}`}>
                              View
                            </Link>
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-gray-500 py-8">
                      No direct reports found.
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}