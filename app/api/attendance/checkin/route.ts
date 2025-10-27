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

    // Check if user already checked in today
    const existingAttendance = await prisma.attendance.findFirst({
      where: {
        userId: session.user.id,
        date: {
          gte: startOfDay,
          lte: endOfDay
        }
      }
    })

    if (existingAttendance) {
      return NextResponse.json(
        { error: 'Already checked in today' },
        { status: 400 }
      )
    }

    const now = new Date()
    const workStartTime = new Date()
    workStartTime.setHours(9, 0, 0, 0) // 9:00 AM

    let status = 'PRESENT'
    if (now > workStartTime) {
      const lateThreshold = new Date(workStartTime)
      lateThreshold.setMinutes(lateThreshold.getMinutes() + 15) // 15 minutes grace period
      
      if (now > lateThreshold) {
        status = 'LATE'
      }
    }

    const attendance = await prisma.attendance.create({
      data: {
        userId: session.user.id,
        date: startOfDay,
        status,
        checkIn: now
      }
    })

    return NextResponse.json(attendance, { status: 201 })
  } catch (error) {
    console.error('Error checking in:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}