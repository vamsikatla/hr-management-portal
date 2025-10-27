import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create departments
  const departments = await Promise.all([
    prisma.department.create({
      data: {
        name: 'Engineering',
        description: 'Software development and technical operations'
      }
    }),
    prisma.department.create({
      data: {
        name: 'Human Resources',
        description: 'People operations and talent management'
      }
    }),
    prisma.department.create({
      data: {
        name: 'Sales',
        description: 'Revenue generation and client relations'
      }
    }),
    prisma.department.create({
      data: {
        name: 'Marketing',
        description: 'Brand promotion and market research'
      }
    }),
    prisma.department.create({
      data: {
        name: 'Finance',
        description: 'Financial planning and accounting'
      }
    })
  ])

  // Create demo users
  const hashedPassword = await bcrypt.hash('password123', 12)
  
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@company.com',
      password: await bcrypt.hash('admin123', 12),
      role: 'ADMIN',
      employeeId: 'EMP001',
      phone: '+91-9876543210',
      designation: 'System Administrator',
      departmentId: departments[1].id, // HR
      joinDate: new Date('2020-01-15'),
      salary: 120000,
      isActive: true
    }
  })

  const hrUser = await prisma.user.create({
    data: {
      name: 'HR Manager',
      email: 'hr@company.com',
      password: await bcrypt.hash('hr123', 12),
      role: 'HR',
      employeeId: 'EMP002',
      phone: '+91-9876543211',
      designation: 'HR Manager',
      departmentId: departments[1].id, // HR
      joinDate: new Date('2020-03-01'),
      salary: 85000,
      isActive: true
    }
  })

  const employee = await prisma.user.create({
    data: {
      name: 'John Employee',
      email: 'employee@company.com',
      password: await bcrypt.hash('emp123', 12),
      role: 'EMPLOYEE',
      employeeId: 'EMP003',
      phone: '+91-9876543212',
      designation: 'Software Developer',
      departmentId: departments[0].id, // Engineering
      managerId: admin.id,
      joinDate: new Date('2021-06-15'),
      salary: 75000,
      isActive: true
    }
  })

  // Create more employees
  const employees = []
  for (let i = 4; i <= 20; i++) {
    const emp = await prisma.user.create({
      data: {
        name: `Employee ${i}`,
        email: `employee${i}@company.com`,
        password: hashedPassword,
        role: 'EMPLOYEE',
        employeeId: `EMP${String(i).padStart(3, '0')}`,
        phone: `+91-987654${String(i).padStart(4, '0')}`,
        designation: ['Software Developer', 'Sales Executive', 'Marketing Specialist', 'Accountant', 'Designer'][Math.floor(Math.random() * 5)],
        departmentId: departments[Math.floor(Math.random() * departments.length)].id,
        managerId: Math.random() > 0.5 ? admin.id : hrUser.id,
        joinDate: new Date(2020 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        salary: 50000 + Math.floor(Math.random() * 50000),
        isActive: Math.random() > 0.1
      }
    })
    employees.push(emp)
  }

  // Create attendance records
  const today = new Date()
  const startDate = new Date(today.getFullYear(), today.getMonth(), 1)
  
  for (let i = 0; i < 20; i++) {
    const date = new Date(startDate)
    date.setDate(date.getDate() + i)
    
    if (date.getDay() !== 0 && date.getDay() !== 6) { // Skip weekends
      for (const emp of [admin, hrUser, employee, ...employees.slice(0, 10)]) {
        if (Math.random() > 0.1) { // 90% attendance rate
          await prisma.attendance.create({
            data: {
              userId: emp.id,
              date: date,
              status: Math.random() > 0.05 ? 'PRESENT' : 'LATE',
              checkIn: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 9 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60)),
              checkOut: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 17 + Math.floor(Math.random() * 3), Math.floor(Math.random() * 60)),
              hoursWorked: 8 + Math.random() * 2
            }
          })
        }
      }
    }
  }

  // Create leave records
  for (const emp of [employee, ...employees.slice(0, 5)]) {
    await prisma.leave.create({
      data: {
        userId: emp.id,
        type: 'CASUAL',
        startDate: new Date(2024, 5, 15),
        endDate: new Date(2024, 5, 16),
        days: 2,
        reason: 'Personal work',
        status: 'APPROVED',
        approvedBy: hrUser.id,
        approvedAt: new Date()
      }
    })
  }

  // Create payroll records
  for (const emp of [admin, hrUser, employee, ...employees.slice(0, 10)]) {
    await prisma.payroll.create({
      data: {
        userId: emp.id,
        month: 'May',
        year: 2024,
        basicSalary: emp.salary || 50000,
        hra: (emp.salary || 50000) * 0.4,
        allowances: 5000,
        bonus: 0,
        overtime: 0,
        deductions: 2000,
        tax: (emp.salary || 50000) * 0.1,
        pf: (emp.salary || 50000) * 0.12,
        netSalary: (emp.salary || 50000) * 0.85,
        status: 'PAID',
        paidAt: new Date()
      }
    })
  }

  // Create job postings
  await prisma.job.create({
    data: {
      title: 'Senior Software Developer',
      description: 'We are looking for an experienced software developer to join our engineering team.',
      requirements: 'Bachelor\'s degree in Computer Science, 5+ years experience in React/Node.js',
      location: 'Bangalore, India',
      salary: '₹12-18 LPA',
      type: 'FULL_TIME',
      status: 'ACTIVE',
      departmentId: departments[0].id,
      postedBy: hrUser.id
    }
  })

  await prisma.job.create({
    data: {
      title: 'Marketing Manager',
      description: 'Lead our marketing initiatives and drive brand awareness.',
      requirements: 'MBA in Marketing, 3+ years experience in digital marketing',
      location: 'Mumbai, India',
      salary: '₹8-12 LPA',
      type: 'FULL_TIME',
      status: 'ACTIVE',
      departmentId: departments[3].id,
      postedBy: hrUser.id
    }
  })

  // Create announcements
  await prisma.announcement.create({
    data: {
      title: 'New Health Insurance Policy',
      content: 'We are pleased to announce enhanced health insurance coverage for all employees starting next month. The new policy includes dental and vision coverage.',
      priority: 'HIGH',
      targetRoles: 'EMPLOYEE,HR,ADMIN',
      isActive: true,
      createdBy: admin.id
    }
  })

  await prisma.announcement.create({
    data: {
      title: 'Team Building Event',
      content: 'Annual team outing is scheduled for next Friday at Adventure Park. Please RSVP by Wednesday.',
      priority: 'NORMAL',
      isActive: true,
      createdBy: hrUser.id
    }
  })

  // Create holidays
  await prisma.holiday.create({
    data: {
      name: 'Independence Day',
      date: new Date(2024, 7, 15),
      description: 'National Holiday - India Independence Day',
      isOptional: false
    }
  })

  await prisma.holiday.create({
    data: {
      name: 'Diwali',
      date: new Date(2024, 10, 12),
      description: 'Festival of Lights',
      isOptional: false
    }
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })