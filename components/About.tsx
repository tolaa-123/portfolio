'use client'

import { motion } from 'framer-motion'
import { Badge } from './ui/badge'
import { GraduationCap, Briefcase, Award } from 'lucide-react'

const timeline = [
  { year: '2022 - 2026', title: 'Education', subtitle: 'Jimma University', icon: '🎓' },
  { year: 'Jul - Aug 2025', title: 'Internship', subtitle: 'Ewunet PLC', icon: '💼' },
  { year: '2026', title: 'FurnitureERP', subtitle: 'Project Manager', icon: '🏢' },
  { year: '2026', title: 'Med-Connect', subtitle: 'Healthcare Platform', icon: '🏥' },
  { year: '2025', title: 'Portfolio & ATM', subtitle: 'Full Stack Projects', icon: '💻' },
  { year: '2024', title: 'Telegram Bot', subtitle: 'Download & Conversion', icon: '🤖' },
  { year: '2025 - Present', title: 'Coursera E-Learning', subtitle: 'Online Courses', icon: '📚' },
]

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center md:text-left mb-8 sm:mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-blue-500/30 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
            <span className="text-sm sm:text-base font-bold uppercase tracking-wider bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Building solutions that<br className="hidden sm:block" /> make a difference
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Left - Image and Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-white dark:bg-card rounded-2xl p-4 sm:p-6 border border-border shadow-lg">
              <img
                src="https://i.postimg.cc/VNRggyTL/dere-img.jpg"
                alt="Dereje Ayele"
                className="w-full rounded-xl mb-4 sm:mb-6"
              />
              
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3 bg-muted p-3 sm:p-4 rounded-lg">
                  <div className="bg-blue-500/10 p-2 rounded-lg flex-shrink-0">
                    <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold mb-1 text-sm sm:text-base">Education</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">BSc in Computer Science</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Jimma University</p>
                    <Badge className="mt-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20 text-xs">
                      2022 - 2026
                    </Badge>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-muted p-3 sm:p-4 rounded-lg">
                  <div className="bg-purple-500/10 p-2 rounded-lg flex-shrink-0">
                    <Award className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold mb-1 text-sm sm:text-base">Certification</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">Udacity Programming Fundamentals</p>
                    <p className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 mt-1">Nanodegree Program</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-muted p-3 sm:p-4 rounded-lg">
                  <div className="bg-green-500/10 p-2 rounded-lg flex-shrink-0">
                    <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold mb-1 text-sm sm:text-base">Focus</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">Full Stack Development</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">System Design</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">AI & Automation</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Description and Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              I'm a Computer Science graduate from Jimma University with a passion for building scalable and efficient web applications. 
              My journey began with a fascination for solving real-world problems through code, and I've since honed my skills across 
              the entire development stack.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              With hands-on experience in modern frameworks like React, Next.js, Vue.js, and Laravel, I create intuitive solutions
              that merge functionality with aesthetics. Whether it's architecting database schemas or designing responsive user 
              interfaces, I thrive on turning complex challenges into elegant solutions.
            </p>

            <div className="bg-white dark:bg-card rounded-2xl p-4 sm:p-6 border border-border shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
                <span>📅</span> Experience & Journey
              </h3>
              <div className="space-y-3 sm:space-y-4">
                {timeline.map((item, index) => (
                  <div key={index} className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start">
                    <div className="bg-blue-500/10 px-3 py-1 rounded-lg text-xs sm:text-sm text-blue-600 dark:text-blue-400 whitespace-nowrap flex-shrink-0">
                      {item.year}
                    </div>
                    <div className="flex-1 bg-muted p-3 rounded-lg w-full">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg sm:text-xl">{item.icon}</span>
                        <h4 className="font-semibold text-sm sm:text-base">{item.title}</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
