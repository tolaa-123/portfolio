'use client'

import { motion } from 'framer-motion'
import { Code, Layout, Server, Database, GitBranch, Box } from 'lucide-react'

const services = [
  {
    icon: Code,
    title: 'Full Stack Development',
    description: 'End-to-end web application development using modern technologies like React, Next.js, Node.js, and Laravel.',
  },
  {
    icon: Layout,
    title: 'Frontend Development',
    description: 'Creating responsive and intuitive user interfaces with React, Vue.js, Tailwind CSS, and modern JavaScript frameworks.',
  },
  {
    icon: Server,
    title: 'Backend Development',
    description: 'Building scalable server-side applications and APIs with Node.js, Express.js, Laravel, and PHP.',
  },
  {
    icon: Database,
    title: 'Database Design',
    description: 'Designing efficient database architectures using MongoDB, MySQL, PostgreSQL, and PostGIS.',
  },
  {
    icon: GitBranch,
    title: 'REST API Development',
    description: 'Developing secure and well-documented RESTful APIs for seamless client-server communication.',
  },
  {
    icon: Box,
    title: 'Software Architecture',
    description: 'Planning and implementing robust, maintainable software architectures for complex applications.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 relative pb-6"
        >
          Services
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-lg shadow-lg text-center hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600">
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
