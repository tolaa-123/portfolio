'use client'

import { motion } from 'framer-motion'
import { Briefcase, Users, Code, Database, GitBranch } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 relative pb-6"
        >
          Experience
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="bg-card rounded-lg shadow-lg p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex-shrink-0">
                <Briefcase className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">Software Development Intern</h3>
                <p className="text-xl text-blue-600 font-semibold mb-2">Ewunet Communication PLC</p>
                <p className="text-muted-foreground">June 2025 – September 2025</p>
              </div>
            </div>

            <div className="space-y-6 mt-8">
              <div className="flex items-start gap-4">
                <Users className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Team Collaboration</h4>
                  <p className="text-muted-foreground">Worked in a team of 5 developers, collaborating on various software development projects using agile methodologies.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Code className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Vue.js Development</h4>
                  <p className="text-muted-foreground">Developed dynamic and responsive user interfaces using Vue.js framework, implementing modern frontend best practices.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Code className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Laravel Integration</h4>
                  <p className="text-muted-foreground">Built robust backend APIs and integrated them with frontend applications using Laravel PHP framework.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Database className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">MySQL Database Work</h4>
                  <p className="text-muted-foreground">Designed and optimized database schemas, wrote complex queries, and ensured data integrity across applications.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <GitBranch className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Git Collaboration</h4>
                  <p className="text-muted-foreground">Managed version control using Git and GitHub, implementing branching strategies and code review processes.</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-6 rounded-lg mt-6">
                <h4 className="font-bold mb-3">Key Project:</h4>
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Project Management System</span> - Developed a comprehensive project management system that streamlined workflow, improved team collaboration, and enhanced project tracking capabilities.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
