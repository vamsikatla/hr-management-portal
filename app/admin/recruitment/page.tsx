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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Briefcase, 
  Plus, 
  Users, 
  Eye, 
  Edit, 
  Trash2,
  MapPin,
  DollarSign,
  Calendar,
  FileText,
  TrendingUp,
  Building,
  Clock,
  Star,
  Filter,
  Search,
  UserCheck,
  UserX,
  Send
} from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'

interface Job {
  id: string
  title: string
  description: string
  requirements?: string
  location?: string
  salary?: string
  type: string
  status: string
  createdAt: string
  department: {
    id: string
    name: string
  }
  _count: {
    applications: number
  }
  applications?: JobApplication[]
}

interface JobApplication {
  id: string
  name: string
  email: string
  phone?: string
  resume?: string
  coverLetter?: string
  status: string
  appliedAt: string
  experience?: string
  skills?: string[]
}

interface Department {
  id: string
  name: string
}

const jobTypes = [
  { value: 'FULL_TIME', label: 'Full Time' },
  { value: 'PART_TIME', label: 'Part Time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'INTERNSHIP', label: 'Internship' }
]

const statusColors = {
  ACTIVE: 'default',
  CLOSED: 'secondary',
  DRAFT: 'outline'
} as const

const applicationStatusColors = {
  APPLIED: 'secondary',
  SHORTLISTED: 'default',
  INTERVIEWED: 'outline',
  SELECTED: 'default',
  REJECTED: 'destructive'
} as const

// Sample data
const sampleJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    description: 'We are looking for an experienced software engineer to join our development team.',
    requirements: 'Bachelor\'s degree in Computer Science, 5+ years experience with React, Node.js',
    location: 'San Francisco, CA',
    salary: '$120,000 - $150,000',
    type: 'FULL_TIME',
    status: 'ACTIVE',
    createdAt: '2024-01-15T10:00:00Z',
    department: { id: '1', name: 'Engineering' },
    _count: { applications: 23 }
  },
  {
    id: '2',
    title: 'Marketing Manager',
    description: 'Lead our marketing initiatives and drive brand awareness.',
    requirements: 'MBA preferred, 3+ years marketing experience, digital marketing expertise',
    location: 'New York, NY',
    salary: '$80,000 - $100,000',
    type: 'FULL_TIME',
    status: 'ACTIVE',
    createdAt: '2024-01-10T14:30:00Z',
    department: { id: '2', name: 'Marketing' },
    _count: { applications: 15 }
  }
]

const sampleApplications: JobApplication[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    status: 'APPLIED',
    appliedAt: '2024-01-20T09:00:00Z',
    experience: '5 years',
    skills: ['React', 'Node.js', 'TypeScript']
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 987-6543',
    status: 'SHORTLISTED',
    appliedAt: '2024-01-18T11:30:00Z',
    experience: '7 years',
    skills: ['React', 'Python', 'AWS']
  }
]

export default function AdminRecruitmentPage() {
  const [jobs, setJobs] = useState<Job[]>(sampleJobs)
  const [departments, setDepartments] = useState<Department[]>([
    { id: '1', name: 'Engineering' },
    { id: '2', name: 'Marketing' },
    { id: '3', name: 'Sales' },
    { id: '4', name: 'HR' }
  ])
  const [applications, setApplications] = useState<JobApplication[]>(sampleApplications)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isJobDialogOpen, setIsJobDialogOpen] = useState(false)
  const [isApplicationsDialogOpen, setIsApplicationsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requirements: '',
    location: '',
    salary: '',
    type: 'FULL_TIME',
    departmentId: ''
  })

  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    pendingApplications: 0,
    shortlistedCandidates: 0,
    selectedCandidates: 0
  })

  useEffect(() => {
    calculateStats()
  }, [jobs, applications])

  const calculateStats = () => {
    const totalJobs = jobs.length
    const activeJobs = jobs.filter(job => job.status === 'ACTIVE').length
    const totalApplications = applications.length
    const pendingApplications = applications.filter(app => app.status === 'APPLIED').length
    const shortlistedCandidates = applications.filter(app => app.status === 'SHORTLISTED').length
    const selectedCandidates = applications.filter(app => app.status === 'SELECTED').length

    setStats({
      totalJobs,
      activeJobs,
      totalApplications,
      pendingApplications,
      shortlistedCandidates,
      selectedCandidates
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      const newJob: Job = {
        id: Date.now().toString(),
        title: formData.title,
        description: formData.description,
        requirements: formData.requirements,
        location: formData.location,
        salary: formData.salary,
        type: formData.type,
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
        department: departments.find(d => d.id === formData.departmentId) || departments[0],
        _count: { applications: 0 }
      }

      setJobs(prev => [newJob, ...prev])
      setIsJobDialogOpen(false)
      setFormData({
        title: '',
        description: '',
        requirements: '',
        location: '',
        salary: '',
        type: 'FULL_TIME',
        departmentId: ''
      })

      toast({
        title: 'Success',
        description: 'Job posted successfully!',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to post job',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleViewApplications = (job: Job) => {
    setSelectedJob(job)
    setIsApplicationsDialogOpen(true)
  }

  const handleApplicationStatusChange = (applicationId: string, newStatus: string) => {
    setApplications(prev => prev.map(app => 
      app.id === applicationId ? { ...app, status: newStatus } : app
    ))

    toast({
      title: 'Status Updated',
      description: `Application status changed to ${newStatus}`,
    })
  }

  return (
    <DashboardLayout requiredRole="ADMIN">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <Briefcase className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Recruitment Management</h1>
                  <p className="text-blue-100">
                    Manage job postings and track applications
                  </p>
                </div>
              </div>
              <Button className="bg-white text-blue-600 hover:bg-gray-100" onClick={() => setIsJobDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Post New Job
              </Button>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 backdrop-blur-sm" />
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {[
            {
              title: 'Total Jobs',
              value: stats.totalJobs,
              icon: Briefcase,
              color: 'text-blue-600',
              bgColor: 'bg-blue-50 dark:bg-blue-900/20'
            },
            {
              title: 'Active Jobs',
              value: stats.activeJobs,
              icon: TrendingUp,
              color: 'text-green-600',
              bgColor: 'bg-green-50 dark:bg-green-900/20'
            },
            {
              title: 'Applications',
              value: stats.totalApplications,
              icon: FileText,
              color: 'text-purple-600',
              bgColor: 'bg-purple-50 dark:bg-purple-900/20'
            },
            {
              title: 'Pending Review',
              value: stats.pendingApplications,
              icon: Clock,
              color: 'text-orange-600',
              bgColor: 'bg-orange-50 dark:bg-orange-900/20'
            },
            {
              title: 'Shortlisted',
              value: stats.shortlistedCandidates,
              icon: UserCheck,
              color: 'text-indigo-600',
              bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
            },
            {
              title: 'Selected',
              value: stats.selectedCandidates,
              icon: Star,
              color: 'text-yellow-600',
              bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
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
                  <CardTitle className="text-xs font-medium text-gray-600 dark:text-gray-300">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-1.5 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-3 w-3 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Tabs defaultValue="jobs" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="jobs">Job Postings</TabsTrigger>
              <TabsTrigger value="applications">Applications</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Jobs Tab */}
            <TabsContent value="jobs">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Building className="h-5 w-5 text-primary" />
                    <span>Job Postings</span>
                  </CardTitle>
                  <CardDescription>
                    Manage your active job postings and requirements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {jobs.map((job, index) => (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold">{job.title}</h3>
                              <Badge variant={statusColors[job.status as keyof typeof statusColors]}>
                                {job.status}
                              </Badge>
                              <Badge variant="outline">
                                {jobTypes.find(t => t.value === job.type)?.label}
                              </Badge>
                            </div>
                            
                            <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                              {job.description}
                            </p>
                            
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center">
                                <Building className="w-4 h-4 mr-1" />
                                {job.department.name}
                              </div>
                              {job.location && (
                                <div className="flex items-center">
                                  <MapPin className="w-4 h-4 mr-1" />
                                  {job.location}
                                </div>
                              )}
                              {job.salary && (
                                <div className="flex items-center">
                                  <DollarSign className="w-4 h-4 mr-1" />
                                  {job.salary}
                                </div>
                              )}
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                {formatDate(job.createdAt)}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewApplications(job)}
                            >
                              <Users className="w-4 h-4 mr-1" />
                              {job._count.applications} Applications
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Applications Tab */}
            <TabsContent value="applications">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>All Applications</span>
                  </CardTitle>
                  <CardDescription>
                    Review and manage job applications
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {applications.map((application, index) => (
                      <motion.div
                        key={application.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold">{application.name}</h3>
                              <Badge variant={applicationStatusColors[application.status as keyof typeof applicationStatusColors]}>
                                {application.status}
                              </Badge>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                              <div>Email: {application.email}</div>
                              <div>Phone: {application.phone}</div>
                              <div>Experience: {application.experience}</div>
                              <div>Applied: {formatDate(application.appliedAt)}</div>
                            </div>
                            
                            {application.skills && (
                              <div className="mt-2">
                                <div className="flex flex-wrap gap-1">
                                  {application.skills.map((skill) => (
                                    <Badge key={skill} variant="outline" className="text-xs">
                                      {skill}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Select
                              value={application.status}
                              onValueChange={(value) => handleApplicationStatusChange(application.id, value)}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="APPLIED">Applied</SelectItem>
                                <SelectItem value="SHORTLISTED">Shortlisted</SelectItem>
                                <SelectItem value="INTERVIEWED">Interviewed</SelectItem>
                                <SelectItem value="SELECTED">Selected</SelectItem>
                                <SelectItem value="REJECTED">Rejected</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Send className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Recruitment Funnel</CardTitle>
                    <CardDescription>Application status breakdown</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { status: 'Applied', count: stats.pendingApplications, color: 'bg-blue-500' },
                        { status: 'Shortlisted', count: stats.shortlistedCandidates, color: 'bg-yellow-500' },
                        { status: 'Selected', count: stats.selectedCandidates, color: 'bg-green-500' }
                      ].map((item) => (
                        <div key={item.status} className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded ${item.color}`} />
                          <div className="flex-1 flex justify-between">
                            <span>{item.status}</span>
                            <span className="font-semibold">{item.count}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Department Hiring</CardTitle>
                    <CardDescription>Jobs by department</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {departments.map((dept) => {
                        const jobCount = jobs.filter(job => job.department.id === dept.id).length
                        return (
                          <div key={dept.id} className="flex items-center justify-between">
                            <span>{dept.name}</span>
                            <Badge variant="secondary">{jobCount} jobs</Badge>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Job Creation Dialog */}
        <Dialog open={isJobDialogOpen} onOpenChange={setIsJobDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Post New Job</DialogTitle>
              <DialogDescription>
                Create a new job posting to attract candidates
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Job Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Senior Software Developer"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Select 
                      value={formData.departmentId} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, departmentId: value }))}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept.id} value={dept.id}>
                            {dept.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Job Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the role, responsibilities, and what you're looking for..."
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requirements">Requirements</Label>
                  <Textarea
                    id="requirements"
                    placeholder="List the required skills, experience, and qualifications..."
                    value={formData.requirements}
                    onChange={(e) => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="e.g., New York, Remote"
                      value={formData.location}
                      onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="salary">Salary Range</Label>
                    <Input
                      id="salary"
                      placeholder="e.g., $80k - $120k"
                      value={formData.salary}
                      onChange={(e) => setFormData(prev => ({ ...prev, salary: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="type">Job Type</Label>
                    <Select 
                      value={formData.type} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {jobTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsJobDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Posting...' : 'Post Job'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}