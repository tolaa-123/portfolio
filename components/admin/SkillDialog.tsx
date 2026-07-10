'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface Skill {
  _id?: string
  name: string
  category: string
  level: number
  icon?: string
  order?: number
}

interface SkillDialogProps {
  open: boolean
  onClose: () => void
  onSave: (skill: Skill) => void
  skill?: Skill | null
}

const categories = ['Frontend', 'Backend', 'Database', 'Tools', 'Other']

export default function SkillDialog({ open, onClose, onSave, skill }: SkillDialogProps) {
  const [formData, setFormData] = useState<Skill>({
    name: '',
    category: 'Frontend',
    level: 50,
    icon: '',
    order: 0
  })

  useEffect(() => {
    if (skill) {
      // Ensure all fields including _id are copied
      setFormData({
        _id: skill._id,
        name: skill.name,
        category: skill.category,
        level: skill.level,
        icon: skill.icon || '',
        order: skill.order || 0
      })
    } else {
      setFormData({
        name: '',
        category: 'Frontend',
        level: 50,
        icon: '',
        order: 0
      })
    }
  }, [skill, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Pass the complete formData which includes _id when editing
    onSave(formData)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{skill?._id ? 'Edit Skill' : 'Add New Skill'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Skill Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="React, Node.js, MongoDB..."
              required
            />
          </div>

          <div>
            <Label htmlFor="category">Category *</Label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-md"
              required
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="icon">Icon (emoji) *</Label>
            <Input
              id="icon"
              value={formData.icon}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
              placeholder="⚛️, 🟢, 🍃, 📦..."
              maxLength={2}
              required
            />
            <p className="text-xs text-muted-foreground mt-1">
              Use emoji: ⚛️ 🟢 🐘 🍃 🐬 📦 🐳 💻 🎨 💨 📘 🟨
            </p>
          </div>

          <div>
            <Label htmlFor="level">Proficiency Level: {formData.level}%</Label>
            <input
              type="range"
              id="level"
              min="0"
              max="100"
              step="5"
              value={formData.level}
              onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Beginner</span>
              <span>Intermediate</span>
              <span>Advanced</span>
              <span>Expert</span>
            </div>
          </div>

          <div>
            <Label htmlFor="order">Display Order</Label>
            <Input
              id="order"
              type="number"
              value={formData.order}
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
              {skill?._id ? 'Update Skill' : 'Add Skill'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
