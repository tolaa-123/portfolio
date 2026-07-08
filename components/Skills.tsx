'use client'

import { motion } from 'framer-motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Badge } from './ui/badge'

const skills = [
  { name: 'React.js', level: 95, icon: '⚛️', years: '2+ years' },
  { name: 'Next.js', level: 90, icon: '▲', years: '1+ years' },
  { name: 'Vue.js', level: 85, icon: '💚', years: '2+ years' },
  { name: 'TypeScript', level: 92, icon: '📘', years: '2+ years' },
  { name: 'Tailwind CSS', level: 95, icon: '🎨', years: '2+ years' },
  { name: 'HTML5', level: 98, icon: '🌐', years: '3+ years' },
  { name: 'CSS3', level: 95, icon: '🎨', years: '3+ years' },
  { name: 'Node.js', level: 88, icon: '🟢', years: '2+ years' },
  { name: 'Laravel', level: 85, icon: '🔴', years: '2+ years' },
  { name: 'PostgreSQL', level: 82, icon: '🐘', years: '1+ years' },
  { name: 'MongoDB', level: 88, icon: '🍃', years: '2+ years' },
  { name: 'Git', level: 90, icon: '📦', years: '3+ years' },
]

const SkillCard = ({ skill }: { skill: typeof skills[0] }) => (
  <div className="bg-white dark:bg-card p-4 sm:p-5 rounded-xl border border-border hover:border-blue-500/40 hover:shadow-lg transition-all group">
    <div className="flex items-center justify-between mb-2 sm:mb-3">
      <div className="flex items-center gap-2 sm:gap-3">
        <span className="text-2xl sm:text-3xl">{skill.icon}</span>
        <div>
          <h4 className="font-semibold text-sm sm:text-base">{skill.name}</h4>
          <p className="text-xs text-muted-foreground">{skill.years}</p>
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
          <Badge className="mb-3 sm:mb-4 bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20">MY SKILLS</Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Tech Stack & Expertise</h2>
        </motion.div>

        <Tabs defaultValue="frontend" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mb-6 sm:mb-8 bg-white dark:bg-card p-1 sm:p-2 gap-1">
            <TabsTrigger value="frontend" className="text-xs sm:text-sm">Frontend</TabsTrigger>
            <TabsTrigger value="backend" className="text-xs sm:text-sm">Backend</TabsTrigger>
            <TabsTrigger value="database" className="text-xs sm:text-sm">Databases</TabsTrigger>
            <TabsTrigger value="languages" className="text-xs sm:text-sm">Languages</TabsTrigger>
            <TabsTrigger value="tools" className="text-xs sm:text-sm col-span-2 sm:col-span-1">Tools</TabsTrigger>
          </TabsList>

          <TabsContent value="frontend">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {skills.slice(0, 7).map((skill, i) => (
                <SkillCard key={i} skill={skill} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="backend">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {skills.slice(7, 9).map((skill, i) => (
                <SkillCard key={i} skill={skill} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="database">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {skills.slice(9, 11).map((skill, i) => (
                <SkillCard key={i} skill={skill} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="languages">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <SkillCard skill={{ name: 'JavaScript', level: 95, icon: '💛', years: '3+ years' }} />
              <SkillCard skill={{ name: 'TypeScript', level: 92, icon: '📘', years: '2+ years' }} />
              <SkillCard skill={{ name: 'PHP', level: 85, icon: '🐘', years: '2+ years' }} />
              <SkillCard skill={{ name: 'Python', level: 80, icon: '🐍', years: '1+ years' }} />
              <SkillCard skill={{ name: 'Java', level: 75, icon: '☕', years: '2+ years' }} />
              <SkillCard skill={{ name: 'C++', level: 70, icon: '⚙️', years: '1+ years' }} />
            </div>
          </TabsContent>

          <TabsContent value="tools">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <SkillCard skill={{ name: 'Git & GitHub', level: 90, icon: '🐙', years: '3+ years' }} />
              <SkillCard skill={{ name: 'VS Code', level: 95, icon: '💻', years: '3+ years' }} />
              <SkillCard skill={{ name: 'Postman', level: 88, icon: '📬', years: '2+ years' }} />
              <SkillCard skill={{ name: 'Figma', level: 75, icon: '🎨', years: '1+ years' }} />
              <SkillCard skill={{ name: 'Docker', level: 70, icon: '🐳', years: '1+ years' }} />
            </div>
          </TabsContent>
        </Tabs>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-6 sm:mt-8"
        >
          <a href="#skills" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 inline-flex items-center gap-2 text-sm sm:text-base">
            View All Skills →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
