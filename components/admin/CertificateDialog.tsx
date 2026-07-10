'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface Certificate {
  _id?: string
  title: string
  issuer: string
  issueDate: string
  credentialId?: string
  credentialUrl?: string
  description?: string
  order?: number
}

interface CertificateDialogProps {
  open: boolean
  onClose: () => void
  onSave: (certificate: Certificate) => void
  certificate?: Certificate | null
}

export default function CertificateDialog({ open, onClose, onSave, certificate }: CertificateDialogProps) {
  const [formData, setFormData] = useState<Certificate>({
    title: '',
    issuer: '',
    issueDate: new Date().toISOString().split('T')[0],
    credentialId: '',
    credentialUrl: '',
    description: '',
    order: 0
  })

  useEffect(() => {
    if (certificate) {
      setFormData({
        _id: certificate._id,
        title: certificate.title || '',
        issuer: certificate.issuer || '',
        issueDate: certificate.issueDate ? certificate.issueDate.split('T')[0] : new Date().toISOString().split('T')[0],
        credentialId: certificate.credentialId || '',
        credentialUrl: certificate.credentialUrl || '',
        description: certificate.description || '',
        order: certificate.order || 0
      })
    } else {
      setFormData({
        title: '',
        issuer: '',
        issueDate: new Date().toISOString().split('T')[0],
        credentialId: '',
        credentialUrl: '',
        description: '',
        order: 0
      })
    }
  }, [certificate, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{certificate?._id ? 'Edit Certificate' : 'Add New Certificate'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Certificate Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Udacity Software Development Certificate"
              required
            />
          </div>

          <div>
            <Label htmlFor="issuer">Issuer *</Label>
            <Input
              id="issuer"
              value={formData.issuer}
              onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
              placeholder="e.g., Udacity, Coursera, FreeCodeCamp"
              required
            />
          </div>

          <div>
            <Label htmlFor="issueDate">Issue Date *</Label>
            <Input
              id="issueDate"
              type="date"
              value={formData.issueDate}
              onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="credentialId">Credential ID</Label>
            <Input
              id="credentialId"
              value={formData.credentialId || ''}
              onChange={(e) => setFormData({ ...formData, credentialId: e.target.value })}
              placeholder="e.g., cert-12345"
            />
          </div>

          <div>
            <Label htmlFor="credentialUrl">Certificate URL</Label>
            <Input
              id="credentialUrl"
              type="url"
              value={formData.credentialUrl || ''}
              onChange={(e) => setFormData({ ...formData, credentialUrl: e.target.value })}
              placeholder="/certificate.pdf or https://verify.example.com"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Use relative path (/certificate.pdf) for local files or full URL for external links
            </p>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              placeholder="Brief description of what you learned or achieved"
            />
          </div>

          <div>
            <Label htmlFor="order">Display Order</Label>
            <Input
              id="order"
              type="number"
              value={formData.order || 0}
              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
              placeholder="0"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Lower numbers appear first
            </p>
          </div>

          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {certificate?._id ? 'Update Certificate' : 'Add Certificate'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
