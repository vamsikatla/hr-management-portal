import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const employee = await prisma.user.findUnique({
      where: { id: params.id },
      include: {
        department: true,
        manager: {
          select: { name: true, email: true }
        },
        subordinates: {
          select: { id: true, name: true, email: true, designation: true }
        }
      }
    })

    if (!employee) {
      return NextResponse.json({ error: 'Employee not found' }, { status: 404 })
    }

    // Remove password from response
    const { password, ...employeeData } = employee

    return NextResponse.json(employeeData)
  } catch (error) {
    console.error('Error fetching employee:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'HR')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await request.json()
    const {
      name,
      email,
      password,
      role,
      employeeId,
      phone,
      address,
      dateOfBirth,
      joinDate,
      salary,
      designation,
      departmentId,
      managerId,
      isActive
    } = data

    // Check if email or employeeId already exists (excluding current user)
    const existingUser = await prisma.user.findFirst({
      where: {
        AND: [
          { id: { not: params.id } },
          {
            OR: [
              { email },
              { employeeId }
            ]
          }
        ]
      }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email or Employee ID already exists' },
        { status: 400 }
      )
    }

    const updateData: any = {
      name,
      email,
      role,
      employeeId,
      phone,
      address,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      joinDate: joinDate ? new Date(joinDate) : null,
      salary: salary ? parseFloat(salary) : null,
      designation,
      departmentId,
      managerId,
      isActive
    }

    // Only update password if provided
    if (password) {
      updateData.password = await bcrypt.hash(password, 12)
    }

    const employee = await prisma.user.update({
      where: { id: params.id },
      data: updateData,
      include: {
        department: true,
        manager: {
          select: { name: true, email: true }
        }
      }
    })

    // Remove password from response
    const { password: _, ...employeeData } = employee

    return NextResponse.json(employeeData)
  } catch (error) {
    console.error('Error updating employee:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Soft delete - set isActive to false
    await prisma.user.update({
      where: { id: params.id },
      data: { isActive: false }
    })

    return NextResponse.json({ message: 'Employee deactivated successfully' })
  } catch (error) {
    console.error('Error deleting employee:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}