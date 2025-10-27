'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { TrendingUp, Star, Plus, Users, Target, Award, BarChart3 } from 'lucide-react'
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

interface Employee {
  id: string
  name: string
  email: string
  employeeId: string
  designation?: string
  department?: {
    name: string
  }
}

const statusColors = {
  DRAFT: 'outline',
  SUBMITTED: 'secondary',
  REVIEWED: 'default',
  APPROVED: 'default'
} as const

export default function HRPerformancePage() {
  const [performances, setPerformances] = useState<PerformanceRecord[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusFilter, setStatusFilter] = useState('')
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    userId: '',
    period: '',
    goals: '',
    achievements: '',
    rating: '',
    feedback: ''
  })

  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: 0,
    pendingReviews: 0,
    completedReviews: 0
  })

  useEffect(() => {
    fetchPerformances()
    fetchEmployees()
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

  const fetchEmployees = async () => {
    try {
      const response = await fetch('/api/employees')
      if (response.ok) {
        const data = await response.json()
        setEmployees(data.filter((emp: Employee) => emp.designation))
      }
    } catch (error) {
      console.error('Error fetching employees:', error)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/performance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Performance review created successfully!',
        })
        setIsDialogOpen(false)
        setFormData({
          userId: '',
          period: '',
          goals: '',
          achievements: '',
          rating: '',
          feedback: ''
        })
        fetchPerformances()
      } else {
        const error = await response.json()
        toast({
          title: 'Error',
          description: error.error || 'Failed to create performance review',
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
      setIsSubmitting(false)
    }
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
    <DashboardLayout requiredRole="HR">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold">Performance Management</h1>
            <p className="text-gray-600 dark:text-gray-300">
              Manage employee performance reviews and evaluations
            </p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Review
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Create Performance Review</DialogTitle>
                <DialogDescription>
                  Create a new performance review for an employee
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="employee">Employee</Label>
                      <Select 
                        value={formData.userId} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, userId: value }))}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select employee" />
                        </SelectTrigger>
                        <SelectContent>
                          {employees.map((employee) => (
                            <SelectItem key={employee.id} value={employee.id}>
                              {employee.name} ({employee.employeeId})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="period">Review Period</Label>
                      <Input
                        id="period"
                        placeholder="e.g., Q1 2024, Jan-Mar 2024"
                        value={formData.period}
                        onChange={(e) => setFormData(prev => ({ ...prev, period: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="goals">Goals & Objectives</Label>
                    <Textarea
                      id="goals"
                      placeholder="List the goals and objectives for this review period"
                      value={formData.goals}
                      onChange={(e) => setFormData(prev => ({ ...prev, goals: e.target.value }))}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="achievements">Achievements & Accomplishments</Label>
                    <Textarea
                      id="achievements"
                      placeholder="Describe the employee's achievements and accomplishments"
                      value={formData.achievements}
                      onChange={(e) => setFormData(prev => ({ ...prev, achievements: e.target.value }))}
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="rating">Overall Rating (1-5)</Label>
                      <Select 
                        value={formData.rating} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, rating: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select rating" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 - Needs Improvement</SelectItem>
                          <SelectItem value="2">2 - Below Expectations</SelectItem>
                          <SelectItem value="3">3 - Meets Expectations</SelectItem>
                          <SelectItem value="4">4 - Exceeds Expectations</SelectItem>
                          <SelectItem value="5">5 - Outstanding</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="feedback">Feedback & Comments</Label>
                    <Textarea
                      id="feedback"
                      placeholder="Provide detailed feedback and suggestions for improvement"
                      value={formData.feedback}
                      onChange={(e) => setFormData(prev => ({ ...prev, feedback: e.target.value }))}
                      rows={4}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Review'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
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
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Performance Reviews</CardTitle>
              <CardDescription>
                Manage employee performance evaluations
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
                      <TableHead>Goals</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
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
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {performance.user.department?.name}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{performance.period}</div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs truncate">
                            {performance.goals || '-'}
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
                        <TableCell>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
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
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Get started by creating performance reviews for your team.
                  </p>
                  <Button onClick={() => setIsDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Review
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}