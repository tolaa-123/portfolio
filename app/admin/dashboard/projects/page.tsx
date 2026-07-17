'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Plus, Edit, Trash2, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import ProjectDialog from '@/components/admin/ProjectDialog'

interface Project {
  _id: string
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

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/admin/projects')
      if (!response.ok) {
        throw new Error('Failed to fetch')
      }
      const data = await response.json()
      setProjects(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch projects:', error)
      setProjects([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddProject = () => {
    setEditingProject(null)
    setDialogOpen(true)
  }

  const handleEditProject = (project: Project) => {
    setEditingProject(project)
    setDialogOpen(true)
  }

  const handleSaveProject = async (projectData: Omit<Project, '_id'> & { _id?: string }) => {
    setSaving(true)
    try {
      const method = projectData._id ? 'PUT' : 'POST'
      const url = projectData._id 
        ? `/api/admin/projects/${projectData._id}`
        : '/api/admin/projects'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData)
      })

      if (!response.ok) {
        throw new Error('Failed to save project')
      }

      setDialogOpen(false)
      setEditingProject(null)
      fetchProjects()
    } catch (error) {
      console.error('Failed to save project:', error)
      alert('Failed to save project. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const deleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    
    try {
      const response = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error('Failed to delete')
      }
      fetchProjects()
    } catch (error) {
      console.error('Failed to delete project:', error)
      alert('Failed to delete project. Please try again.')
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
              <h1 className="text-3xl font-bold">Manage Projects</h1>
              <p className="text-muted-foreground">View and manage your portfolio projects</p>
            </div>
          </div>
          <Button onClick={handleAddProject}>
            <Plus className="mr-2 h-4 w-4" />
            Add Project
          </Button>
        </div>

        {projects.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No projects yet. Click "Add Project" to create your first project.
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project._id}>
                <CardHeader className="p-0">
                  <div className="relative h-48 bg-gray-200 dark:bg-gray-800 rounded-t-lg overflow-hidden">
                    {project.image && (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-contain"
                      />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    {project.featured && (
                      <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{project.category}</p>
                  <p className="text-sm line-clamp-2 mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-slate-800 text-gray-300 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-xs text-muted-foreground">
                        +{project.tech.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleEditProject(project)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteProject(project._id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    {project.github && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(project.github, '_blank')}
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

      <ProjectDialog
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false)
          setEditingProject(null)
        }}
        onSave={handleSaveProject}
        project={editingProject}
      />
    </div>
  )
}
