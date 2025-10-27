import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const department = searchParams.get('department')

    const start = startDate ? new Date(startDate) : new Date(new Date().getFullYear(), 0, 1)
    const end = endDate ? new Date(endDate) : new Date()

    let report = {}

    switch (type) {
      case 'employee':
        const employees = await prisma.user.findMany({
          where: {
            role: 'EMPLOYEE',
            ...(department && {
              department: {
                name: department
              }
            })
          },
          include: {
            department: true,
            attendance: {
              where: {
                date: {
                  gte: start,
                  lte: end
                }
              }
            },
            payrolls: {
              where: {
                year: {
                  gte: start.getFullYear(),
                  lte: end.getFullYear()
                }
              }
            }
          }
        })

        report = {
          type: 'Employee Report',
          data: employees.map(emp => ({
            id: emp.id,
            name: emp.name,
            email: emp.email,
            department: emp.department?.name || 'N/A',
            joinDate: emp.joinDate,
            isActive: emp.isActive,
            attendanceCount: emp.attendance.length,
            payrollCount: emp.payrolls.length
          })),
          summary: {
            totalEmployees: employees.length,
            activeEmployees: employees.filter(e => e.isActive).length,
            departments: Array.from(new Set(employees.map(e => e.department?.name).filter(Boolean))).length
          }
        }
        break

      case 'attendance':
        const attendance = await prisma.attendance.findMany({
          where: {
            date: {
              gte: start,
              lte: end
            }
          },
          include: {
            user: {
              select: {
                name: true,
                email: true,
                department: {
                  select: {
                    name: true
                  }
                }
              }
            }
          }
        })

        report = {
          type: 'Attendance Report',
          data: attendance.map(att => ({
            date: att.date,
            employee: att.user.name,
            email: att.user.email,
            department: att.user.department?.name || 'N/A',
            status: att.status,
            checkIn: att.checkIn,
            checkOut: att.checkOut,
            hoursWorked: att.hoursWorked
          })),
          summary: {
            totalRecords: attendance.length,
            presentDays: attendance.filter(a => a.status === 'PRESENT').length,
            lateDays: attendance.filter(a => a.status === 'LATE').length,
            absentDays: attendance.filter(a => a.status === 'ABSENT').length
          }
        }
        break

      case 'payroll':
        const payrolls = await prisma.payroll.findMany({
          where: {
            year: {
              gte: start.getFullYear(),
              lte: end.getFullYear()
            }
          },
          include: {
            user: {
              select: {
                name: true,
                email: true,
                department: {
                  select: {
                    name: true
                  }
                }
              }
            }
          }
        })

        report = {
          type: 'Payroll Report',
          data: payrolls.map(pay => ({
            month: pay.month,
            year: pay.year,
            employee: pay.user.name,
            email: pay.user.email,
            department: pay.user.department?.name || 'N/A',
            basicSalary: pay.basicSalary,
            netSalary: pay.netSalary,
            status: pay.status
          })),
          summary: {
            totalPayrolls: payrolls.length,
            totalAmount: payrolls.reduce((sum, p) => sum + p.netSalary, 0),
            processedPayrolls: payrolls.filter(p => p.status === 'PROCESSED').length,
            paidPayrolls: payrolls.filter(p => p.status === 'PAID').length
          }
        }
        break

      case 'leave':
        const leaves = await prisma.leave.findMany({
          where: {
            startDate: {
              gte: start,
              lte: end
            }
          },
          include: {
            user: {
              select: {
                name: true,
                email: true,
                department: {
                  select: {
                    name: true
                  }
                }
              }
            }
          }
        })

        report = {
          type: 'Leave Report',
          data: leaves.map(leave => ({
            employee: leave.user.name,
            email: leave.user.email,
            department: leave.user.department?.name || 'N/A',
            type: leave.type,
            startDate: leave.startDate,
            endDate: leave.endDate,
            days: leave.days,
            status: leave.status,
            reason: leave.reason
          })),
          summary: {
            totalLeaves: leaves.length,
            approvedLeaves: leaves.filter(l => l.status === 'APPROVED').length,
            pendingLeaves: leaves.filter(l => l.status === 'PENDING').length,
            rejectedLeaves: leaves.filter(l => l.status === 'REJECTED').length,
            totalDays: leaves.reduce((sum, l) => sum + l.days, 0)
          }
        }
        break

      default:
        return NextResponse.json({ error: 'Invalid report type' }, { status: 400 })
    }

    return NextResponse.json({
      report,
      generatedAt: new Date().toISOString(),
      parameters: {
        type,
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        department
      }
    })
  } catch (error) {
    console.error('Error generating report:', error)
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    )
  }
}