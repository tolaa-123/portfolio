'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Plus, Edit, Trash2, FileText, CheckCircle, Download } from 'lucide-react'
import Link from 'next/link'
import CVDialog from '@/components/admin/CVDialog'

interface CV {
  _id: string
  fileName: string
  fileUrl: string
  version: string
  description?: string
  uploadedAt: string
  isActive: boolean
}

export default function CVPage() {
  const [cvs, setCVs] = useState<CV[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCV, setEditingCV] = useState<CV | null>(null)

  useEffect(() => {
    fetchCVs()
  }, [])

  const fetchCVs = async () => {
    try {
      const response = await fetch('/api/admin/cv')
      if (!response.ok) {
        throw new Error('Failed to fetch')
      }
      const data = await response.json()
      setCVs(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch CVs:', error)
      setCVs([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddCV = () => {
    setEditingCV(null)
    setDialogOpen(true)
  }

  const handleEditCV = (cv: CV) => {
    setEditingCV(cv)
    setDialogOpen(true)
  }

  const handleSaveCV = async (cvData: Omit<CV, '_id' | 'uploadedAt'> & { _id?: string }) => {
    try {
      // If setting as active, deactivate all others first
      if (cvData.isActive) {
        await Promise.all(
          cvs.filter(cv => cv.isActive && cv._id !== cvData._id).map(cv =>
            fetch(`/api/admin/cv/${cv._id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ ...cv, isActive: false })
            })
          )
        )
      }

      const method = cvData._id ? 'PUT' : 'POST'
      const url = cvData._id 
        ? `/api/admin/cv/${cvData._id}`
        : '/api/admin/cv'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cvData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to save CV')
      }

      setDialogOpen(false)
      setEditingCV(null)
      await fetchCVs()
    } catch (error) {
      console.error('Failed to save CV:', error)
      alert(`Failed to save CV: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const toggleActive = async (cv: CV) => {
    try {
      // Deactivate all others if setting this as active
      if (!cv.isActive) {
        await Promise.all(
          cvs.filter(c => c.isActive).map(c =>
            fetch(`/api/admin/cv/${c._id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ ...c, isActive: false })
            })
          )
        )
      }

      const response = await fetch(`/api/admin/cv/${cv._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...cv, isActive: !cv.isActive })
      })

      if (!response.ok) {
        throw new Error('Failed to toggle active status')
      }

      await fetchCVs()
    } catch (error) {
      console.error('Failed to toggle active:', error)
      alert('Failed to update CV status')
    }
  }

  const deleteCV = async (id: string) => {
    if (!confirm('Are you sure you want to delete this CV?')) return
    
    try {
      const response = await fetch(`/api/admin/cv/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error('Failed to delete')
      }
      fetchCVs()
    } catch (error) {
      console.error('Failed to delete CV:', error)
      alert('Failed to delete CV. Please try again.')
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button asChild variant="outline">
              <Link href="/admin/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Manage CV</h1>
              <p className="text-muted-foreground">Upload and manage different versions of your CV</p>
            </div>
          </div>
          <Button onClick={handleAddCV}>
            <Plus className="mr-2 h-4 w-4" />
            Upload CV
          </Button>
        </div>

        {cvs.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No CVs uploaded yet. Click "Upload CV" to add your first CV.
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {cvs.map((cv) => (
              <Card key={cv._id} className={`hover:shadow-lg transition-shadow ${cv.isActive ? 'border-2 border-green-500' : ''}`}>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex-shrink-0">
                      <FileText className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-xl">{cv.fileName}</CardTitle>
                        {cv.isActive && (
                          <span className="flex items-center gap-1 text-xs bg-green-600 text-white px-2 py-1 rounded">
                            <CheckCircle className="h-3 w-3" />
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">Version: {cv.version}</p>
                      <p className="text-xs text-muted-foreground">
                        Uploaded: {new Date(cv.uploadedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {cv.description && (
                    <p className="text-sm text-muted-foreground mb-4">{cv.description}</p>
                  )}
                  <div className="flex gap-2 flex-wrap">
                    <Button 
                      size="sm" 
                      variant={cv.isActive ? "default" : "outline"}
                      onClick={() => toggleActive(cv)}
                      className={cv.isActive ? 'bg-green-600 hover:bg-green-700' : ''}
                    >
                      {cv.isActive ? (
                        <>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Active
                        </>
                      ) : (
                        'Set Active'
                      )}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleEditCV(cv)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(cv.fileUrl, '_blank')}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteCV(cv._id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Info Card */}
        <Card className="mt-8 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">💡 CV Management Tips</h3>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Upload different versions for different job types (e.g., "Backend Developer", "Full Stack")</li>
              <li>• Only one CV can be active at a time - this is shown on your website</li>
              <li>• Use clear version names to identify each CV quickly</li>
              <li>• Store CV files in the /public folder or use external URLs</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <CVDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false)
          setEditingCV(null)
        }}
        onSave={handleSaveCV}
        cv={editingCV}
      />
    </div>
  )
}
