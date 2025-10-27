'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DollarSign, Download, Calendar, TrendingUp, FileText } from 'lucide-react'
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

export default function EmployeePayrollPage() {
  const [payrolls, setPayrolls] = useState<PayrollRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString())
  const [selectedPayroll, setSelectedPayroll] = useState<PayrollRecord | null>(null)
  const { toast } = useToast()

  const [stats, setStats] = useState({
    totalEarnings: 0,
    avgSalary: 0,
    totalTax: 0,
    lastPayment: 0
  })

  useEffect(() => {
    fetchPayrolls()
  }, [selectedYear])

  const fetchPayrolls = async () => {
    try {
      const params = new URLSearchParams()
      if (selectedYear) params.append('year', selectedYear)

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

  const calculateStats = (data: PayrollRecord[]) => {
    const totalEarnings = data.reduce((sum, payroll) => sum + payroll.netSalary, 0)
    const avgSalary = data.length > 0 ? totalEarnings / data.length : 0
    const totalTax = data.reduce((sum, payroll) => sum + payroll.tax, 0)
    const lastPayment = data.length > 0 ? data[0].netSalary : 0

    setStats({
      totalEarnings,
      avgSalary,
      totalTax,
      lastPayment
    })
  }

  const generatePayslip = (payroll: PayrollRecord) => {
    // In a real application, this would generate a PDF
    const payslipData = {
      employee: 'Employee Name', // This would come from user data
      month: payroll.month,
      year: payroll.year,
      basicSalary: payroll.basicSalary,
      hra: payroll.hra,
      allowances: payroll.allowances,
      bonus: payroll.bonus,
      overtime: payroll.overtime,
      grossSalary: payroll.basicSalary + payroll.hra + payroll.allowances + payroll.bonus + payroll.overtime,
      deductions: payroll.deductions,
      tax: payroll.tax,
      pf: payroll.pf,
      totalDeductions: payroll.deductions + payroll.tax + payroll.pf,
      netSalary: payroll.netSalary
    }

    // Create a simple text representation for demo
    const payslipText = `
PAYSLIP - ${payroll.month} ${payroll.year}
=====================================

EARNINGS:
Basic Salary: ${formatCurrency(payroll.basicSalary)}
HRA: ${formatCurrency(payroll.hra)}
Allowances: ${formatCurrency(payroll.allowances)}
Bonus: ${formatCurrency(payroll.bonus)}
Overtime: ${formatCurrency(payroll.overtime)}
Gross Salary: ${formatCurrency(payslipData.grossSalary)}

DEDUCTIONS:
Other Deductions: ${formatCurrency(payroll.deductions)}
Tax: ${formatCurrency(payroll.tax)}
PF: ${formatCurrency(payroll.pf)}
Total Deductions: ${formatCurrency(payslipData.totalDeductions)}

NET SALARY: ${formatCurrency(payroll.netSalary)}
    `

    // Download as text file (in real app, this would be a PDF)
    const blob = new Blob([payslipText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `payslip-${payroll.month}-${payroll.year}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: 'Success',
      description: 'Payslip downloaded successfully!',
    })
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i)

  return (
    <DashboardLayout requiredRole="EMPLOYEE">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">My Payroll</h1>
          <p className="text-gray-600 dark:text-gray-300">
            View your salary details and download payslips
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Total Earnings (YTD)',
              value: formatCurrency(stats.totalEarnings),
              icon: DollarSign,
              color: 'text-green-600'
            },
            {
              title: 'Average Salary',
              value: formatCurrency(stats.avgSalary),
              icon: TrendingUp,
              color: 'text-blue-600'
            },
            {
              title: 'Total Tax (YTD)',
              value: formatCurrency(stats.totalTax),
              icon: FileText,
              color: 'text-red-600'
            },
            {
              title: 'Last Payment',
              value: formatCurrency(stats.lastPayment),
              icon: Calendar,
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
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-[150px]">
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
              <CardTitle>Payroll History</CardTitle>
              <CardDescription>
                Your salary records for {selectedYear}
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
                      <TableHead>Month</TableHead>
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
                            <div className="font-medium">
                              {payroll.month} {payroll.year}
                            </div>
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
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => generatePayslip(payroll)}
                            >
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
                    No payroll records
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    No payroll data available for {selectedYear}.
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