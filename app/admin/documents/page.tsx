'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Upload,
  FolderOpen,
  Calendar,
  User,
  Tag
} from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import { formatDate } from '@/lib/utils'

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

const documentCategories = [
  'Policies',
  'Procedures',
  'Forms',
  'Templates',
  'Contracts',
  'Reports',
  'Training',
  'Legal',
  'HR',
  'Finance'
]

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
    id: '3',
    title: 'IT Security Policy',
    description: 'Guidelines for information security and data protection',
    fileName: 'it-security-policy.pdf',
    fileSize: 1048576,
    fileType: 'PDF',
    category: 'Policies',
    tags: ['security', 'IT', 'data protection'],
    uploadedBy: 'IT Admin',
    uploadedAt: '2024-01-05T16:45:00Z',
    lastModified: '2024-01-12T11:20:00Z',
    isPublic: false,
    downloadCount: 34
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
  }
]

export default function AdminDocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>(sampleDocuments)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)
  const { toast } = useToast()

  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: '',
    tags: '',
    isPublic: true,
    file: null as File | null
  })

  const [stats, setStats] = useState({
    totalDocuments: 0,
    totalDownloads: 0,
    publicDocuments: 0,
    categories: 0
  })

  useEffect(() => {
    calculateStats()
  }, [documents])

  const calculateStats = () => {
    setStats({
      totalDocuments: documents.length,
      totalDownloads: documents.reduce((sum, doc) => sum + doc.downloadCount, 0),
      publicDocuments: documents.filter(doc => doc.isPublic).length,
      categories: Array.from(new Set(documents.map(doc => doc.category))).length
    })
  }

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = searchQuery === '' || 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCategory = selectedCategory === '' || doc.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate file upload
      await new Promise(resolve => setTimeout(resolve, 2000))

      const newDocument: Document = {
        id: Date.now().toString(),
        title: uploadForm.title,
        description: uploadForm.description,
        fileName: uploadForm.file?.name || 'unknown.file',
        fileSize: uploadForm.file?.size || 0,
        fileType: uploadForm.file?.name.split('.').pop()?.toUpperCase() || 'UNKNOWN',
        category: uploadForm.category,
        tags: uploadForm.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        uploadedBy: 'Current User',
        uploadedAt: new Date().toISOString(),
        lastModified: new Date().toISOString(),
        isPublic: uploadForm.isPublic,
        downloadCount: 0
      }

      setDocuments(prev => [newDocument, ...prev])
      setIsUploadDialogOpen(false)
      setUploadForm({
        title: '',
        description: '',
        category: '',
        tags: '',
        isPublic: true,
        file: null
      })

      toast({
        title: 'Success',
        description: 'Document uploaded successfully!',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to upload document',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (document: Document) => {
    setSelectedDocument(document)
    setUploadForm({
      title: document.title,
      description: document.description || '',
      category: document.category,
      tags: document.tags.join(', '),
      isPublic: document.isPublic,
      file: null
    })
    setIsEditDialogOpen(true)
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDocument) return

    setIsLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      setDocuments(prev => prev.map(doc => 
        doc.id === selectedDocument.id 
          ? {
              ...doc,
              title: uploadForm.title,
              description: uploadForm.description,
              category: uploadForm.category,
              tags: uploadForm.tags.split(',').map(tag => tag.trim()).filter(Boolean),
              isPublic: uploadForm.isPublic,
              lastModified: new Date().toISOString()
            }
          : doc
      ))

      setIsEditDialogOpen(false)
      setSelectedDocument(null)

      toast({
        title: 'Success',
        description: 'Document updated successfully!',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update document',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (documentId: string) => {
    if (!confirm('Are you sure you want to delete this document?')) return

    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setDocuments(prev => prev.filter(doc => doc.id !== documentId))
      
      toast({
        title: 'Success',
        description: 'Document deleted successfully!',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete document',
        variant: 'destructive',
      })
    }
  }

  const handleDownload = (document: Document) => {
    // Simulate download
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
    <DashboardLayout requiredRole="ADMIN">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-white"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Document Management</h1>
                  <p className="text-indigo-100">
                    Organize and manage company documents
                  </p>
                </div>
              </div>
              <Button className="bg-white text-indigo-600 hover:bg-gray-100" onClick={() => setIsUploadDialogOpen(true)}>
                <Upload className="w-4 h-4 mr-2" />
                Upload Document
              </Button>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 rounded-full bg-white/10 backdrop-blur-sm" />
          <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-24 w-24 rounded-full bg-white/5 backdrop-blur-sm" />
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Total Documents',
              value: stats.totalDocuments,
              icon: FileText,
              color: 'text-blue-600',
              bgColor: 'bg-blue-50 dark:bg-blue-900/20'
            },
            {
              title: 'Total Downloads',
              value: stats.totalDownloads,
              icon: Download,
              color: 'text-green-600',
              bgColor: 'bg-green-50 dark:bg-green-900/20'
            },
            {
              title: 'Public Documents',
              value: stats.publicDocuments,
              icon: Eye,
              color: 'text-purple-600',
              bgColor: 'bg-purple-50 dark:bg-purple-900/20'
            },
            {
              title: 'Categories',
              value: stats.categories,
              icon: FolderOpen,
              color: 'text-orange-600',
              bgColor: 'bg-orange-50 dark:bg-orange-900/20'
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="card-hover border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-t-lg">
              <CardTitle className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-primary" />
                <span>Search & Filter</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-[300px] relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search documents by title, description, or tags..."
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
                    <SelectItem value="all">All Categories</SelectItem>
                    {documentCategories.map((category) => (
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
          transition={{ delay: 0.6 }}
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
                <Card className="card-hover border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <FileText className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg line-clamp-2">{document.title}</CardTitle>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary">{document.category}</Badge>
                            {document.isPublic ? (
                              <Badge variant="default">Public</Badge>
                            ) : (
                              <Badge variant="outline">Private</Badge>
                            )}
                          </div>
                        </div>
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
                      <div className="flex items-center justify-between">
                        <span className="text-gray-500">Modified:</span>
                        <span>{formatDate(document.lastModified)}</span>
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

                    <div className="flex space-x-2 pt-2">
                      <Button size="sm" variant="outline" onClick={() => handleDownload(document)}>
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleEdit(document)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDelete(document.id)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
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
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {searchQuery || selectedCategory 
                  ? "Try adjusting your search criteria" 
                  : "Upload your first document to get started"
                }
              </p>
              <Button onClick={() => setIsUploadDialogOpen(true)}>
                <Upload className="w-4 h-4 mr-2" />
                Upload Document
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Upload Dialog */}
        <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Upload New Document</DialogTitle>
              <DialogDescription>
                Add a new document to the system
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleUpload}>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="file">File</Label>
                  <Input
                    id="file"
                    type="file"
                    onChange={(e) => setUploadForm(prev => ({ ...prev, file: e.target.files?.[0] || null }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={uploadForm.title}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={uploadForm.description}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={uploadForm.category} onValueChange={(value) => setUploadForm(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {documentCategories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags (comma-separated)</Label>
                    <Input
                      id="tags"
                      value={uploadForm.tags}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, tags: e.target.value }))}
                      placeholder="tag1, tag2, tag3"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isPublic"
                    checked={uploadForm.isPublic}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, isPublic: e.target.checked }))}
                  />
                  <Label htmlFor="isPublic">Make this document public</Label>
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Uploading...' : 'Upload Document'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Edit Document</DialogTitle>
              <DialogDescription>
                Update document information
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleUpdate}>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="editTitle">Title</Label>
                  <Input
                    id="editTitle"
                    value={uploadForm.title}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="editDescription">Description</Label>
                  <Textarea
                    id="editDescription"
                    value={uploadForm.description}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="editCategory">Category</Label>
                    <Select value={uploadForm.category} onValueChange={(value) => setUploadForm(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {documentCategories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="editTags">Tags (comma-separated)</Label>
                    <Input
                      id="editTags"
                      value={uploadForm.tags}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, tags: e.target.value }))}
                      placeholder="tag1, tag2, tag3"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="editIsPublic"
                    checked={uploadForm.isPublic}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, isPublic: e.target.checked }))}
                  />
                  <Label htmlFor="editIsPublic">Make this document public</Label>
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Updating...' : 'Update Document'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}