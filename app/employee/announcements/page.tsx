'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Megaphone, Search, Calendar, AlertCircle, Info, TrendingUp } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'

interface Announcement {
  id: string
  title: string
  content: string
  priority: string
  targetRoles?: string
  departments?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

const priorityColors = {
  LOW: 'outline',
  NORMAL: 'secondary',
  HIGH: 'default',
  URGENT: 'destructive'
} as const

const priorityIcons = {
  LOW: Info,
  NORMAL: Megaphone,
  HIGH: TrendingUp,
  URGENT: AlertCircle
}

export default function EmployeeAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [filteredAnnouncements, setFilteredAnnouncements] = useState<Announcement[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')
  const { toast } = useToast()

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  useEffect(() => {
    filterAnnouncements()
  }, [announcements, searchQuery, priorityFilter])

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch('/api/announcements?isActive=true')
      if (response.ok) {
        const data = await response.json()
        setAnnouncements(data)
      } else {
        toast({
          title: 'Error',
          description: 'Failed to fetch announcements',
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

  const filterAnnouncements = () => {
    let filtered = announcements

    if (searchQuery) {
      filtered = filtered.filter(announcement =>
        announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        announcement.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (priorityFilter) {
      filtered = filtered.filter(announcement => announcement.priority === priorityFilter)
    }

    setFilteredAnnouncements(filtered)
  }

  const getPriorityStats = () => {
    const stats = {
      total: announcements.length,
      urgent: announcements.filter(a => a.priority === 'URGENT').length,
      high: announcements.filter(a => a.priority === 'HIGH').length,
      normal: announcements.filter(a => a.priority === 'NORMAL').length,
      low: announcements.filter(a => a.priority === 'LOW').length
    }
    return stats
  }

  const stats = getPriorityStats()

  return (
    <DashboardLayout requiredRole="EMPLOYEE">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Company Announcements</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Stay updated with the latest company news and updates
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Total Announcements',
              value: stats.total,
              icon: Megaphone,
              color: 'text-blue-600'
            },
            {
              title: 'Urgent',
              value: stats.urgent,
              icon: AlertCircle,
              color: 'text-red-600'
            },
            {
              title: 'High Priority',
              value: stats.high,
              icon: TrendingUp,
              color: 'text-orange-600'
            },
            {
              title: 'Normal',
              value: stats.normal,
              icon: Info,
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

                <Select value={priorityFilter || "all"} onValueChange={(value) => setPriorityFilter(value === "all" ? "" : value)}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="All Priorities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="URGENT">Urgent</SelectItem>
                    <SelectItem value="HIGH">High</SelectItem>
                    <SelectItem value="NORMAL">Normal</SelectItem>
                    <SelectItem value="LOW">Low</SelectItem>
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
          transition={{ delay: 0.5 }}
        >
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="w-1/3 h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                      <div className="w-3/4 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAnnouncements.map((announcement, index) => {
                const PriorityIcon = priorityIcons[announcement.priority as keyof typeof priorityIcons]
                
                return (
                  <motion.div
                    key={announcement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-3">
                            <div className={`p-2 rounded-lg ${
                              announcement.priority === 'URGENT' ? 'bg-red-100 dark:bg-red-900' :
                              announcement.priority === 'HIGH' ? 'bg-orange-100 dark:bg-orange-900' :
                              announcement.priority === 'NORMAL' ? 'bg-blue-100 dark:bg-blue-900' :
                              'bg-gray-100 dark:bg-gray-800'
                            }`}>
                              <PriorityIcon className={`w-5 h-5 ${
                                announcement.priority === 'URGENT' ? 'text-red-600 dark:text-red-400' :
                                announcement.priority === 'HIGH' ? 'text-orange-600 dark:text-orange-400' :
                                announcement.priority === 'NORMAL' ? 'text-blue-600 dark:text-blue-400' :
                                'text-gray-600 dark:text-gray-400'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <CardTitle className="text-xl mb-2">{announcement.title}</CardTitle>
                              <div className="flex items-center space-x-2 mb-2">
                                <Badge variant={priorityColors[announcement.priority as keyof typeof priorityColors]}>
                                  {announcement.priority}
                                </Badge>
                                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                                  <Calendar className="w-4 h-4 mr-1" />
                                  {formatDate(announcement.createdAt)}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="prose dark:prose-invert max-w-none">
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            {announcement.content}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          )}

          {!isLoading && filteredAnnouncements.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Megaphone className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  No announcements found
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {searchQuery || priorityFilter 
                    ? 'No announcements match your current filters.'
                    : 'There are no active announcements at the moment.'
                  }
                </p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  )
}