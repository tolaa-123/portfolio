'use client'

import { motion } from 'framer-motion'
import { Github, Star, GitFork, Code } from 'lucide-react'
import { useEffect, useState } from 'react'

interface GitHubStats {
  totalStars: number
  totalRepos: number
  topLanguages: { name: string; percentage: number }[]
}

export default function GitHubSection() {
  const [stats, setStats] = useState<GitHubStats>({
    totalStars: 0,
    totalRepos: 0,
    topLanguages: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchGitHubStats()
  }, [])

  const fetchGitHubStats = async () => {
    try {
      const response = await fetch('/api/github/stats')
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Failed to fetch GitHub stats:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="github" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 relative pb-6"
        >
          GitHub Activity
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></span>
        </motion.h2>

        <div className="mt-16 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Total Stars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-card p-6 rounded-lg shadow-lg text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-2">{loading ? '...' : stats.totalStars}</h3>
              <p className="text-muted-foreground">Total Stars</p>
            </motion.div>

            {/* Total Repositories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-6 rounded-lg shadow-lg text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600">
                <GitFork className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-2">{loading ? '...' : stats.totalRepos}</h3>
              <p className="text-muted-foreground">Total Repositories</p>
            </motion.div>

            {/* GitHub Profile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-card p-6 rounded-lg shadow-lg text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600">
                <Github className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-2">tolaa-123</h3>
              <p className="text-muted-foreground">GitHub Username</p>
            </motion.div>
          </div>

          {/* Top Languages */}
          {!loading && stats.topLanguages.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center gap-3 mb-6">
                <Code className="h-6 w-6 text-blue-600" />
                <h3 className="text-2xl font-bold">Top Languages</h3>
              </div>
              <div className="space-y-4">
                {stats.topLanguages.map((lang, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">{lang.name}</span>
                      <span className="text-muted-foreground">{lang.percentage.toFixed(1)}%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-blue-600 to-purple-600"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Contribution Graph Link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <a
              href="https://github.com/tolaa-123"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              <Github className="h-5 w-5" />
              View Full GitHub Profile
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
