'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Settings, 
  Building, 
  Users, 
  Bell, 
  Shield, 
  Database,
  Mail,
  Calendar,
  DollarSign,
  Save,
  Plus,
  Trash2
} from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'

export default function AdminSettingsPage() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const [companySettings, setCompanySettings] = useState({
    name: 'TechCorp Solutions',
    address: '123 Business Street, Tech City, TC 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@techcorp.com',
    website: 'https://techcorp.com',
    logo: '',
    timezone: 'UTC-5',
    currency: 'USD'
  })

  const [workSettings, setWorkSettings] = useState({
    workingHours: '9',
    workingDays: '5',
    weekStart: 'Monday',
    lateThreshold: '15',
    overtimeRate: '1.5',
    probationPeriod: '90'
  })

  const [leaveSettings, setLeaveSettings] = useState({
    casualLeaves: '12',
    sickLeaves: '10',
    earnedLeaves: '15',
    maternityLeaves: '90',
    paternityLeaves: '15',
    carryForward: true,
    maxCarryForward: '5'
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    leaveApproval: true,
    attendanceAlerts: true,
    payrollReminders: true,
    performanceReviews: true
  })

  const [departments, setDepartments] = useState([
    { id: '1', name: 'Engineering', head: 'John Doe' },
    { id: '2', name: 'Human Resources', head: 'Jane Smith' },
    { id: '3', name: 'Sales', head: 'Mike Johnson' },
    { id: '4', name: 'Marketing', head: 'Sarah Wilson' }
  ])

  const [holidays, setHolidays] = useState([
    { id: '1', name: 'New Year', date: '2024-01-01', type: 'National' },
    { id: '2', name: 'Independence Day', date: '2024-07-04', type: 'National' },
    { id: '3', name: 'Christmas', date: '2024-12-25', type: 'National' }
  ])

  const handleSaveSettings = async (section: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast({
        title: 'Success',
        description: `${section} settings saved successfully!`,
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save settings. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <DashboardLayout requiredRole="ADMIN">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">System Settings</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Configure system-wide settings and preferences
          </p>
        </motion.div>

        {/* Settings Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Tabs defaultValue="company" className="space-y-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="company">Company</TabsTrigger>
              <TabsTrigger value="work">Work Rules</TabsTrigger>
              <TabsTrigger value="leaves">Leaves</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="departments">Departments</TabsTrigger>
              <TabsTrigger value="holidays">Holidays</TabsTrigger>
            </TabsList>

            {/* Company Settings */}
            <TabsContent value="company">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Building className="w-5 h-5" />
                    <span>Company Information</span>
                  </CardTitle>
                  <CardDescription>
                    Basic company details and branding
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <Input
                        id="companyName"
                        value={companySettings.name}
                        onChange={(e) => setCompanySettings(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="companyEmail">Email</Label>
                      <Input
                        id="companyEmail"
                        type="email"
                        value={companySettings.email}
                        onChange={(e) => setCompanySettings(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="companyPhone">Phone</Label>
                      <Input
                        id="companyPhone"
                        value={companySettings.phone}
                        onChange={(e) => setCompanySettings(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="companyWebsite">Website</Label>
                      <Input
                        id="companyWebsite"
                        value={companySettings.website}
                        onChange={(e) => setCompanySettings(prev => ({ ...prev, website: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select value={companySettings.timezone} onValueChange={(value) => setCompanySettings(prev => ({ ...prev, timezone: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                          <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                          <SelectItem value="UTC+0">GMT (UTC+0)</SelectItem>
                          <SelectItem value="UTC+5:30">India Standard Time (UTC+5:30)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select value={companySettings.currency} onValueChange={(value) => setCompanySettings(prev => ({ ...prev, currency: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="USD">US Dollar (USD)</SelectItem>
                          <SelectItem value="EUR">Euro (EUR)</SelectItem>
                          <SelectItem value="GBP">British Pound (GBP)</SelectItem>
                          <SelectItem value="INR">Indian Rupee (INR)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="companyAddress">Address</Label>
                    <Textarea
                      id="companyAddress"
                      value={companySettings.address}
                      onChange={(e) => setCompanySettings(prev => ({ ...prev, address: e.target.value }))}
                      rows={3}
                    />
                  </div>
                  <Button onClick={() => handleSaveSettings('Company')} disabled={isLoading}>
                    <Save className="w-4 h-4 mr-2" />
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Work Rules */}
            <TabsContent value="work">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Work Rules & Policies</span>
                  </CardTitle>
                  <CardDescription>
                    Configure working hours, attendance, and overtime policies
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="workingHours">Daily Working Hours</Label>
                      <Input
                        id="workingHours"
                        type="number"
                        value={workSettings.workingHours}
                        onChange={(e) => setWorkSettings(prev => ({ ...prev, workingHours: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="workingDays">Working Days per Week</Label>
                      <Input
                        id="workingDays"
                        type="number"
                        value={workSettings.workingDays}
                        onChange={(e) => setWorkSettings(prev => ({ ...prev, workingDays: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="weekStart">Week Starts On</Label>
                      <Select value={workSettings.weekStart} onValueChange={(value) => setWorkSettings(prev => ({ ...prev, weekStart: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Monday">Monday</SelectItem>
                          <SelectItem value="Sunday">Sunday</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lateThreshold">Late Threshold (minutes)</Label>
                      <Input
                        id="lateThreshold"
                        type="number"
                        value={workSettings.lateThreshold}
                        onChange={(e) => setWorkSettings(prev => ({ ...prev, lateThreshold: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="overtimeRate">Overtime Rate Multiplier</Label>
                      <Input
                        id="overtimeRate"
                        type="number"
                        step="0.1"
                        value={workSettings.overtimeRate}
                        onChange={(e) => setWorkSettings(prev => ({ ...prev, overtimeRate: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="probationPeriod">Probation Period (days)</Label>
                      <Input
                        id="probationPeriod"
                        type="number"
                        value={workSettings.probationPeriod}
                        onChange={(e) => setWorkSettings(prev => ({ ...prev, probationPeriod: e.target.value }))}
                      />
                    </div>
                  </div>
                  <Button onClick={() => handleSaveSettings('Work Rules')} disabled={isLoading}>
                    <Save className="w-4 h-4 mr-2" />
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Leave Settings */}
            <TabsContent value="leaves">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Leave Policies</span>
                  </CardTitle>
                  <CardDescription>
                    Configure leave types and annual allocations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="casualLeaves">Casual Leaves (per year)</Label>
                      <Input
                        id="casualLeaves"
                        type="number"
                        value={leaveSettings.casualLeaves}
                        onChange={(e) => setLeaveSettings(prev => ({ ...prev, casualLeaves: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sickLeaves">Sick Leaves (per year)</Label>
                      <Input
                        id="sickLeaves"
                        type="number"
                        value={leaveSettings.sickLeaves}
                        onChange={(e) => setLeaveSettings(prev => ({ ...prev, sickLeaves: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="earnedLeaves">Earned Leaves (per year)</Label>
                      <Input
                        id="earnedLeaves"
                        type="number"
                        value={leaveSettings.earnedLeaves}
                        onChange={(e) => setLeaveSettings(prev => ({ ...prev, earnedLeaves: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maternityLeaves">Maternity Leaves (days)</Label>
                      <Input
                        id="maternityLeaves"
                        type="number"
                        value={leaveSettings.maternityLeaves}
                        onChange={(e) => setLeaveSettings(prev => ({ ...prev, maternityLeaves: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="paternityLeaves">Paternity Leaves (days)</Label>
                      <Input
                        id="paternityLeaves"
                        type="number"
                        value={leaveSettings.paternityLeaves}
                        onChange={(e) => setLeaveSettings(prev => ({ ...prev, paternityLeaves: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxCarryForward">Max Carry Forward</Label>
                      <Input
                        id="maxCarryForward"
                        type="number"
                        value={leaveSettings.maxCarryForward}
                        onChange={(e) => setLeaveSettings(prev => ({ ...prev, maxCarryForward: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="carryForward"
                      checked={leaveSettings.carryForward}
                      onCheckedChange={(checked) => setLeaveSettings(prev => ({ ...prev, carryForward: checked }))}
                    />
                    <Label htmlFor="carryForward">Allow leave carry forward to next year</Label>
                  </div>
                  <Button onClick={() => handleSaveSettings('Leave Policies')} disabled={isLoading}>
                    <Save className="w-4 h-4 mr-2" />
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5" />
                    <span>Notification Settings</span>
                  </CardTitle>
                  <CardDescription>
                    Configure system notifications and alerts
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="emailNotifications">Email Notifications</Label>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Send notifications via email</p>
                      </div>
                      <Switch
                        id="emailNotifications"
                        checked={notificationSettings.emailNotifications}
                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, emailNotifications: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="pushNotifications">Push Notifications</Label>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Browser push notifications</p>
                      </div>
                      <Switch
                        id="pushNotifications"
                        checked={notificationSettings.pushNotifications}
                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, pushNotifications: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="leaveApproval">Leave Approval Alerts</Label>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Notify managers of pending leave requests</p>
                      </div>
                      <Switch
                        id="leaveApproval"
                        checked={notificationSettings.leaveApproval}
                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, leaveApproval: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="attendanceAlerts">Attendance Alerts</Label>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Alert for late arrivals and absences</p>
                      </div>
                      <Switch
                        id="attendanceAlerts"
                        checked={notificationSettings.attendanceAlerts}
                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, attendanceAlerts: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="payrollReminders">Payroll Reminders</Label>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Monthly payroll processing reminders</p>
                      </div>
                      <Switch
                        id="payrollReminders"
                        checked={notificationSettings.payrollReminders}
                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, payrollReminders: checked }))}
                      />
                    </div>
                  </div>
                  <Button onClick={() => handleSaveSettings('Notifications')} disabled={isLoading}>
                    <Save className="w-4 h-4 mr-2" />
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Departments */}
            <TabsContent value="departments">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Users className="w-5 h-5" />
                      <span>Departments</span>
                    </div>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Department
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    Manage organizational departments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {departments.map((dept) => (
                      <div key={dept.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{dept.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Head: {dept.head}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Holidays */}
            <TabsContent value="holidays">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5" />
                      <span>Company Holidays</span>
                    </div>
                    <Button size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Holiday
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    Manage company holidays and observances
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {holidays.map((holiday) => (
                      <div key={holiday.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{holiday.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {new Date(holiday.date).toLocaleDateString()} • {holiday.type}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}