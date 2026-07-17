'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { X } from 'lucide-react'

interface Project {
  _id?: string
  title: string
  description: string
  longDescription?: string
  category: string
  tech: string[]
  github: string
  live?: string
  image: string
  images?: string[]
  featured: boolean
  order?: number
}

interface ProjectDialogProps {
  open: boolean
  onClose: () => void
  onSave: (project: Project) => void
  project?: Project | null
}

export default function ProjectDialog({ open, onClose, onSave, project }: ProjectDialogProps) {
  const [formData, setFormData] = useState<Project>({
    title: '',
    description: '',
    longDescription: '',
    category: '',
    tech: [],
    github: '',
    live: '',
    image: '',
    images: [],
    featured: false,
    order: 0
  })
  const [techInput, setTechInput] = useState('')
  const [imagesInput, setImagesInput] = useState('')

  useEffect(() => {
    if (project) {
      setFormData(project)
      setTechInput(project.tech.join(', '))
      setImagesInput(project.images?.join(', ') || '')
    } else {
      setFormData({
        title: '',
        description: '',
        longDescription: '',
        category: '',
        tech: [],
        github: '',
        live: '',
        image: '',
        images: [],
        featured: false,
        order: 0
      })
      setTechInput('')
      setImagesInput('')
    }
  }, [project, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const techArray = techInput.split(',').map(t => t.trim()).filter(t => t)
    const imagesArray = imagesInput.split(',').map(i => i.trim()).filter(i => i)
    
    onSave({
      ...formData,
      tech: techArray,
      images: imagesArray.length > 0 ? imagesArray : [formData.image]
    })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{project?._id ? 'Edit Project' : 'Add New Project'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Project Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="category">Category *</Label>
            <Input
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              placeholder="e.g., Web Application, SaaS, Enterprise System"
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Short Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
            />
          </div>

          <div>
            <Label htmlFor="longDescription">Long Description</Label>
            <Textarea
              id="longDescription"
              value={formData.longDescription || ''}
              onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="tech">Technologies (comma-separated) *</Label>
            <Input
              id="tech"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="React, Next.js, TypeScript, MongoDB"
              required
            />
            <p className="text-xs text-muted-foreground mt-1">
              Separate each technology with a comma
            </p>
          </div>

          <div>
            <Label htmlFor="github">GitHub URL *</Label>
            <Input
              id="github"
              type="url"
              value={formData.github}
              onChange={(e) => setFormData({ ...formData, github: e.target.value })}
              placeholder="https://github.com/username/repo"
              required
            />
          </div>

          <div>
            <Label htmlFor="live">Live Demo URL</Label>
            <Input
              id="live"
              type="url"
              value={formData.live || ''}
              onChange={(e) => setFormData({ ...formData, live: e.target.value })}
              placeholder="https://project-demo.com"
            />
          </div>

          <div>
            <Label htmlFor="image">Main Image URL *</Label>
            <Input
              id="image"
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="/projects/project-1.png"
              required
            />
          </div>

          <div>
            <Label htmlFor="images">Additional Images (comma-separated)</Label>
            <Input
              id="images"
              value={imagesInput}
              onChange={(e) => setImagesInput(e.target.value)}
              placeholder="/projects/img1.png, /projects/img2.png"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Leave empty to use main image only
            </p>
          </div>

          <div>
            <Label htmlFor="order">Display Order</Label>
            <Input
              id="order"
              type="number"
              value={formData.order || 0}
              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
              placeholder="1"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="w-4 h-4"
            />
            <Label htmlFor="featured" className="cursor-pointer">
              Featured / Production Ready
            </Label>
          </div>

          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {project?._id ? 'Update Project' : 'Add Project'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
