import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get company settings (you might want to create a Settings model)
    const settings = {
      company: {
        name: 'Acme Corporation',
        address: '123 Business Street, City, State 12345',
        phone: '+1 (555) 123-4567',
        email: 'contact@acme.com',
        website: 'https://acme.com',
        timezone: 'America/New_York',
        currency: 'USD'
      },
      workPolicy: {
        workingHoursPerDay: 8,
        workingDaysPerWeek: 5,
        overtimeRate: 1.5,
        lateThresholdMinutes: 15,
        probationPeriodDays: 90,
        noticePeriodDays: 30
      },
      leavePolicy: {
        casualLeaves: 12,
        sickLeaves: 10,
        earnedLeaves: 15,
        maternityLeaves: 180,
        paternityLeaves: 15,
        carryForwardLimit: 5,
        maxConsecutiveDays: 30
      },
      payrollSettings: {
        payrollCycle: 'MONTHLY', // WEEKLY, BIWEEKLY, MONTHLY
        payrollDate: 1, // Day of month for monthly cycle
        pfContribution: 12, // Percentage
        esiContribution: 1.75, // Percentage
        professionalTax: 200, // Fixed amount
        tdsThreshold: 250000 // Annual threshold
      },
      notifications: {
        emailNotifications: true,
        smsNotifications: false,
        pushNotifications: true,
        leaveApprovalNotification: true,
        attendanceAlerts: true,
        payrollNotifications: true,
        performanceReminders: true
      },
      security: {
        passwordMinLength: 8,
        passwordRequireSpecialChar: true,
        passwordRequireNumber: true,
        sessionTimeoutMinutes: 480, // 8 hours
        maxLoginAttempts: 5,
        lockoutDurationMinutes: 30
      }
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { section, data } = body

    // In a real application, you would save these to a Settings table
    // For now, we'll just return success
    console.log(`Updating ${section} settings:`, data)

    // Here you would typically:
    // 1. Validate the data
    // 2. Update the database
    // 3. Return the updated settings

    return NextResponse.json({ 
      success: true, 
      message: `${section} settings updated successfully` 
    })
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    )
  }
}