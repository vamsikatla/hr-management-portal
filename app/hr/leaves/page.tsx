'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Calendar, Clock, CheckCircle, XCircle, Eye, MessageSquare } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'

interface LeaveRequest {
  id: string
  type: string
  startDate: string
  endDate: string
  days: number
  reason?: string
  status: string
  comments?: string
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

const leaveTypes = [
  { value: 'CASUAL', label: 'Casual Leave' },
  { value: 'SICK', label: 'Sick Leave' },
  { value: 'EARNED', label: 'Earned Leave' },
  { value: 'MATERNITY', label: 'Maternity Leave' },
  { value: 'PATERNITY', label: 'Paternity Leave' },
  { value: 'EMERGENCY', label: 'Emergency Leave' }
]

const statusColors = {
  PENDING: 'secondary',
  APPROVED: 'default',
  REJECTED: 'destructive'
} as const

export default function HRLeavesPage() {
  const [leaves, setLeaves] = useState<LeaveRequest[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedLeave, setSelectedLeave] = useState<LeaveRequest | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [actionType, setActionType] = useState<'approve' | 'reject'>('approve')
  const [comments, setComments] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusFilter, setStatusFilter] = useState('')
  const { toast } = useToast()

  const [stats, setStats] = useState({
    totalRequests: 0,
    pending: 0,
    approved: 0,
    rejected: 0
  })

  useEffect(() => {
    fetchLeaves()
  }, [statusFilter])

  const fetchLeaves = async () => {
    try {
      const params = new URLSearchParams()
      if (statusFilter) params.append('status', statusFilter)

      const response = await fetch(`/api/leaves?${params}`)
      if (response.ok) {
        const data = await response.json()
        setLeaves(data)
        calculateStats(data)
      } else {
        toast({
          title: 'Error',
          description: 'Failed to fetch leave requests',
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

  const calculateStats = (data: LeaveRequest[]) => {
    const totalRequests = data.length
    const pending = data.filter(leave => leave.status === 'PENDING').length
    const approved = data.filter(leave => leave.status === 'APPROVED').length
    const rejected = data.filter(leave => leave.status === 'REJECTED').length

    setStats({
      totalRequests,
      pending,
      approved,
      rejected
    })
  }

  const handleAction = (leave: LeaveRequest, action: 'approve' | 'reject') => {
    setSelectedLeave(leave)
    setActionType(action)
    setComments('')
    setIsDialogOpen(true)
  }

  const handleSubmit = async () => {
    if (!selectedLeave) return

    setIsSubmitting(true)
    try {
      const response = await fetch(`/api/leaves/${selectedLeave.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: actionType === 'approve' ? 'APPROVED' : 'REJECTED',
          comments
        }),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: `Leave request ${actionType === 'approve' ? 'approved' : 'rejected'} successfully!`,
        })
        setIsDialogOpen(false)
        fetchLeaves()
      } else {
        const error = await response.json()
        toast({
          title: 'Error',
          description: error.error || 'Failed to update leave request',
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

  const filteredLeaves = leaves

  return (
    <DashboardLayout requiredRole="HR">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Leave Management</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Review and approve employee leave requests
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Total Requests',
              value: stats.totalRequests,
              icon: Calendar,
              color: 'text-blue-600'
            },
            {
              title: 'Pending Review',
              value: stats.pending,
              icon: Clock,
              color: 'text-orange-600'
            },
            {
              title: 'Approved',
              value: stats.approved,
              icon: CheckCircle,
              color: 'text-green-600'
            },
            {
              title: 'Rejected',
              value: stats.rejected,
              icon: XCircle,
              color: 'text-red-600'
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
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="APPROVED">Approved</SelectItem>
                    <SelectItem value="REJECTED">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Leave Requests Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Leave Requests</CardTitle>
              <CardDescription>
                Review and manage employee leave applications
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
                      <TableHead>Type</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Days</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Applied</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLeaves.map((leave) => (
                      <TableRow key={leave.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{leave.user.name}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {leave.user.employeeId} • {leave.user.designation}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {leave.user.department?.name}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">
                              {leaveTypes.find(t => t.value === leave.type)?.label || leave.type}
                            </div>
                            {leave.reason && (
                              <div className="text-sm text-gray-600 dark:text-gray-300 truncate max-w-[200px]">
                                {leave.reason}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{formatDate(leave.startDate)}</div>
                            <div className="text-gray-600 dark:text-gray-300">
                              to {formatDate(leave.endDate)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{leave.days} day(s)</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusColors[leave.status as keyof typeof statusColors]}>
                            {leave.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {formatDate(leave.createdAt)}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            {leave.status === 'PENDING' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => handleAction(leave, 'approve')}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => handleAction(leave, 'reject')}
                                >
                                  <XCircle className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                            {leave.comments && (
                              <Button size="sm" variant="outline">
                                <MessageSquare className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}

              {!isLoading && filteredLeaves.length === 0 && (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    No leave requests found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    No leave requests match the selected filters.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Action Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {actionType === 'approve' ? 'Approve' : 'Reject'} Leave Request
              </DialogTitle>
              <DialogDescription>
                {selectedLeave && (
                  <>
                    {actionType === 'approve' ? 'Approve' : 'Reject'} leave request from{' '}
                    <strong>{selectedLeave.user.name}</strong> for{' '}
                    <strong>{selectedLeave.days} day(s)</strong> from{' '}
                    {formatDate(selectedLeave.startDate)} to {formatDate(selectedLeave.endDate)}
                  </>
                )}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Comments (Optional)</label>
                <Textarea
                  placeholder={`Add comments for ${actionType === 'approve' ? 'approval' : 'rejection'}...`}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows={3}
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                variant={actionType === 'approve' ? 'default' : 'destructive'}
              >
                {isSubmitting ? 'Processing...' : (actionType === 'approve' ? 'Approve' : 'Reject')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}