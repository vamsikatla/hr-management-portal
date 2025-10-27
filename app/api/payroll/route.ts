import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const month = searchParams.get('month')
    const year = searchParams.get('year')

    const where: any = {}

    // If user is employee, only show their own payroll
    if (session.user.role === 'EMPLOYEE') {
      where.userId = session.user.id
    } else if (userId) {
      where.userId = userId
    }

    if (month) {
      where.month = month
    }

    if (year) {
      where.year = parseInt(year)
    }

    const payrolls = await prisma.payroll.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            employeeId: true,
            designation: true,
            department: {
              select: { name: true }
            }
          }
        }
      },
      orderBy: [
        { year: 'desc' },
        { month: 'desc' },
        { generatedAt: 'desc' }
      ]
    })

    return NextResponse.json(payrolls)
  } catch (error) {
    console.error('Error fetching payroll:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'HR')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const {
      userId,
      month,
      year,
      basicSalary,
      hra,
      allowances,
      bonus,
      overtime,
      deductions,
      tax,
      pf
    } = await request.json()

    // Check if payroll already exists for this user and month/year
    const existingPayroll = await prisma.payroll.findUnique({
      where: {
        userId_month_year: {
          userId,
          month,
          year: parseInt(year)
        }
      }
    })

    if (existingPayroll) {
      return NextResponse.json(
        { error: 'Payroll already exists for this month and year' },
        { status: 400 }
      )
    }

    // Calculate net salary
    const grossSalary = parseFloat(basicSalary) + parseFloat(hra || 0) + parseFloat(allowances || 0) + parseFloat(bonus || 0) + parseFloat(overtime || 0)
    const totalDeductions = parseFloat(deductions || 0) + parseFloat(tax || 0) + parseFloat(pf || 0)
    const netSalary = grossSalary - totalDeductions

    const payroll = await prisma.payroll.create({
      data: {
        userId,
        month,
        year: parseInt(year),
        basicSalary: parseFloat(basicSalary),
        hra: parseFloat(hra || 0),
        allowances: parseFloat(allowances || 0),
        bonus: parseFloat(bonus || 0),
        overtime: parseFloat(overtime || 0),
        deductions: parseFloat(deductions || 0),
        tax: parseFloat(tax || 0),
        pf: parseFloat(pf || 0),
        netSalary,
        status: 'PENDING'
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            employeeId: true
          }
        }
      }
    })

    return NextResponse.json(payroll, { status: 201 })
  } catch (error) {
    console.error('Error creating payroll:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}