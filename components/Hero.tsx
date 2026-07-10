'use client'

import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Github, Linkedin, Mail, Download } from 'lucide-react'

const stats = [
  { icon: '📁', value: '10+', label: 'Projects Completed' },
  { icon: '⚡', value: '20+', label: 'Technologies' },
  { icon: '🎯', value: '1', label: 'Programming Internship' },
  { icon: '💻', value: '15K+', label: 'Lines of Code' },
  { icon: '🔥', value: '100+', label: 'Git Commits' },
  { icon: '🎓', value: '3.54/4.00', label: 'GPA' },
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
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                View My Work
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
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

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 pt-6 justify-center md:justify-start">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 border border-gray-300 dark:border-gray-600">
                <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z"/>
                </svg>
                <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Connect With Me</span>
              </div>
              <div className="flex gap-3">
                <a 
                  href="https://github.com/tolaa-123" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group relative p-3 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-700 dark:hover:to-gray-800 transition-all duration-300 shadow-lg hover:shadow-gray-500/50 hover:scale-110 border border-gray-700 dark:border-gray-600" 
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5 text-white group-hover:text-gray-100 transition-colors" />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/10 group-hover:to-transparent transition-all duration-300"></div>
                </a>
                <a 
                  href="https://linkedin.com/in/derejeayele" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group relative p-3 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-blue-500/50 hover:scale-110" 
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5 text-white group-hover:text-blue-50 transition-colors" />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/20 group-hover:to-transparent transition-all duration-300"></div>
                </a>
                <a 
                  href="mailto:derejeayele292@gmail.com" 
                  className="group relative p-3 rounded-xl bg-gradient-to-br from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-red-500/50 hover:scale-110" 
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5 text-white group-hover:text-red-50 transition-colors" />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/20 group-hover:to-transparent transition-all duration-300"></div>
                </a>
                <a 
                  href="https://t.me/der_292" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group relative p-3 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 transition-all duration-300 shadow-lg hover:shadow-sky-500/50 hover:scale-110" 
                  aria-label="Telegram"
                >
                  <svg className="h-5 w-5 text-white group-hover:text-sky-50 transition-colors" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.89 1.2-5.33 3.53-.51.35-.97.52-1.38.51-.45-.01-1.32-.25-1.96-.46-.79-.26-1.42-.4-1.37-.84.03-.23.34-.46.94-.7 3.68-1.6 6.15-2.66 7.39-3.17 3.51-1.46 4.24-1.71 4.71-1.72.1 0 .33.02.48.15.13.1.17.25.18.35.01.1.03.33.02.51z"/>
                  </svg>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/20 group-hover:to-transparent transition-all duration-300"></div>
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
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="group relative overflow-hidden bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/30 dark:from-gray-900 dark:via-indigo-950/30 dark:to-purple-950/30 p-2.5 sm:p-4 md:p-6 rounded-lg md:rounded-xl lg:rounded-2xl border border-indigo-100 dark:border-indigo-900/50 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-2xl hover:shadow-indigo-500/30 transition-all duration-300 cursor-pointer"
            >
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500"></div>
              
              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="text-lg sm:text-2xl md:text-3xl mb-0.5 sm:mb-1 md:mb-2 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">{stat.icon}</div>
                <div className="text-base sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight group-hover:from-indigo-500 group-hover:via-purple-500 group-hover:to-pink-500 transition-all duration-300">{stat.value}</div>
                <div className="text-[8px] sm:text-[10px] md:text-xs text-muted-foreground group-hover:text-foreground mt-0.5 sm:mt-1 leading-tight transition-colors duration-300">{stat.label}</div>
              </div>

              {/* Glow effect on corners */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-indigo-500/20 rounded-full blur-xl group-hover:bg-indigo-500/40 transition-all duration-300"></div>
              <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-purple-500/20 rounded-full blur-xl group-hover:bg-purple-500/40 transition-all duration-300"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
