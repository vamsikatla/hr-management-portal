'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    Users,
    Clock,
    DollarSign,
    TrendingUp,
    Calendar,
    FileText,
    Shield,
    Zap,
    CheckCircle,
    Star,
    Award,
    Target,
    BarChart3,
    PieChart,
    Activity
} from 'lucide-react'
import Link from 'next/link'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, LineChart, Line } from 'recharts'

const demoStats = [
    { title: 'Total Employees', value: '1,234', icon: Users, color: 'text-blue-600' },
    { title: 'Present Today', value: '1,156', icon: Clock, color: 'text-green-600' },
    { title: 'Monthly Payroll', value: '₹45.2L', icon: DollarSign, color: 'text-purple-600' },
    { title: 'Avg Performance', value: '4.2/5', icon: TrendingUp, color: 'text-orange-600' }
]

const attendanceData = [
    { name: 'Mon', present: 1150, absent: 84 },
    { name: 'Tue', present: 1180, absent: 54 },
    { name: 'Wed', present: 1156, absent: 78 },
    { name: 'Thu', present: 1200, absent: 34 },
    { name: 'Fri', present: 1190, absent: 44 },
]

const departmentData = [
    { name: 'Engineering', value: 450, color: '#3B82F6' },
    { name: 'Sales', value: 280, color: '#10B981' },
    { name: 'Marketing', value: 180, color: '#F59E0B' },
    { name: 'HR', value: 120, color: '#EF4444' },
    { name: 'Finance', value: 204, color: '#8B5CF6' },
]

const features = [
    {
        category: 'Employee Management',
        items: [
            { name: 'Employee Directory', description: 'Comprehensive employee profiles and search', status: 'complete' },
            { name: 'Onboarding Workflow', description: 'Streamlined new hire process', status: 'complete' },
            { name: 'Department Management', description: 'Organize teams and hierarchies', status: 'complete' },
            { name: 'Role-based Access', description: 'Secure permissions system', status: 'complete' }
        ]
    },
    {
        category: 'Attendance & Time',
        items: [
            { name: 'Real-time Check-in/out', description: 'GPS-enabled attendance tracking', status: 'complete' },
            { name: 'Attendance Analytics', description: 'Detailed reports and insights', status: 'complete' },
            { name: 'Overtime Management', description: 'Automatic overtime calculations', status: 'complete' },
            { name: 'Leave Management', description: 'Request and approval workflow', status: 'complete' }
        ]
    },
    {
        category: 'Payroll & Benefits',
        items: [
            { name: 'Automated Payroll', description: 'Tax calculations and compliance', status: 'complete' },
            { name: 'Payslip Generation', description: 'Digital payslips with download', status: 'complete' },
            { name: 'Benefits Management', description: 'Health insurance and perks', status: 'complete' },
            { name: 'Expense Tracking', description: 'Employee expense management', status: 'complete' }
        ]
    },
    {
        category: 'Performance & Growth',
        items: [
            { name: 'Performance Reviews', description: '360-degree feedback system', status: 'complete' },
            { name: 'Goal Setting', description: 'OKRs and target tracking', status: 'complete' },
            { name: 'Skills Assessment', description: 'Competency mapping', status: 'complete' },
            { name: 'Career Planning', description: 'Growth path recommendations', status: 'complete' }
        ]
    }
]

const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'HR Director',
        company: 'TechCorp Inc.',
        content: 'This HR portal has transformed our operations. The automation features saved us 20+ hours per week.',
        rating: 5
    },
    {
        name: 'Michael Chen',
        role: 'CEO',
        company: 'StartupXYZ',
        content: 'Excellent platform for managing our growing team. The analytics provide valuable insights.',
        rating: 5
    },
    {
        name: 'Emily Rodriguez',
        role: 'Operations Manager',
        company: 'Global Solutions',
        content: 'User-friendly interface and comprehensive features. Our employees love the self-service options.',
        rating: 5
    }
]

export default function DemoPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            {/* Header */}
            <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-gray-900/80 sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold">HR Portal Demo</span>
                    </div>

                    <div className="space-x-4">
                        <Button variant="ghost" asChild>
                            <Link href="/auth/signin">Sign In</Link>
                        </Button>
                        <Button asChild>
                            <Link href="/auth/signup">Get Started</Link>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Badge className="mb-6 px-4 py-2 text-sm">
                            <Activity className="w-4 h-4 mr-2" />
                            Live Demo - Fully Functional
                        </Badge>

                        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Experience the Future of HR
                        </h1>

                        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                            Explore our comprehensive HR management system with real data and interactive features.
                            See how it can transform your organization.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                            <Button size="lg" className="btn-gradient text-white px-8 py-4 text-lg" asChild>
                                <Link href="/auth/signin">
                                    Try Live Demo
                                    <Zap className="w-5 h-5 ml-2" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" className="px-8 py-4 text-lg border-2" asChild>
                                <Link href="#features">
                                    View Features
                                    <BarChart3 className="w-5 h-5 ml-2" />
                                </Link>
                            </Button>
                        </div>

                        {/* Demo Credentials */}
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 max-w-4xl mx-auto">
                            <h3 className="text-lg font-semibold mb-4 text-blue-900 dark:text-blue-100">
                                Demo Login Credentials
                            </h3>
                            <div className="grid md:grid-cols-3 gap-4 text-sm">
                                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                                    <div className="font-medium text-blue-600 mb-2">Admin Access</div>
                                    <div>Email: admin@company.com</div>
                                    <div>Password: admin123</div>
                                </div>
                                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                                    <div className="font-medium text-green-600 mb-2">HR Manager</div>
                                    <div>Email: hr@company.com</div>
                                    <div>Password: hr123</div>
                                </div>
                                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                                    <div className="font-medium text-purple-600 mb-2">Employee</div>
                                    <div>Email: employee@company.com</div>
                                    <div>Password: emp123</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Live Dashboard Preview */}
            <section className="py-20 px-4 bg-white dark:bg-gray-900">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4">Live Dashboard Preview</h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Real-time data and interactive charts
                        </p>
                    </motion.div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {demoStats.map((stat, index) => (
                            <motion.div
                                key={stat.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 * index }}
                                viewport={{ once: true }}
                                whileHover={{ y: -4 }}
                            >
                                <Card className="card-hover border-0 shadow-lg">
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-sm font-medium">
                                            {stat.title}
                                        </CardTitle>
                                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">{stat.value}</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle>Weekly Attendance</CardTitle>
                                    <CardDescription>Employee attendance trends</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ResponsiveContainer width="100%" height={300}>
                                        <BarChart data={attendanceData}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="name" />
                                            <YAxis />
                                            <Tooltip />
                                            <Bar dataKey="present" fill="#10B981" name="Present" />
                                            <Bar dataKey="absent" fill="#EF4444" name="Absent" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle>Department Distribution</CardTitle>
                                    <CardDescription>Employee distribution by department</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ResponsiveContainer width="100%" height={300}>
                                        <RechartsPieChart>
                                            <Pie
                                                data={departmentData}
                                                cx="50%"
                                                cy="50%"
                                                labelLine={false}
                                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                                outerRadius={80}
                                                fill="#8884d8"
                                                dataKey="value"
                                            >
                                                {departmentData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                        </RechartsPieChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4">Complete Feature Set</h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Everything you need for modern HR management
                        </p>
                    </motion.div>

                    <div className="space-y-12">
                        {features.map((category, categoryIndex) => (
                            <motion.div
                                key={category.category}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                                viewport={{ once: true }}
                            >
                                <h3 className="text-2xl font-bold mb-6 text-center">{category.category}</h3>
                                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {category.items.map((item, index) => (
                                        <Card key={item.name} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                                            <CardHeader>
                                                <div className="flex items-center justify-between mb-2">
                                                    <CardTitle className="text-lg">{item.name}</CardTitle>
                                                    <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                                        <CheckCircle className="w-3 h-3 mr-1" />
                                                        Complete
                                                    </Badge>
                                                </div>
                                                <CardDescription>{item.description}</CardDescription>
                                            </CardHeader>
                                        </Card>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 px-4 bg-white dark:bg-gray-900">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4">What Our Users Say</h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Trusted by organizations worldwide
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                                viewport={{ once: true }}
                            >
                                <Card className="border-0 shadow-lg h-full">
                                    <CardHeader>
                                        <div className="flex items-center space-x-1 mb-4">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                            ))}
                                        </div>
                                        <CardDescription className="text-base italic">
                                            "{testimonial.content}"
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div>
                                            <div className="font-semibold">{testimonial.name}</div>
                                            <div className="text-sm text-gray-600 dark:text-gray-300">
                                                {testimonial.role} at {testimonial.company}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="container mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
                        <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                            Join thousands of companies using our platform to streamline their HR operations.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg" asChild>
                                <Link href="/auth/signup">
                                    Start Free Trial
                                    <Target className="w-5 h-5 ml-2" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg" asChild>
                                <Link href="/auth/signin">
                                    Try Demo Now
                                    <Award className="w-5 h-5 ml-2" />
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold">HR Management Portal</span>
                    </div>
                    <p className="text-gray-400 mb-4">
                        Complete HR solution for modern organizations
                    </p>
                    <p className="text-sm text-gray-500">
                        © 2024 HR Management Portal. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    )
}