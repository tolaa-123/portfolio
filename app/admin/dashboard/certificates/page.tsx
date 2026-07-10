'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Plus, Edit, Trash2, ExternalLink, Award } from 'lucide-react'
import Link from 'next/link'
import CertificateDialog from '@/components/admin/CertificateDialog'

interface Certificate {
  _id: string
  title: string
  issuer: string
  issueDate: string
  credentialId?: string
  credentialUrl?: string
  description?: string
}

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCertificate, setEditingCertificate] = useState<Certificate | null>(null)

  useEffect(() => {
    fetchCertificates()
  }, [])

  const fetchCertificates = async () => {
    try {
      const response = await fetch('/api/admin/certificates')
      if (!response.ok) {
        throw new Error('Failed to fetch')
      }
      const data = await response.json()
      setCertificates(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch certificates:', error)
      setCertificates([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddCertificate = () => {
    setEditingCertificate(null)
    setDialogOpen(true)
  }

  const handleEditCertificate = (certificate: Certificate) => {
    setEditingCertificate(certificate)
    setDialogOpen(true)
  }

  const handleSaveCertificate = async (certificateData: Omit<Certificate, '_id'> & { _id?: string }) => {
    try {
      const method = certificateData._id ? 'PUT' : 'POST'
      const url = certificateData._id 
        ? `/api/admin/certificates/${certificateData._id}`
        : '/api/admin/certificates'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(certificateData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to save certificate')
      }

      setDialogOpen(false)
      setEditingCertificate(null)
      await fetchCertificates()
    } catch (error) {
      console.error('Failed to save certificate:', error)
      alert(`Failed to save certificate: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const deleteCertificate = async (id: string) => {
    if (!confirm('Are you sure you want to delete this certificate?')) return
    
    try {
      const response = await fetch(`/api/admin/certificates/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error('Failed to delete')
      }
      fetchCertificates()
    } catch (error) {
      console.error('Failed to delete certificate:', error)
      alert('Failed to delete certificate. Please try again.')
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
              <h1 className="text-3xl font-bold">Manage Certificates</h1>
              <p className="text-muted-foreground">Add and manage your certifications</p>
            </div>
          </div>
          <Button onClick={handleAddCertificate}>
            <Plus className="mr-2 h-4 w-4" />
            Add Certificate
          </Button>
        </div>

        {certificates.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No certificates yet. Click "Add Certificate" to add your first certification.
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {certificates.map((cert) => (
              <Card key={cert._id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex-shrink-0">
                      <Award className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{cert.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(cert.issueDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long'
                        })}
                        {cert.credentialId && ` • ID: ${cert.credentialId}`}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {cert.description && (
                    <p className="text-sm text-muted-foreground mb-4">{cert.description}</p>
                  )}
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleEditCertificate(cert)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteCertificate(cert._id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    {cert.credentialUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(cert.credentialUrl, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <CertificateDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false)
          setEditingCertificate(null)
        }}
        onSave={handleSaveCertificate}
        certificate={editingCertificate}
      />
    </div>
  )
}
