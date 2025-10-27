'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Eye,
  FolderOpen,
  Tag,
  Upload
} from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import { formatDate } from '@/lib/utils'

// Same document interface and sample data as admin
interface Document {
  id: string
  title: string
  description?: string
  fileName: string
  fileSize: number
  fileType: string
  category: string
  tags: string[]
  uploadedBy: string
  uploadedAt: string
  lastModified: string
  isPublic: boolean
  downloadCount: number
}

const sampleDocuments: Document[] = [
  {
    id: '1',
    title: 'Employee Handbook 2024',
    description: 'Complete guide for all employees covering policies, procedures, and benefits',
    fileName: 'employee-handbook-2024.pdf',
    fileSize: 2048576,
    fileType: 'PDF',
    category: 'Policies',
    tags: ['handbook', 'policies', 'benefits'],
    uploadedBy: 'HR Admin',
    uploadedAt: '2024-01-15T10:00:00Z',
    lastModified: '2024-01-20T14:30:00Z',
    isPublic: true,
    downloadCount: 156
  },
  {
    id: '2',
    title: 'Leave Application Form',
    description: 'Standard form for requesting time off',
    fileName: 'leave-application-form.docx',
    fileSize: 524288,
    fileType: 'DOCX',
    category: 'Forms',
    tags: ['leave', 'form', 'application'],
    uploadedBy: 'HR Manager',
    uploadedAt: '2024-01-10T09:15:00Z',
    lastModified: '2024-01-10T09:15:00Z',
    isPublic: true,
    downloadCount: 89
  },
  {
    id: '4',
    title: 'Performance Review Template',
    description: 'Template for conducting employee performance evaluations',
    fileName: 'performance-review-template.xlsx',
    fileSize: 786432,
    fileType: 'XLSX',
    category: 'Templates',
    tags: ['performance', 'review', 'template'],
    uploadedBy: 'HR Director',
    uploadedAt: '2024-01-08T13:30:00Z',
    lastModified: '2024-01-15T10:45:00Z',
    isPublic: true,
    downloadCount: 67
  },
  {
    id: '5',
    title: 'HR Policies Manual',
    description: 'Comprehensive HR policies and procedures',
    fileName: 'hr-policies-manual.pdf',
    fileSize: 1536000,
    fileType: 'PDF',
    category: 'Policies',
    tags: ['HR', 'policies', 'procedures'],
    uploadedBy: 'HR Director',
    uploadedAt: '2024-01-12T11:00:00Z',
    lastModified: '2024-01-18T15:20:00Z',
    isPublic: true,
    downloadCount: 45
  }
]

export default function HRDocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>(sampleDocuments.filter(doc => doc.isPublic))
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const { toast } = useToast()

  const categories = Array.from(new Set(documents.map(doc => doc.category)))

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = searchQuery === '' || 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCategory = selectedCategory === '' || doc.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const handleDownload = (document: Document) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === document.id 
        ? { ...doc, downloadCount: doc.downloadCount + 1 }
        : doc
    ))

    toast({
      title: 'Download Started',
      description: `Downloading ${document.fileName}`,
    })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <DashboardLayout requiredRole="HR">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 p-8 text-white"
        >
          <div className="relative z-10">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">HR Documents</h1>
                <p className="text-green-100">
                  Access and manage HR-related documents
                </p>
              </div>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 backdrop-blur-sm" />
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Available Documents',
              value: documents.length,
              icon: FileText,
              color: 'text-blue-600'
            },
            {
              title: 'Total Downloads',
              value: documents.reduce((sum, doc) => sum + doc.downloadCount, 0),
              icon: Download,
              color: 'text-green-600'
            },
            {
              title: 'Categories',
              value: categories.length,
              icon: FolderOpen,
              color: 'text-purple-600'
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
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

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-primary" />
                <span>Search Documents</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[300px] relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search documents..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Documents Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocuments.map((document, index) => (
              <motion.div
                key={document.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -4 }}
              >
                <Card className="card-hover border-0 shadow-lg h-full">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-2">{document.title}</CardTitle>
                        <Badge variant="secondary" className="mt-1">{document.category}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {document.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                        {document.description}
                      </p>
                    )}

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">File:</span>
                        <span className="font-medium">{document.fileName}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">Size:</span>
                        <span>{formatFileSize(document.fileSize)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">Downloads:</span>
                        <span>{document.downloadCount}</span>
                      </div>
                    </div>

                    {document.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {document.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <Button 
                      className="w-full" 
                      onClick={() => handleDownload(document)}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}