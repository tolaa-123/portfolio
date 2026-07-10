'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface CV {
  _id?: string
  fileName: string
  fileUrl: string
  version: string
  description?: string
  isActive: boolean
}

interface CVDialogProps {
  open: boolean
  onClose: () => void
  onSave: (cv: CV) => void
  cv?: CV | null
}

export default function CVDialog({ open, onClose, onSave, cv }: CVDialogProps) {
  const [formData, setFormData] = useState<CV>({
    fileName: '',
    fileUrl: '',
    version: '',
    description: '',
    isActive: false
  })

  useEffect(() => {
    if (cv) {
      setFormData({
        _id: cv._id,
        fileName: cv.fileName || '',
        fileUrl: cv.fileUrl || '',
        version: cv.version || '',
        description: cv.description || '',
        isActive: cv.isActive || false
      })
    } else {
      setFormData({
        fileName: '',
        fileUrl: '',
        version: '1.0',
        description: '',
        isActive: false
      })
    }
  }, [cv, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{cv?._id ? 'Edit CV' : 'Upload New CV'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="fileName">File Name *</Label>
            <Input
              id="fileName"
              value={formData.fileName}
              onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
              placeholder="e.g., CV_Dereje_Ayele_2024.pdf"
              required
            />
          </div>

          <div>
            <Label htmlFor="fileUrl">File URL *</Label>
            <Input
              id="fileUrl"
              type="url"
              value={formData.fileUrl}
              onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })}
              placeholder="/cv/my-cv.pdf or https://example.com/cv.pdf"
              required
            />
            <p className="text-xs text-muted-foreground mt-1">
              Upload your CV to /public folder or use external URL
            </p>
          </div>

          <div>
            <Label htmlFor="version">Version *</Label>
            <Input
              id="version"
              value={formData.version}
              onChange={(e) => setFormData({ ...formData, version: e.target.value })}
              placeholder="e.g., 1.0, Software Engineer, Data Analyst"
              required
            />
            <p className="text-xs text-muted-foreground mt-1">
              Use version numbers or job-specific labels (e.g., "Frontend Developer V2")
            </p>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              placeholder="e.g., General CV, Tailored for Software Engineer positions, Backend focus"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              className="w-4 h-4"
            />
            <Label htmlFor="isActive" className="cursor-pointer">
              Set as Active CV (will be shown on website)
            </Label>
          </div>

          <p className="text-xs text-yellow-600 dark:text-yellow-400">
            ⚠️ Only one CV can be active at a time. Setting this as active will deactivate others.
          </p>

          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {cv?._id ? 'Update CV' : 'Upload CV'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
