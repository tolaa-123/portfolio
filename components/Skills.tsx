'use client'

import { motion } from 'framer-motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { useEffect, useState } from 'react'

interface Skill {
  _id: string
  name: string
  category: string
  level: number
  icon?: string
}

const SkillCard = ({ skill }: { skill: Skill }) => (
  <div className="bg-white dark:bg-card p-4 sm:p-5 rounded-xl border border-border hover:border-blue-500/40 hover:shadow-lg transition-all group">
    <div className="flex items-center justify-between mb-2 sm:mb-3">
      <div className="flex items-center gap-2 sm:gap-3">
        <span className="text-2xl sm:text-3xl">{skill.icon || '•'}</span>
        <div>
          <h4 className="font-semibold text-sm sm:text-base">{skill.name}</h4>
        </div>
      </div>
      <span className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">{skill.level}%</span>
    </div>
    <div className="h-2 bg-muted rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
      />
    </div>
  </div>
)

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSkills()
  }, [])

  const fetchSkills = async () => {
    try {
      const response = await fetch('/api/skills')
      if (response.ok) {
        const data = await response.json()
        setSkills(Array.isArray(data) ? data : [])
      }
    } catch (error) {
      console.error('Failed to fetch skills:', error)
    } finally {
      setLoading(false)
    }
  }

  const getSkillsByCategory = (category: string) => {
    return skills.filter(skill => skill.category === category)
  }

  if (loading) {
    return (
      <section id="skills" className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">Loading skills...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-500/10 via-blue-500/10 to-cyan-500/10 border border-indigo-500/30 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
            <span className="text-sm sm:text-base font-bold uppercase tracking-wider bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">My Skills</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Tech Stack & Expertise</h2>
        </motion.div>

        <Tabs defaultValue="Frontend" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mb-6 sm:mb-8 bg-white dark:bg-card p-1 sm:p-2 gap-1">
            <TabsTrigger value="Frontend" className="text-xs sm:text-sm">Frontend</TabsTrigger>
            <TabsTrigger value="Backend" className="text-xs sm:text-sm">Backend</TabsTrigger>
            <TabsTrigger value="Database" className="text-xs sm:text-sm">Database</TabsTrigger>
            <TabsTrigger value="Tools" className="text-xs sm:text-sm">Tools</TabsTrigger>
            <TabsTrigger value="Other" className="text-xs sm:text-sm col-span-2 sm:col-span-1">Other</TabsTrigger>
          </TabsList>

          <TabsContent value="Frontend">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {getSkillsByCategory('Frontend').length > 0 ? (
                getSkillsByCategory('Frontend').map((skill) => (
                  <SkillCard key={skill._id} skill={skill} />
                ))
              ) : (
                <p className="col-span-full text-center text-muted-foreground">No frontend skills yet</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="Backend">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {getSkillsByCategory('Backend').length > 0 ? (
                getSkillsByCategory('Backend').map((skill) => (
                  <SkillCard key={skill._id} skill={skill} />
                ))
              ) : (
                <p className="col-span-full text-center text-muted-foreground">No backend skills yet</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="Database">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {getSkillsByCategory('Database').length > 0 ? (
                getSkillsByCategory('Database').map((skill) => (
                  <SkillCard key={skill._id} skill={skill} />
                ))
              ) : (
                <p className="col-span-full text-center text-muted-foreground">No database skills yet</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="Tools">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {getSkillsByCategory('Tools').length > 0 ? (
                getSkillsByCategory('Tools').map((skill) => (
                  <SkillCard key={skill._id} skill={skill} />
                ))
              ) : (
                <p className="col-span-full text-center text-muted-foreground">No tools yet</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="Other">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {getSkillsByCategory('Other').length > 0 ? (
                getSkillsByCategory('Other').map((skill) => (
                  <SkillCard key={skill._id} skill={skill} />
                ))
              ) : (
                <p className="col-span-full text-center text-muted-foreground">No other skills yet</p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
