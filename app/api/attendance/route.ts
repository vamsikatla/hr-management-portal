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
    const date = searchParams.get('date')
    const userId = searchParams.get('userId')
    const month = searchParams.get('month')
    const year = searchParams.get('year')

    const where: any = {}

    if (userId) {
      where.userId = userId
    }

    if (date) {
      const targetDate = new Date(date)
      const startOfDay = new Date(targetDate.setHours(0, 0, 0, 0))
      const endOfDay = new Date(targetDate.setHours(23, 59, 59, 999))
      
      where.date = {
        gte: startOfDay,
        lte: endOfDay
      }
    } else if (month && year) {
      const startOfMonth = new Date(parseInt(year), parseInt(month) - 1, 1)
      const endOfMonth = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59, 999)
      
      where.date = {
        gte: startOfMonth,
        lte: endOfMonth
      }
    }

    const attendance = await prisma.attendance.findMany({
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
      orderBy: { date: 'desc' }
    })

    return NextResponse.json(attendance)
  } catch (error) {
    console.error('Error fetching attendance:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { userId, date, status, checkIn, checkOut, notes } = await request.json()

    // Check if attendance already exists for this user and date
    const existingAttendance = await prisma.attendance.findUnique({
      where: {
        userId_date: {
          userId: userId || session.user.id,
          date: new Date(date)
        }
      }
    })

    if (existingAttendance) {
      return NextResponse.json(
        { error: 'Attendance already marked for this date' },
        { status: 400 }
      )
    }

    // Calculate hours worked if both check-in and check-out are provided
    let hoursWorked = null
    if (checkIn && checkOut) {
      const checkInTime = new Date(checkIn)
      const checkOutTime = new Date(checkOut)
      hoursWorked = (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60)
    }

    const attendance = await prisma.attendance.create({
      data: {
        userId: userId || session.user.id,
        date: new Date(date),
        status: status || 'PRESENT',
        checkIn: checkIn ? new Date(checkIn) : null,
        checkOut: checkOut ? new Date(checkOut) : null,
        hoursWorked,
        notes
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

    return NextResponse.json(attendance, { status: 201 })
  } catch (error) {
    console.error('Error creating attendance:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}