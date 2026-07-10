'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Plus, Edit, Trash2 } from 'lucide-react'
import Link from 'next/link'
import SkillDialog from '@/components/admin/SkillDialog'

interface Skill {
  _id: string
  name: string
  category: string
  level: number
  icon?: string
  order?: number
}

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)

  useEffect(() => {
    fetchSkills()
  }, [])

  const fetchSkills = async () => {
    try {
      const response = await fetch('/api/admin/skills')
      if (!response.ok) {
        throw new Error('Failed to fetch')
      }
      const data = await response.json()
      setSkills(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch skills:', error)
      setSkills([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddSkill = () => {
    setEditingSkill(null)
    setDialogOpen(true)
  }

  const handleEditSkill = (skill: Skill) => {
    setEditingSkill(skill)
    setDialogOpen(true)
  }

  const handleSaveSkill = async (skillData: Omit<Skill, '_id'> & { _id?: string }) => {
    try {
      const method = skillData._id ? 'PUT' : 'POST'
      const url = skillData._id 
        ? `/api/admin/skills/${skillData._id}`
        : '/api/admin/skills'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(skillData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to save skill')
      }

      setDialogOpen(false)
      setEditingSkill(null)
      
      // Force refresh the skills list
      await fetchSkills()
    } catch (error) {
      console.error('Failed to save skill:', error)
      alert(`Failed to save skill: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const deleteSkill = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return
    
    try {
      const response = await fetch(`/api/admin/skills/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error('Failed to delete')
      }
      fetchSkills()
    } catch (error) {
      console.error('Failed to delete skill:', error)
      alert('Failed to delete skill. Please try again.')
    }
  }

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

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
              <h1 className="text-3xl font-bold">Manage Skills</h1>
              <p className="text-muted-foreground">Update your skills and technologies</p>
            </div>
          </div>
          <Button onClick={handleAddSkill}>
            <Plus className="mr-2 h-4 w-4" />
            Add Skill
          </Button>
        </div>

        {skills.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No skills yet. Click "Add Skill" to add your first skill.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <Card key={category}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">
                      {category === 'Frontend' && '💻'}
                      {category === 'Backend' && '⚙️'}
                      {category === 'Database' && '🗄️'}
                      {category === 'Tools' && '🛠️'}
                      {category === 'Other' && '📚'}
                    </span>
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categorySkills.map((skill) => (
                      <div
                        key={skill._id}
                        className="flex items-center justify-between p-4 bg-slate-800 dark:bg-slate-800 rounded-lg hover:bg-slate-700 dark:hover:bg-slate-700 transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          {skill.icon && (
                            <span className="text-2xl">{skill.icon}</span>
                          )}
                          <div className="flex-1">
                            <p className="font-semibold text-white dark:text-white">{skill.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="h-2 w-24 bg-gray-700 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all"
                                  style={{ width: `${skill.level}%` }}
                                />
                              </div>
                              <span className="text-xs text-gray-300 dark:text-gray-300 font-medium">
                                {skill.level}%
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleEditSkill(skill)}
                            className="hover:bg-blue-600 text-white"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteSkill(skill._id)}
                            className="hover:bg-red-600 text-white"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Stats Summary */}
        {skills.length > 0 && (
          <div className="mt-8 grid md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-500">{skills.length}</p>
                  <p className="text-sm text-muted-foreground">Total Skills</p>
                </div>
              </CardContent>
            </Card>
            {Object.entries(groupedSkills).slice(0, 3).map(([category, categorySkills]) => (
              <Card key={category}>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-500">{categorySkills.length}</p>
                    <p className="text-sm text-muted-foreground">{category}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <SkillDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false)
          setEditingSkill(null)
        }}
        onSave={handleSaveSkill}
        skill={editingSkill}
      />
    </div>
  )
}
