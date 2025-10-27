import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'HR')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { status, comments } = await request.json()

    if (!['APPROVED', 'REJECTED'].includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status. Must be APPROVED or REJECTED' },
        { status: 400 }
      )
    }

    const leave = await prisma.leave.update({
      where: { id: params.id },
      data: {
        status,
        comments,
        approvedBy: session.user.id,
        approvedAt: status === 'APPROVED' ? new Date() : null,
        rejectedAt: status === 'REJECTED' ? new Date() : null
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

    return NextResponse.json(leave)
  } catch (error) {
    console.error('Error updating leave:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if the leave belongs to the user or if user is admin/HR
    const leave = await prisma.leave.findUnique({
      where: { id: params.id }
    })

    if (!leave) {
      return NextResponse.json({ error: 'Leave not found' }, { status: 404 })
    }

    if (leave.userId !== session.user.id && session.user.role === 'EMPLOYEE') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (leave.status !== 'PENDING') {
      return NextResponse.json(
        { error: 'Cannot delete approved or rejected leave requests' },
        { status: 400 }
      )
    }

    await prisma.leave.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Leave request deleted successfully' })
  } catch (error) {
    console.error('Error deleting leave:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}