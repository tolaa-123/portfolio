'use client'

import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Github, ExternalLink, Star } from 'lucide-react'

const projects = [
  {
    title: 'ATM Simulation App',
    category: 'Web Application',
    description: 'Fully functional ATM simulation with multi-language support (English, Amharic, Afan Oromo). Features withdraw, deposit, balance check, and transfer operations with realistic banking interface.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    github: 'https://github.com/tolaa-123/atm-simulation',
    live: '',
    image: '/image.png',
    featured: true,
  },
  {
    title: 'Med-Connect',
    category: 'Healthcare SaaS',
    description: 'Platform connecting patients, doctors, pharmacies. Digital prescriptions, appointments, payments.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'PostGIS'],
    github: 'https://github.com/tolaa-123/Med-Connect-system',
    live: '',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    featured: true,
  },
  {
    title: 'Portfolio Website',
    category: 'Personal Portfolio',
    description: 'Modern portfolio website with dark/light mode, responsive design, contact form, GitHub integration.',
    tech: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/tolaa-123/portfolio',
    live: 'https://tolaa-123.vercel.app',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    featured: true,
  },
  {
    title: 'FurnitureERP',
    category: 'Enterprise System',
    description: 'Complete ERP solution. 15K+ lines, 20+ tables, 50+ features. Payroll, inventory, production.',
    tech: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/tolaa-123/furniture-management-sys-',
    live: '',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
  },
  {
    title: 'Telegram Bot',
    category: 'Automation',
    description: 'Media download bot. Video/audio conversion, compression, statistics tracking.',
    tech: ['Python', 'Telegram API', 'FFmpeg', 'SQLite'],
    github: 'https://github.com/tolaa-123/telegram-download-bots',
    live: '',
    image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-12 bg-blue-500"></div>
              <span className="text-blue-400 text-sm uppercase tracking-wider">FEATURED PROJECTS</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold">
              My <span className="gradient-text">Work</span>
            </h2>
          </div>
          <button className="text-blue-400 hover:text-blue-300 transition-colors hidden md:block">
            View All Projects →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group glass rounded-xl overflow-hidden hover:bg-slate-800/50 transition-all"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                
                {project.featured && (
                  <Badge className="absolute top-4 right-4 bg-green-600">
                    Production Ready
                  </Badge>
                )}
              </div>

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
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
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
