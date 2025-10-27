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
    const period = searchParams.get('period')
    const status = searchParams.get('status')

    const where: any = {}

    // If user is employee, only show their own performance records
    if (session.user.role === 'EMPLOYEE') {
      where.userId = session.user.id
    } else if (userId) {
      where.userId = userId
    }

    if (period) {
      where.period = period
    }

    if (status) {
      where.status = status
    }

    const performances = await prisma.performance.findMany({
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
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(performances)
  } catch (error) {
    console.error('Error fetching performance records:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { userId, reviewerId, period, goals, achievements, rating, feedback } = await request.json()

    // Only allow HR/Admin to create performance records for others
    const targetUserId = userId || session.user.id
    if (targetUserId !== session.user.id && session.user.role === 'EMPLOYEE') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if performance record already exists for this user and period
    const existingPerformance = await prisma.performance.findFirst({
      where: {
        userId: targetUserId,
        period,
        reviewerId: reviewerId || session.user.id
      }
    })

    if (existingPerformance) {
      return NextResponse.json(
        { error: 'Performance record already exists for this period' },
        { status: 400 }
      )
    }

    const performance = await prisma.performance.create({
      data: {
        userId: targetUserId,
        reviewerId: reviewerId || session.user.id,
        period,
        goals,
        achievements,
        rating: rating ? parseFloat(rating) : null,
        feedback,
        status: 'DRAFT'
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

    return NextResponse.json(performance, { status: 201 })
  } catch (error) {
    console.error('Error creating performance record:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}