'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { 
  Megaphone, 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  Calendar,
  Users,
  AlertCircle,
  Bell,
  Clock,
  Target
} from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'

interface Announcement {
  id: string
  title: string
  content: string
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
  targetRole?: 'ADMIN' | 'HR' | 'EMPLOYEE' | null
  isActive: boolean
  createdAt: string
  updatedAt: string
  createdBy: string
  expiresAt?: string
  viewCount: number
}

const priorityColors = {
  LOW: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
  NORMAL: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  HIGH: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  URGENT: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
} as const

const priorityIcons = {
  LOW: Clock,
  NORMAL: Bell,
  HIGH: AlertCircle,
  URGENT: AlertCircle
}

// Sample announcements data
const sampleAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'New Health Insurance Policy',
    content: 'We are excited to announce our enhanced health insurance coverage starting next month.',
    priority: 'HIGH',
    targetRole: null,
    isActive: true,
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    createdBy: 'HR Admin',
    expiresAt: '2024-02-20T23:59:59Z',
    viewCount: 156
  },
  {
    id: '2',
    title: 'Team Building Event - February 15th',
    content: 'Join us for our annual team building event on February 15th at Central Park.',
    priority: 'NORMAL',
    targetRole: 'EMPLOYEE',
    isActive: true,
    createdAt: '2024-01-18T14:30:00Z',
    updatedAt: '2024-01-18T14:30:00Z',
    createdBy: 'HR Manager',
    expiresAt: '2024-02-15T23:59:59Z',
    viewCount: 89
  }
]

export default function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(sampleAnnouncements)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedRole, setSelectedRole] = useState('all')
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    priority: 'NORMAL' as 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT',
    targetRole: 'everyone' as 'ADMIN' | 'HR' | 'EMPLOYEE' | 'everyone',
    expiresAt: ''
  })

  const [stats, setStats] = useState({
    totalAnnouncements: 0,
    activeAnnouncements: 0,
    totalViews: 0,
    urgentAnnouncements: 0
  })

  useEffect(() => {
    calculateStats()
  }, [announcements])

  const calculateStats = () => {
    setStats({
      totalAnnouncements: announcements.length,
      activeAnnouncements: announcements.filter(a => a.isActive).length,
      totalViews: announcements.reduce((sum, a) => sum + a.viewCount, 0),
      urgentAnnouncements: announcements.filter(a => a.priority === 'URGENT' && a.isActive).length
    })
  } 
 const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = searchQuery === '' || 
      announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.content.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesPriority = selectedPriority === 'all' || announcement.priority === selectedPriority
    const matchesRole = selectedRole === 'all' || 
      (selectedRole === 'ALL' && !announcement.targetRole) ||
      announcement.targetRole === selectedRole
    
    return matchesSearch && matchesPriority && matchesRole
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      const newAnnouncement: Announcement = {
        id: Date.now().toString(),
        title: formData.title,
        content: formData.content,
        priority: formData.priority,
        targetRole: formData.targetRole === 'everyone' ? null : (formData.targetRole as 'ADMIN' | 'HR' | 'EMPLOYEE'),
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'Current Admin',
        expiresAt: formData.expiresAt || undefined,
        viewCount: 0
      }

      setAnnouncements(prev => [newAnnouncement, ...prev])
      setIsCreateDialogOpen(false)
      resetForm()

      toast({
        title: 'Success',
        description: 'Announcement created successfully!',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create announcement',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (announcement: Announcement) => {
    setFormData({
      title: announcement.title,
      content: announcement.content,
      priority: announcement.priority,
      targetRole: announcement.targetRole || 'everyone',
      expiresAt: announcement.expiresAt ? announcement.expiresAt.split('T')[0] : ''
    })
    setIsCreateDialogOpen(true)
  }

  const handleDelete = async (announcementId: string) => {
    if (!confirm('Are you sure you want to delete this announcement?')) return

    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setAnnouncements(prev => prev.filter(a => a.id !== announcementId))
      
      toast({
        title: 'Success',
        description: 'Announcement deleted successfully!',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete announcement',
        variant: 'destructive',
      })
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      priority: 'NORMAL' as 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT',
      targetRole: 'everyone' as 'ADMIN' | 'HR' | 'EMPLOYEE' | 'everyone',
      expiresAt: ''
    })
  }

  return (
    <DashboardLayout requiredRole="ADMIN">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 p-8 text-white"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <Megaphone className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Announcements Management</h1>
                  <p className="text-orange-100">
                    Create and manage company-wide announcements
                  </p>
                </div>
              </div>
              <Button className="bg-white text-orange-600 hover:bg-gray-100" onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Announcement
              </Button>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 backdrop-blur-sm" />
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Total Announcements',
              value: stats.totalAnnouncements,
              icon: Megaphone,
              color: 'text-blue-600',
              bgColor: 'bg-blue-50 dark:bg-blue-900/20'
            },
            {
              title: 'Active Announcements',
              value: stats.activeAnnouncements,
              icon: Bell,
              color: 'text-green-600',
              bgColor: 'bg-green-50 dark:bg-green-900/20'
            },
            {
              title: 'Total Views',
              value: stats.totalViews,
              icon: Eye,
              color: 'text-purple-600',
              bgColor: 'bg-purple-50 dark:bg-purple-900/20'
            },
            {
              title: 'Urgent Announcements',
              value: stats.urgentAnnouncements,
              icon: AlertCircle,
              color: 'text-red-600',
              bgColor: 'bg-red-50 dark:bg-red-900/20'
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="card-hover border-0 shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>     
   {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-primary" />
                <span>Search & Filter</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[300px] relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search announcements..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="All Priorities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="LOW">Low</SelectItem>
                    <SelectItem value="NORMAL">Normal</SelectItem>
                    <SelectItem value="HIGH">High</SelectItem>
                    <SelectItem value="URGENT">Urgent</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="All Roles" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="ALL">Everyone</SelectItem>
                    <SelectItem value="ADMIN">Admin</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                    <SelectItem value="EMPLOYEE">Employee</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Announcements List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="space-y-4">
            {filteredAnnouncements.map((announcement, index) => {
              const PriorityIcon = priorityIcons[announcement.priority]
              return (
                <motion.div
                  key={announcement.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`card-hover border-0 shadow-lg ${!announcement.isActive ? 'opacity-60' : ''}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className={`p-2 rounded-lg ${priorityColors[announcement.priority]}`}>
                            <PriorityIcon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <CardTitle className="text-lg">{announcement.title}</CardTitle>
                              <Badge variant="outline" className={priorityColors[announcement.priority]}>
                                {announcement.priority}
                              </Badge>
                              {announcement.targetRole && (
                                <Badge variant="secondary">
                                  <Target className="w-3 h-3 mr-1" />
                                  {announcement.targetRole}
                                </Badge>
                              )}
                              {!announcement.isActive && (
                                <Badge variant="destructive">Inactive</Badge>
                              )}
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                              {announcement.content}
                            </p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                Created: {formatDate(announcement.createdAt)}
                              </div>
                              <div className="flex items-center">
                                <Eye className="w-4 h-4 mr-1" />
                                {announcement.viewCount} views
                              </div>
                              <div className="flex items-center">
                                <Users className="w-4 h-4 mr-1" />
                                By: {announcement.createdBy}
                              </div>
                              {announcement.expiresAt && (
                                <div className="flex items-center">
                                  <Clock className="w-4 h-4 mr-1" />
                                  Expires: {formatDate(announcement.expiresAt)}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(announcement)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(announcement.id)}
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {filteredAnnouncements.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Megaphone className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                No announcements found
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {searchQuery || (selectedPriority !== 'all') || (selectedRole !== 'all')
                  ? "Try adjusting your search criteria" 
                  : "Create your first announcement to get started"
                }
              </p>
              <Button onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Announcement
              </Button>
            </motion.div>
          )}
        </motion.div>        {/*
 Create Dialog */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Announcement</DialogTitle>
              <DialogDescription>
                Create a new announcement for your organization
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter announcement title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    placeholder="Enter announcement content"
                    value={formData.content}
                    onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                    rows={4}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select 
                      value={formData.priority} 
                      onValueChange={(value: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT') => setFormData(prev => ({ ...prev, priority: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="LOW">Low</SelectItem>
                        <SelectItem value="NORMAL">Normal</SelectItem>
                        <SelectItem value="HIGH">High</SelectItem>
                        <SelectItem value="URGENT">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="targetRole">Target Audience</Label>
                    <Select 
                      value={formData.targetRole} 
                      onValueChange={(value: 'ADMIN' | 'HR' | 'EMPLOYEE' | 'everyone') => setFormData(prev => ({ ...prev, targetRole: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Everyone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="everyone">Everyone</SelectItem>
                        <SelectItem value="ADMIN">Admin Only</SelectItem>
                        <SelectItem value="HR">HR Only</SelectItem>
                        <SelectItem value="EMPLOYEE">Employees Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expiresAt">Expiration Date (Optional)</Label>
                  <Input
                    id="expiresAt"
                    type="date"
                    value={formData.expiresAt}
                    onChange={(e) => setFormData(prev => ({ ...prev, expiresAt: e.target.value }))}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating...' : 'Create Announcement'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}