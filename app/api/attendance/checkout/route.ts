import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const today = new Date()
    const startOfDay = new Date(today.setHours(0, 0, 0, 0))
    const endOfDay = new Date(today.setHours(23, 59, 59, 999))

    // Find today's attendance record
    const attendance = await prisma.attendance.findFirst({
      where: {
        userId: session.user.id,
        date: {
          gte: startOfDay,
          lte: endOfDay
        }
      }
    })

    if (!attendance) {
      return NextResponse.json(
        { error: 'No check-in record found for today' },
        { status: 400 }
      )
    }

    if (attendance.checkOut) {
      return NextResponse.json(
        { error: 'Already checked out today' },
        { status: 400 }
      )
    }

    const now = new Date()
    let hoursWorked = 0

    if (attendance.checkIn) {
      hoursWorked = (now.getTime() - attendance.checkIn.getTime()) / (1000 * 60 * 60)
    }

    const updatedAttendance = await prisma.attendance.update({
      where: { id: attendance.id },
      data: {
        checkOut: now,
        hoursWorked: Math.round(hoursWorked * 100) / 100 // Round to 2 decimal places
      }
    })

    return NextResponse.json(updatedAttendance)
  } catch (error) {
    console.error('Error checking out:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}