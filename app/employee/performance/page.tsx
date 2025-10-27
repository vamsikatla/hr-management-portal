'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { TrendingUp, Star, Target, Award, Calendar, BarChart3 } from 'lucide-react'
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
  updatedAt: string
}

const statusColors = {
  DRAFT: 'outline',
  SUBMITTED: 'secondary',
  REVIEWED: 'default',
  APPROVED: 'default'
} as const

export default function EmployeePerformancePage() {
  const [performances, setPerformances] = useState<PerformanceRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: 0,
    completedGoals: 0,
    pendingReviews: 0
  })

  useEffect(() => {
    fetchPerformances()
  }, [])

  const fetchPerformances = async () => {
    try {
      const response = await fetch('/api/performance')
      if (response.ok) {
        const data = await response.json()
        setPerformances(data)
        calculateStats(data)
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
    const completedGoals = data.filter(p => p.status === 'APPROVED').length
    const pendingReviews = data.filter(p => p.status === 'DRAFT' || p.status === 'SUBMITTED').length

    setStats({
      totalReviews,
      averageRating,
      completedGoals,
      pendingReviews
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
    <DashboardLayout requiredRole="EMPLOYEE">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">My Performance</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your performance reviews and achievements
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
              title: 'Completed Goals',
              value: stats.completedGoals,
              icon: Target,
              color: 'text-green-600'
            },
            {
              title: 'Pending Reviews',
              value: stats.pendingReviews,
              icon: Calendar,
              color: 'text-orange-600'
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

        {/* Performance Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Performance Overview</CardTitle>
              <CardDescription>
                Your performance journey and growth
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 border rounded-lg">
                  <Award className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Overall Rating</h3>
                  <div className="flex justify-center space-x-1 mb-2">
                    {renderStars(Math.round(stats.averageRating))}
                  </div>
                  <p className="text-2xl font-bold text-yellow-600">
                    {stats.averageRating.toFixed(1)}/5.0
                  </p>
                </div>

                <div className="text-center p-6 border rounded-lg">
                  <Target className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Goal Achievement</h3>
                  <p className="text-2xl font-bold text-green-600">
                    {stats.totalReviews > 0 ? Math.round((stats.completedGoals / stats.totalReviews) * 100) : 0}%
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {stats.completedGoals} of {stats.totalReviews} goals completed
                  </p>
                </div>

                <div className="text-center p-6 border rounded-lg">
                  <TrendingUp className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Growth Trend</h3>
                  <p className="text-2xl font-bold text-blue-600">
                    {stats.averageRating >= 4 ? 'Excellent' : stats.averageRating >= 3 ? 'Good' : 'Improving'}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Performance trajectory
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Performance History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Performance History</CardTitle>
              <CardDescription>
                Your performance reviews and feedback
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-4 animate-pulse">
                      <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="w-32 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Period</TableHead>
                      <TableHead>Goals</TableHead>
                      <TableHead>Achievements</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {performances.map((performance) => (
                      <TableRow key={performance.id}>
                        <TableCell>
                          <div className="font-medium">{performance.period}</div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs truncate">
                            {performance.goals || '-'}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs truncate">
                            {performance.achievements || '-'}
                          </div>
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
                    No performance records
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Your performance reviews will appear here once they are created.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Feedback */}
        {performances.length > 0 && performances[0].feedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Latest Feedback</CardTitle>
                <CardDescription>
                  Recent feedback from your manager
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    "{performances[0].feedback}"
                  </p>
                  <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                    - Performance Review for {performances[0].period}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}