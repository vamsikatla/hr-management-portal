'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DollarSign, Plus, Download, Calendar, TrendingUp, Users, FileText } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'

interface PayrollRecord {
  id: string
  month: string
  year: number
  basicSalary: number
  hra: number
  allowances: number
  bonus: number
  overtime: number
  deductions: number
  tax: number
  pf: number
  netSalary: number
  status: string
  generatedAt: string
  paidAt?: string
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
  salary?: number
  designation?: string
  department?: {
    name: string
  }
}

const statusColors = {
  PENDING: 'secondary',
  PROCESSED: 'outline',
  PAID: 'default'
} as const

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

export default function AdminPayrollPage() {
  const [payrolls, setPayrolls] = useState<PayrollRecord[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth().toString())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString())
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    userId: '',
    month: months[new Date().getMonth()],
    year: new Date().getFullYear().toString(),
    basicSalary: '',
    hra: '',
    allowances: '',
    bonus: '',
    overtime: '',
    deductions: '',
    tax: '',
    pf: ''
  })

  const [stats, setStats] = useState({
    totalPayrolls: 0,
    totalAmount: 0,
    pendingPayrolls: 0,
    processedPayrolls: 0
  })

  useEffect(() => {
    fetchPayrolls()
    fetchEmployees()
  }, [selectedMonth, selectedYear])

  const fetchPayrolls = async () => {
    try {
      const params = new URLSearchParams()
      if (selectedMonth !== 'all') params.append('month', months[parseInt(selectedMonth)])
      if (selectedYear !== 'all') params.append('year', selectedYear)

      const response = await fetch(`/api/payroll?${params}`)
      if (response.ok) {
        const data = await response.json()
        setPayrolls(data)
        calculateStats(data)
      } else {
        toast({
          title: 'Error',
          description: 'Failed to fetch payroll data',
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
        setEmployees(data.filter((emp: Employee) => emp.salary))
      }
    } catch (error) {
      console.error('Error fetching employees:', error)
    }
  }

  const calculateStats = (data: PayrollRecord[]) => {
    const totalPayrolls = data.length
    const totalAmount = data.reduce((sum, payroll) => sum + payroll.netSalary, 0)
    const pendingPayrolls = data.filter(p => p.status === 'PENDING').length
    const processedPayrolls = data.filter(p => p.status === 'PROCESSED' || p.status === 'PAID').length

    setStats({
      totalPayrolls,
      totalAmount,
      pendingPayrolls,
      processedPayrolls
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/payroll', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Payroll generated successfully!',
        })
        setIsDialogOpen(false)
        setFormData({
          userId: '',
          month: months[new Date().getMonth()],
          year: new Date().getFullYear().toString(),
          basicSalary: '',
          hra: '',
          allowances: '',
          bonus: '',
          overtime: '',
          deductions: '',
          tax: '',
          pf: ''
        })
        fetchPayrolls()
      } else {
        const error = await response.json()
        toast({
          title: 'Error',
          description: error.error || 'Failed to generate payroll',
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

  const handleEmployeeSelect = (employeeId: string) => {
    const employee = employees.find(emp => emp.id === employeeId)
    if (employee && employee.salary) {
      const basicSalary = employee.salary
      const hra = basicSalary * 0.4 // 40% HRA
      const pf = basicSalary * 0.12 // 12% PF
      const tax = basicSalary * 0.1 // 10% Tax

      setFormData(prev => ({
        ...prev,
        userId: employeeId,
        basicSalary: basicSalary.toString(),
        hra: hra.toString(),
        pf: pf.toString(),
        tax: tax.toString()
      }))
    }
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i)

  return (
    <DashboardLayout requiredRole="ADMIN">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold">Payroll Management</h1>
            <p className="text-gray-600 dark:text-gray-300">
              Generate and manage employee payrolls
            </p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Generate Payroll
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Generate Payroll</DialogTitle>
                <DialogDescription>
                  Create a new payroll record for an employee
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="employee">Employee</Label>
                      <Select 
                        value={formData.userId} 
                        onValueChange={handleEmployeeSelect}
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
                      <Label htmlFor="month">Month</Label>
                      <Select 
                        value={formData.month} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, month: value }))}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {months.map((month) => (
                            <SelectItem key={month} value={month}>
                              {month}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="year">Year</Label>
                      <Select 
                        value={formData.year} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, year: value }))}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {years.map((year) => (
                            <SelectItem key={year} value={year.toString()}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="basicSalary">Basic Salary</Label>
                      <Input
                        id="basicSalary"
                        type="number"
                        value={formData.basicSalary}
                        onChange={(e) => setFormData(prev => ({ ...prev, basicSalary: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="hra">HRA</Label>
                      <Input
                        id="hra"
                        type="number"
                        value={formData.hra}
                        onChange={(e) => setFormData(prev => ({ ...prev, hra: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="allowances">Allowances</Label>
                      <Input
                        id="allowances"
                        type="number"
                        value={formData.allowances}
                        onChange={(e) => setFormData(prev => ({ ...prev, allowances: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bonus">Bonus</Label>
                      <Input
                        id="bonus"
                        type="number"
                        value={formData.bonus}
                        onChange={(e) => setFormData(prev => ({ ...prev, bonus: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="overtime">Overtime</Label>
                      <Input
                        id="overtime"
                        type="number"
                        value={formData.overtime}
                        onChange={(e) => setFormData(prev => ({ ...prev, overtime: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="deductions">Other Deductions</Label>
                      <Input
                        id="deductions"
                        type="number"
                        value={formData.deductions}
                        onChange={(e) => setFormData(prev => ({ ...prev, deductions: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tax">Tax</Label>
                      <Input
                        id="tax"
                        type="number"
                        value={formData.tax}
                        onChange={(e) => setFormData(prev => ({ ...prev, tax: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pf">PF</Label>
                      <Input
                        id="pf"
                        type="number"
                        value={formData.pf}
                        onChange={(e) => setFormData(prev => ({ ...prev, pf: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Generating...' : 'Generate Payroll'}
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
              title: 'Total Payrolls',
              value: stats.totalPayrolls,
              icon: FileText,
              color: 'text-blue-600'
            },
            {
              title: 'Total Amount',
              value: formatCurrency(stats.totalAmount),
              icon: DollarSign,
              color: 'text-green-600'
            },
            {
              title: 'Pending',
              value: stats.pendingPayrolls,
              icon: Calendar,
              color: 'text-orange-600'
            },
            {
              title: 'Processed',
              value: stats.processedPayrolls,
              icon: TrendingUp,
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
              <div className="flex gap-4">
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Months</SelectItem>
                    {months.map((month, index) => (
                      <SelectItem key={month} value={index.toString()}>
                        {month}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Years</SelectItem>
                    {years.map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ))}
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

        {/* Payroll Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Payroll Records</CardTitle>
              <CardDescription>
                Manage employee payroll records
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
                      <TableHead>Basic Salary</TableHead>
                      <TableHead>Gross Salary</TableHead>
                      <TableHead>Deductions</TableHead>
                      <TableHead>Net Salary</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payrolls.map((payroll) => {
                      const grossSalary = payroll.basicSalary + payroll.hra + payroll.allowances + payroll.bonus + payroll.overtime
                      const totalDeductions = payroll.deductions + payroll.tax + payroll.pf

                      return (
                        <TableRow key={payroll.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{payroll.user.name}</div>
                              <div className="text-sm text-gray-600 dark:text-gray-300">
                                {payroll.user.employeeId} • {payroll.user.designation}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            {payroll.month} {payroll.year}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(payroll.basicSalary)}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(grossSalary)}
                          </TableCell>
                          <TableCell>
                            {formatCurrency(totalDeductions)}
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">
                              {formatCurrency(payroll.netSalary)}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={statusColors[payroll.status as keyof typeof statusColors]}>
                              {payroll.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              )}

              {!isLoading && payrolls.length === 0 && (
                <div className="text-center py-8">
                  <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    No payroll records found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Get started by generating payroll for employees.
                  </p>
                  <Button onClick={() => setIsDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Generate Payroll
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