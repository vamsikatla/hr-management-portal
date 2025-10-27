import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const role = session.user.role
    const userId = session.user.id

    // Get current date ranges
    const today = new Date()
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)
    const startOfYear = new Date(today.getFullYear(), 0, 1)

    let dashboardData = {}

    if (role === 'ADMIN') {
      // Admin dashboard data
      const [
        totalEmployees,
        activeEmployees,
        totalDepartments,
        todayAttendance,
        pendingLeaves,
        monthlyPayroll,
        openJobs
      ] = await Promise.all([
        prisma.user.count({ where: { role: 'EMPLOYEE' } }),
        prisma.user.count({ where: { role: 'EMPLOYEE', isActive: true } }),
        prisma.department.count(),
        prisma.attendance.count({
          where: {
            date: {
              gte: new Date(today.toDateString()),
              lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
            },
            status: { in: ['PRESENT', 'LATE'] }
          }
        }),
        prisma.leave.count({
          where: { status: 'PENDING' }
        }),
        prisma.payroll.aggregate({
          where: {
            year: today.getFullYear(),
            month: (today.getMonth() + 1).toString().padStart(2, '0')
          },
          _sum: {
            netSalary: true
          }
        }),
        prisma.job.count({
          where: { status: 'ACTIVE' }
        })
      ])

      dashboardData = {
        stats: {
          totalEmployees,
          activeEmployees,
          totalDepartments,
          todayAttendance,
          attendanceRate: activeEmployees > 0 ? Math.round((todayAttendance / activeEmployees) * 100) : 0,
          pendingLeaves,
          monthlyPayroll: monthlyPayroll._sum.netSalary || 0,
          openJobs
        },
        charts: {
          departmentDistribution: await getDepartmentDistribution(),
          attendanceTrend: await getAttendanceTrend(),
          leavesTrend: await getLeavesTrend()
        }
      }
    } else if (role === 'HR') {
      // HR dashboard data
      const [
        teamMembers,
        pendingLeaves,
        todayAttendance,
        openPositions,
        pendingApplications
      ] = await Promise.all([
        prisma.user.count({ where: { role: 'EMPLOYEE', isActive: true } }),
        prisma.leave.count({ where: { status: 'PENDING' } }),
        prisma.attendance.count({
          where: {
            date: {
              gte: new Date(today.toDateString()),
              lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
            },
            status: { in: ['PRESENT', 'LATE'] }
          }
        }),
        prisma.job.count({ where: { status: 'ACTIVE' } }),
        prisma.jobApplication.count({ where: { status: 'APPLIED' } })
      ])

      dashboardData = {
        stats: {
          teamMembers,
          pendingLeaves,
          todayAttendance,
          attendanceRate: teamMembers > 0 ? Math.round((todayAttendance / teamMembers) * 100) : 0,
          openPositions,
          pendingApplications
        },
        charts: {
          leaveRequests: await getLeavesTrend(),
          recruitmentPipeline: await getRecruitmentPipeline(),
          attendanceTrend: await getAttendanceTrend()
        }
      }
    } else {
      // Employee dashboard data
      const [
        myAttendance,
        myLeaves,
        myPerformance,
        myPayroll,
        announcements
      ] = await Promise.all([
        prisma.attendance.findMany({
          where: {
            userId,
            date: {
              gte: startOfMonth
            }
          },
          orderBy: { date: 'desc' }
        }),
        prisma.leave.findMany({
          where: {
            userId,
            startDate: {
              gte: startOfYear
            }
          },
          orderBy: { startDate: 'desc' }
        }),
        prisma.performance.findFirst({
          where: { userId },
          orderBy: { createdAt: 'desc' }
        }),
        prisma.payroll.findFirst({
          where: { userId },
          orderBy: { year: 'desc' }
        }),
        prisma.announcement.findMany({
          where: {
            isActive: true
          },
          orderBy: { createdAt: 'desc' },
          take: 5
        })
      ])

      const todayAttendanceRecord = await prisma.attendance.findFirst({
        where: {
          userId,
          date: {
            gte: new Date(today.toDateString()),
            lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
          }
        }
      })

      const totalHours = myAttendance.reduce((sum, record) => sum + (record.hoursWorked || 0), 0)
      const presentDays = myAttendance.filter(record => record.status === 'PRESENT' || record.status === 'LATE').length
      const approvedLeaves = myLeaves.filter(leave => leave.status === 'APPROVED')
      const leaveBalance = 30 - approvedLeaves.reduce((sum, leave) => sum + leave.days, 0)

      dashboardData = {
        stats: {
          monthlyHours: totalHours,
          presentDays,
          leaveBalance,
          lastPerformanceRating: myPerformance?.rating || 0,
          lastSalary: myPayroll?.netSalary || 0,
          attendanceRate: myAttendance.length > 0 ? Math.round((presentDays / myAttendance.length) * 100) : 0
        },
        todayAttendance: todayAttendanceRecord,
        charts: {
          monthlyAttendance: myAttendance.map(record => ({
            date: record.date.getDate(),
            hours: record.hoursWorked || 0,
            status: record.status
          })),
          leaveHistory: myLeaves.map(leave => ({
            month: leave.startDate.toLocaleString('default', { month: 'short' }),
            days: leave.days,
            type: leave.type,
            status: leave.status
          }))
        },
        announcements
      }
    }

    return NextResponse.json(dashboardData)
  } catch (error) {
    console.error('Error fetching dashboard data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    )
  }
}

async function getDepartmentDistribution() {
  try {
    const departments = await prisma.department.findMany({
      include: {
        employees: {
          select: { id: true }
        }
      }
    })

    return departments.map(dept => ({
      name: dept.name,
      value: dept.employees.length,
      color: getRandomColor()
    }))
  } catch (error) {
    return []
  }
}

async function getAttendanceTrend() {
  try {
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const attendance = await prisma.attendance.findMany({
      where: {
        date: {
          gte: thirtyDaysAgo
        }
      },
      select: {
        date: true,
        status: true
      }
    })

    const dailyAttendance = attendance.reduce((acc: any, record) => {
      const day = record.date.toLocaleDateString()
      if (!acc[day]) {
        acc[day] = { present: 0, absent: 0, late: 0 }
      }
      const status = record.status.toLowerCase()
      if (status in acc[day]) {
        acc[day][status]++
      }
      return acc
    }, {})

    return Object.entries(dailyAttendance).map(([day, data]) => ({
      day,
      ...data as any
    }))
  } catch (error) {
    return []
  }
}

async function getLeavesTrend() {
  try {
    const startOfYear = new Date(new Date().getFullYear(), 0, 1)
    
    const leaves = await prisma.leave.findMany({
      where: {
        startDate: {
          gte: startOfYear
        }
      },
      select: {
        startDate: true,
        status: true
      }
    })

    const monthlyLeaves = leaves.reduce((acc: any, record) => {
      const month = record.startDate.toLocaleString('default', { month: 'short' })
      if (!acc[month]) {
        acc[month] = { approved: 0, pending: 0, rejected: 0 }
      }
      const status = record.status.toLowerCase()
      if (status in acc[month]) {
        acc[month][status]++
      }
      return acc
    }, {})

    return Object.entries(monthlyLeaves).map(([month, data]) => ({
      month,
      ...data as any
    }))
  } catch (error) {
    return []
  }
}

async function getRecruitmentPipeline() {
  try {
    const applications = await prisma.jobApplication.findMany({
      select: {
        status: true
      }
    })

    const pipeline = applications.reduce((acc: any, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1
      return acc
    }, {})

    return Object.entries(pipeline).map(([stage, count]) => ({
      stage,
      count
    }))
  } catch (error) {
    return []
  }
}

function getRandomColor() {
  const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316']
  return colors[Math.floor(Math.random() * colors.length)]
}