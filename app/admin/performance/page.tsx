'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { TrendingUp, Star, Users, Target, Award, BarChart3 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { formatDate } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'

interface PerformanceRecord {
  id: string
  period: string
  goals?: string
  achievements?: string
  rating?: number
  feedback?: string
  status: string
  createdAt: string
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
  DRAFT: 'outline',
  SUBMITTED: 'secondary',
  REVIEWED: 'default',
  APPROVED: 'default'
} as const

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

export default function AdminPerformancePage() {
  const [performances, setPerformances] = useState<PerformanceRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')
  const { toast } = useToast()

  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: 0,
    pendingReviews: 0,
    completedReviews: 0
  })

  const [chartData, setChartData] = useState({
    ratingDistribution: [] as Array<{ rating: string; count: number }>,
    departmentPerformance: [] as Array<{ department: string; avgRating: number; count: number }>
  })

  useEffect(() => {
    fetchPerformances()
  }, [statusFilter])

  const fetchPerformances = async () => {
    try {
      const params = new URLSearchParams()
      if (statusFilter) params.append('status', statusFilter)

      const response = await fetch(`/api/performance?${params}`)
      if (response.ok) {
        const data = await response.json()
        setPerformances(data)
        calculateStats(data)
        prepareChartData(data)
      } else {
        toast({
          title: 'Error',
          description: 'Failed to fetch performance records',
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

  const calculateStats = (data: PerformanceRecord[]) => {
    const totalReviews = data.length
    const ratingsData = data.filter(p => p.rating !== null && p.rating !== undefined)
    const averageRating = ratingsData.length > 0 
      ? ratingsData.reduce((sum, p) => sum + (p.rating || 0), 0) / ratingsData.length 
      : 0
    const pendingReviews = data.filter(p => p.status === 'DRAFT' || p.status === 'SUBMITTED').length
    const completedReviews = data.filter(p => p.status === 'REVIEWED' || p.status === 'APPROVED').length

    setStats({
      totalReviews,
      averageRating,
      pendingReviews,
      completedReviews
    })
  }

  const prepareChartData = (data: PerformanceRecord[]) => {
    // Rating distribution
    const ratingCounts = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 }
    data.forEach(p => {
      if (p.rating) {
        const rating = Math.round(p.rating).toString()
        if (rating in ratingCounts) {
          ratingCounts[rating as keyof typeof ratingCounts]++
        }
      }
    })

    const ratingDistribution = Object.entries(ratingCounts).map(([rating, count]) => ({
      rating: `${rating} Star${rating !== '1' ? 's' : ''}`,
      count
    }))

    // Department performance
    const departmentData: { [key: string]: { total: number; count: number } } = {}
    data.forEach(p => {
      if (p.rating && p.user.department) {
        const dept = p.user.department.name
        if (!departmentData[dept]) {
          departmentData[dept] = { total: 0, count: 0 }
        }
        departmentData[dept].total += p.rating
        departmentData[dept].count += 1
      }
    })

    const departmentPerformance = Object.entries(departmentData).map(([department, data]) => ({
      department,
      avgRating: data.count > 0 ? data.total / data.count : 0,
      count: data.count
    }))

    setChartData({
      ratingDistribution,
      departmentPerformance
    })
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ))
  }

  return (
    <DashboardLayout requiredRole="ADMIN">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Performance Analytics</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Comprehensive performance insights and analytics
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Total Reviews',
              value: stats.totalReviews,
              icon: BarChart3,
              color: 'text-blue-600'
            },
            {
              title: 'Average Rating',
              value: stats.averageRating.toFixed(1),
              icon: Star,
              color: 'text-yellow-600'
            },
            {
              title: 'Pending Reviews',
              value: stats.pendingReviews,
              icon: Target,
              color: 'text-orange-600'
            },
            {
              title: 'Completed Reviews',
              value: stats.completedReviews,
              icon: Award,
              color: 'text-green-600'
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

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Rating Distribution */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Rating Distribution</CardTitle>
                <CardDescription>
                  Distribution of performance ratings across the organization
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={chartData.ratingDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ rating, percent }) => `${rating} (${(percent * 100).toFixed(0)}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {chartData.ratingDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Department Performance */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>
                  Average performance ratings by department
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData.departmentPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="department" />
                    <YAxis domain={[0, 5]} />
                    <Tooltip />
                    <Bar dataKey="avgRating" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Select value={statusFilter || "all"} onValueChange={(value) => setStatusFilter(value === "all" ? "" : value)}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="DRAFT">Draft</SelectItem>
                    <SelectItem value="SUBMITTED">Submitted</SelectItem>
                    <SelectItem value="REVIEWED">Reviewed</SelectItem>
                    <SelectItem value="APPROVED">Approved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Performance Reviews Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Performance Reviews</CardTitle>
              <CardDescription>
                All performance evaluations across the organization
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-4 animate-pulse">
                      <div className="w-32 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Period</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {performances.map((performance) => (
                      <TableRow key={performance.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{performance.user.name}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {performance.user.employeeId} • {performance.user.designation}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{performance.period}</div>
                        </TableCell>
                        <TableCell>
                          {performance.user.department?.name || 'N/A'}
                        </TableCell>
                        <TableCell>
                          {performance.rating ? (
                            <div className="flex items-center space-x-2">
                              <div className="flex space-x-1">
                                {renderStars(Math.round(performance.rating))}
                              </div>
                              <span className="text-sm font-medium">
                                {performance.rating.toFixed(1)}
                              </span>
                            </div>
                          ) : (
                            '-'
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusColors[performance.status as keyof typeof statusColors]}>
                            {performance.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {formatDate(performance.createdAt)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}

              {!isLoading && performances.length === 0 && (
                <div className="text-center py-8">
                  <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    No performance reviews found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Performance reviews will appear here once they are created.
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