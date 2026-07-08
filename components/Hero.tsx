'use client'

import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Github, Linkedin, Mail, Twitter, Download } from 'lucide-react'

const stats = [
  { icon: '📁', value: '10+', label: 'Projects Completed' },
  { icon: '⚡', value: '20+', label: 'Technologies' },
  { icon: '🎯', value: '1', label: 'Programming Internship' },
  { icon: '💻', value: '15K+', label: 'Lines of Code' },
  { icon: '🔥', value: '100+', label: 'Git Commits' },
  { icon: '🎓', value: '3.50/4.00', label: 'GPA' },
]

const techIcons = [
  { name: 'React', icon: '⚛️', position: 'top-8 sm:top-12 md:top-16 left-0 sm:-left-4' },
  { name: 'Laravel', icon: '🔴', position: 'top-1/3 left-0 sm:-left-4' },
  { name: 'Database', icon: '🗄️', position: 'bottom-8 sm:bottom-12 md:bottom-16 left-0 sm:-left-4' },
  { name: 'MongoDB', icon: '🍃', position: 'top-8 sm:top-12 md:top-16 right-0 sm:-right-4' },
  { name: 'Node.js', icon: '🟢', position: 'top-1/3 right-0 sm:-right-4' },
  { name: 'TypeScript', icon: '📘', position: 'bottom-8 sm:bottom-12 md:bottom-16 right-0 sm:-right-4' },
]

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16 sm:pt-24 pb-8 sm:pb-16 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-blue-50/30 to-purple-50/50 dark:from-indigo-950/20 dark:via-blue-950/10 dark:to-purple-950/20"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-3 sm:space-y-4 md:space-y-6 text-center md:text-left order-2 md:order-1"
          >
            <div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-2 sm:mb-3 md:mb-4 leading-tight">
                Hi, I'm<br />
                <span className="gradient-text">Dereje Ayele</span>
              </h1>
              <h2 className="text-lg sm:text-2xl lg:text-3xl font-semibold text-foreground/80 mb-2 sm:mb-3 md:mb-4 leading-tight">
                Full Stack <span className="text-indigo-600 dark:text-indigo-400">Developer</span> & Software Engineer
              </h2>
            </div>

            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto md:mx-0">
              Computer Science graduate specializing in full-stack web development,
              scalable systems, modern software architecture,
              and real-world business solutions.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 md:gap-4 justify-center md:justify-start">
              <Button 
                size="lg" 
                className="bg-indigo-600 hover:bg-indigo-700 text-white w-full sm:w-auto text-sm sm:text-base"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work →
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 w-full sm:w-auto text-sm sm:text-base"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                📞 Contact Me
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 pt-4 justify-center md:justify-start">
              <span className="text-sm text-muted-foreground">Follow me on:</span>
              <div className="flex gap-3">
                <a href="https://github.com/tolaa-123" className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Github className="h-5 w-5" />
                </a>
                <a href="#" className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Mail className="h-5 w-5" />
                </a>
                <a href="#" className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right - Profile Image with Tech Icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative flex justify-center order-1 md:order-2"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[400px] lg:max-w-[500px] aspect-square mx-auto">
              {/* Floating Tech Icons */}
              {techIcons.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className={`absolute ${tech.position} z-20`}
                >
                  <div className="bg-white dark:bg-card p-1.5 sm:p-2.5 md:p-3 rounded-lg md:rounded-xl shadow-md sm:shadow-lg border border-border hover:scale-110 transition-transform">
                    <div className="text-lg sm:text-2xl md:text-3xl mb-0 sm:mb-0.5 md:mb-1">{tech.icon}</div>
                    <p className="text-[8px] sm:text-[10px] md:text-xs font-medium whitespace-nowrap leading-tight">{tech.name}</p>
                  </div>
                </motion.div>
              ))}

              {/* Profile Image Container */}
              <div className="absolute inset-4 sm:inset-8 md:inset-12">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full blur-xl sm:blur-2xl md:blur-3xl opacity-30"></div>
                <div className="relative w-full h-full bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-full p-1.5 sm:p-3 md:p-4">
                  <img
                    src="https://i.postimg.cc/VNRggyTL/dere-img.jpg"
                    alt="Dereje Ayele"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4 mt-6 sm:mt-12 md:mt-16"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-card p-2.5 sm:p-4 md:p-6 rounded-lg md:rounded-xl lg:rounded-2xl border border-border hover:shadow-lg transition-all group"
            >
              <div className="text-lg sm:text-2xl md:text-3xl mb-0.5 sm:mb-1 md:mb-2 group-hover:scale-110 transition-transform">{stat.icon}</div>
              <div className="text-base sm:text-xl md:text-2xl font-bold text-indigo-600 leading-tight">{stat.value}</div>
              <div className="text-[8px] sm:text-[10px] md:text-xs text-muted-foreground mt-0.5 sm:mt-1 leading-tight">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
