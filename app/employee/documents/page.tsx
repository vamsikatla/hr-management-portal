'use client'

import { useState } from 'react'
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
  FolderOpen,
  Tag,
  BookOpen
} from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'

// Employee-accessible documents (public only)
const employeeDocuments = [
  {
    id: '1',
    title: 'Employee Handbook 2024',
    description: 'Complete guide for all employees covering policies, procedures, and benefits',
    fileName: 'employee-handbook-2024.pdf',
    fileSize: 2048576,
    fileType: 'PDF',
    category: 'Policies',
    tags: ['handbook', 'policies', 'benefits'],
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
    downloadCount: 89
  },
  {
    id: '3',
    title: 'Code of Conduct',
    description: 'Company code of conduct and ethical guidelines',
    fileName: 'code-of-conduct.pdf',
    fileSize: 1024000,
    fileType: 'PDF',
    category: 'Policies',
    tags: ['conduct', 'ethics', 'guidelines'],
    downloadCount: 134
  },
  {
    id: '4',
    title: 'Benefits Guide',
    description: 'Comprehensive guide to employee benefits and perks',
    fileName: 'benefits-guide.pdf',
    fileSize: 1536000,
    fileType: 'PDF',
    category: 'Benefits',
    tags: ['benefits', 'insurance', 'perks'],
    downloadCount: 98
  },
  {
    id: '5',
    title: 'Emergency Procedures',
    description: 'Safety and emergency procedures for the workplace',
    fileName: 'emergency-procedures.pdf',
    fileSize: 768000,
    fileType: 'PDF',
    category: 'Safety',
    tags: ['emergency', 'safety', 'procedures'],
    downloadCount: 67
  },
  {
    id: '6',
    title: 'IT Usage Policy',
    description: 'Guidelines for using company IT resources',
    fileName: 'it-usage-policy.pdf',
    fileSize: 512000,
    fileType: 'PDF',
    category: 'Policies',
    tags: ['IT', 'technology', 'usage'],
    downloadCount: 78
  }
]

export default function EmployeeDocumentsPage() {
  const [documents, setDocuments] = useState(employeeDocuments)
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

  const handleDownload = (document: any) => {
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
    <DashboardLayout requiredRole="EMPLOYEE">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-8 text-white"
        >
          <div className="relative z-10">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Company Documents</h1>
                <p className="text-emerald-100">
                  Access important company documents and resources
                </p>
              </div>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 backdrop-blur-sm" />
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Available Documents',
              value: documents.length,
              icon: FileText,
              color: 'text-blue-600'
            },
            {
              title: 'Categories',
              value: categories.length,
              icon: FolderOpen,
              color: 'text-green-600'
            },
            {
              title: 'Most Downloaded',
              value: documents.reduce((max, doc) => doc.downloadCount > max.downloadCount ? doc : max, documents[0])?.title.split(' ')[0] || 'N/A',
              icon: Download,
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
                <Search className="h-5 w-5 text-primary" />
                <span>Find Documents</span>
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
                      <div className="p-3 bg-gradient-to-br from-primary/10 to-primary/20 rounded-lg">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-2">{document.title}</CardTitle>
                        <Badge variant="secondary" className="mt-1">{document.category}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                      {document.description}
                    </p>

                    <div className="space-y-2 text-sm bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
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
                        {document.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                        {document.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{document.tags.length - 3} more
                          </Badge>
                        )}
                      </div>
                    )}

                    <Button 
                      className="w-full btn-gradient text-white" 
                      onClick={() => handleDownload(document)}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Document
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredDocuments.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                No documents found
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Try adjusting your search criteria
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Popular Documents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Most Popular Documents</CardTitle>
              <CardDescription>
                Frequently accessed documents by employees
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {documents
                  .sort((a, b) => b.downloadCount - a.downloadCount)
                  .slice(0, 5)
                  .map((doc, index) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium text-primary">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium">{doc.title}</div>
                          <div className="text-sm text-gray-500">{doc.category}</div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {doc.downloadCount} downloads
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}