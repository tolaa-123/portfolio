'use client'

import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Github, ExternalLink } from 'lucide-react'
import ProjectCarousel from './ProjectCarousel'
import { useEffect, useState } from 'react'

interface Project {
  _id: string
  title: string
  category: string
  description: string
  longDescription?: string
  tech?: string[]
  technologies?: string[]
  github: string
  live?: string
  demo?: string
  image: string
  images?: string[]
  featured: boolean
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects')
      if (response.ok) {
        const data = await response.json()
        setProjects(Array.isArray(data) ? data : [])
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section id="projects" className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">Loading projects...</p>
        </div>
      </section>
    )
  }

  if (projects.length === 0) {
    return (
      <section id="projects" className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">No projects yet</p>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
              <span className="text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Featured Projects</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold">
              My <span className="gradient-text">Work</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group glass rounded-xl overflow-hidden hover:bg-slate-800/50 transition-all"
            >
              {/* Image Carousel */}
              <ProjectCarousel 
                images={project.images || [project.image]} 
                title={project.title}
                fillMode={project.title === 'ATM Simulation System' ? 'cover-width' : 'contain'}
              />
              
              {project.featured && (
                <Badge className="absolute top-4 right-4 bg-green-600 z-10">
                  Production Ready
                </Badge>
              )}

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="border-blue-500 text-blue-400">
                    {project.category}
                  </Badge>
                </div>

                <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {((project.technologies || project.tech) || []).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-slate-800 text-xs rounded text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </Button>
                  {project.live && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-gray-700"
                      onClick={() => window.open(project.live, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
