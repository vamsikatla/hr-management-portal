import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const isPublic = searchParams.get('public')

    // Sample documents data - in a real app, this would come from a database
    const documents = [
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
      }
    ]

    // Filter documents based on user role and query parameters
    let filteredDocuments = documents

    // If not admin, only show public documents
    if (session.user.role !== 'ADMIN') {
      filteredDocuments = filteredDocuments.filter(doc => doc.isPublic)
    }

    // Apply filters
    if (category) {
      filteredDocuments = filteredDocuments.filter(doc => doc.category === category)
    }

    if (search) {
      const searchLower = search.toLowerCase()
      filteredDocuments = filteredDocuments.filter(doc => 
        doc.title.toLowerCase().includes(searchLower) ||
        doc.description?.toLowerCase().includes(searchLower) ||
        doc.tags.some(tag => tag.toLowerCase().includes(searchLower))
      )
    }

    if (isPublic !== null) {
      filteredDocuments = filteredDocuments.filter(doc => doc.isPublic === (isPublic === 'true'))
    }

    return NextResponse.json(filteredDocuments)
  } catch (error) {
    console.error('Error fetching documents:', error)
    return NextResponse.json(
      { error: 'Failed to fetch documents' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || (session.user.role !== 'ADMIN' && session.user.role !== 'HR')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, description, category, tags, isPublic, fileName, fileSize, fileType } = body

    // In a real application, you would:
    // 1. Validate the input
    // 2. Handle file upload to storage (AWS S3, etc.)
    // 3. Save document metadata to database
    // 4. Return the created document

    const newDocument = {
      id: Date.now().toString(),
      title,
      description,
      fileName,
      fileSize,
      fileType,
      category,
      tags: Array.isArray(tags) ? tags : tags.split(',').map((tag: string) => tag.trim()),
      uploadedBy: session.user.name || 'Unknown',
      uploadedAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      isPublic: isPublic || false,
      downloadCount: 0
    }

    return NextResponse.json(newDocument, { status: 201 })
  } catch (error) {
    console.error('Error creating document:', error)
    return NextResponse.json(
      { error: 'Failed to create document' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || (session.user.role !== 'ADMIN' && session.user.role !== 'HR')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { id, title, description, category, tags, isPublic } = body

    // In a real application, you would:
    // 1. Validate the input
    // 2. Update document in database
    // 3. Return the updated document

    const updatedDocument = {
      id,
      title,
      description,
      category,
      tags: Array.isArray(tags) ? tags : tags.split(',').map((tag: string) => tag.trim()),
      isPublic: isPublic || false,
      lastModified: new Date().toISOString()
    }

    return NextResponse.json(updatedDocument)
  } catch (error) {
    console.error('Error updating document:', error)
    return NextResponse.json(
      { error: 'Failed to update document' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Document ID required' }, { status: 400 })
    }

    // In a real application, you would:
    // 1. Delete document from storage
    // 2. Remove document record from database

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting document:', error)
    return NextResponse.json(
      { error: 'Failed to delete document' },
      { status: 500 }
    )
  }
}