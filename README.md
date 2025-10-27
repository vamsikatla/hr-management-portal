# HR Management Portal

A complete, production-ready HR Management System built with Next.js 14, TypeScript, Prisma, and NextAuth. Features role-based dashboards for Admin, HR, and Employee users with modern UI components and real-time analytics.

## 🚀 Features

### 🔐 Authentication & Authorization
- Secure login/register with NextAuth.js
- Role-based access control (Admin, HR, Employee)
- JWT-based session management
- Password hashing with bcrypt

### 👥 Employee Management
- Complete employee profiles and directory
- Department and role management
- Employee onboarding workflow
- Document management system

### ⏰ Attendance & Leave Management
- Daily attendance tracking with check-in/out
- Leave application and approval workflow
- Attendance analytics and reporting
- Holiday calendar management

### 💰 Payroll Management
- Automated payroll calculation
- Payslip generation and download
- Salary components (basic, HRA, allowances, deductions)
- Tax calculations and compliance

### 📊 Analytics & Reporting
- Interactive dashboards with charts
- Performance analytics
- Attendance trends and insights
- Department-wise statistics

### 🎯 Recruitment Management
- Job posting and application tracking
- Candidate pipeline management
- Interview scheduling
- Application status tracking

### 📢 Communication
- Company announcements
- Role-based notifications
- Document sharing
- Internal messaging

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS
- **UI Components**: Shadcn/UI, Radix UI, Lucide Icons
- **Animation**: Framer Motion
- **Charts**: Recharts
- **Backend**: Next.js API Routes
- **Database**: SQLite (Prisma ORM)
- **Authentication**: NextAuth.js
- **Styling**: TailwindCSS with dark/light mode
- **Form Handling**: React Hook Form with Zod validation

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hr-management-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update the `.env.local` file with your configuration:
   ```env
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push database schema
   npm run db:push
   
   # Seed the database with demo data
   npx tsx prisma/seed.ts
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔑 Demo Accounts

The seeded database includes these demo accounts:

- **Admin**: admin@company.com / admin123
- **HR Manager**: hr@company.com / hr123  
- **Employee**: employee@company.com / emp123

## 📱 Dashboard Features

### Admin Dashboard
- Employee statistics and analytics
- Department distribution charts
- Attendance trends
- Performance metrics
- Quick actions for admin tasks

### HR Dashboard
- Team management overview
- Leave approval workflow
- Recruitment pipeline
- Pending tasks and notifications
- HR-specific analytics

### Employee Dashboard
- Personal attendance tracking
- Leave balance and history
- Payslip access
- Performance reviews
- Company announcements

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach with tablet and desktop optimization
- **Dark/Light Mode**: System preference detection with manual toggle
- **Smooth Animations**: Framer Motion for page transitions and interactions
- **Modern Components**: Shadcn/UI components with consistent design system
- **Professional Theme**: Corporate color scheme with blue, white, and gray palette
- **Interactive Charts**: Real-time data visualization with Recharts
- **Toast Notifications**: User feedback for all actions

## 📊 Database Schema

The application uses a comprehensive database schema with the following main entities:

- **Users**: Employee profiles with roles and departments
- **Departments**: Organizational structure
- **Attendance**: Daily check-in/out records
- **Leaves**: Leave applications and approvals
- **Payroll**: Salary calculations and payslips
- **Performance**: Employee evaluations
- **Jobs**: Recruitment postings
- **Applications**: Job applications tracking
- **Announcements**: Company communications
- **Documents**: File management system

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push schema to database
npm run db:generate  # Generate Prisma client
npm run db:studio    # Open Prisma Studio
```

### Project Structure

```
├── app/                 # Next.js app directory
│   ├── admin/          # Admin dashboard pages
│   ├── hr/             # HR dashboard pages
│   ├── employee/       # Employee dashboard pages
│   ├── auth/           # Authentication pages
│   └── api/            # API routes
├── components/         # Reusable UI components
│   ├── ui/            # Base UI components
│   └── layout/        # Layout components
├── lib/               # Utility functions
├── prisma/            # Database schema and migrations
└── types/             # TypeScript type definitions
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Manual Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control
- CSRF protection
- Input validation with Zod
- Secure API endpoints

## 📈 Performance Optimizations

- Next.js App Router for optimal performance
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Efficient database queries with Prisma
- Responsive design for all devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation
- Review the demo accounts and features

## 🎯 Future Enhancements

- [ ] Real-time notifications with WebSockets
- [ ] Advanced reporting with PDF generation
- [ ] Integration with external HR systems
- [ ] Mobile app development
- [ ] AI-powered analytics and insights
- [ ] Multi-language support
- [ ] Advanced role permissions
- [ ] Audit logging system