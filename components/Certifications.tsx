'use client'

import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import { Button } from './ui/button'
import { useEffect, useState } from 'react'

interface Certificate {
  _id: string
  title: string
  issuer: string
  date: string
  issueDate?: string // Backward compatibility
  credentialId?: string
  credentialUrl?: string
  description?: string
  skills?: string[]
}

export default function Certifications() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCertificates()
  }, [])

  const fetchCertificates = async () => {
    try {
      const response = await fetch('/api/certificates')
      if (response.ok) {
        const data = await response.json()
        console.log('📜 Certificates loaded:', data)
        data.forEach((cert: Certificate) => {
          console.log(`Certificate: ${cert.title}`)
          console.log(`  credentialUrl (PDF): ${cert.credentialUrl}`)
          console.log(`  credentialId: ${cert.credentialId}`)
          console.log(`  Udacity URL: https://www.udacity.com/certificate/${cert.credentialId}`)
        })
        setCertificates(Array.isArray(data) ? data : [])
      }
    } catch (error) {
      console.error('Failed to fetch certificates:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section id="certifications" className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">Loading certifications...</p>
        </div>
      </section>
    )
  }

  if (certificates.length === 0) {
    return null // Hide section if no certificates
  }

  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 relative pb-6"
        >
          Certifications
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></span>
        </motion.h2>

        <div className="mt-16 max-w-4xl mx-auto space-y-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert._id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-card rounded-lg shadow-lg p-8 hover:shadow-2xl transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex-shrink-0">
                    <Award className="h-10 w-10 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{cert.title}</h3>
                    <p className="text-lg text-muted-foreground mb-2">{cert.issuer}</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Issued: {new Date(cert.date || cert.issueDate || '').toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                      {cert.credentialId && ` • ID: ${cert.credentialId}`}
                    </p>
                    {cert.description && (
                      <p className="text-muted-foreground mb-4">{cert.description}</p>
                    )}
                    {cert.skills && cert.skills.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-semibold mb-2">Skills Covered:</p>
                        <div className="flex flex-wrap gap-2">
                          {cert.skills.map((skill, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-blue-600/10 text-blue-400 rounded-full text-xs"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-3">
                      {cert.credentialUrl && (
                        <Button
                          asChild
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                          <a 
                            href={cert.credentialUrl}
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <Award className="mr-2 h-4 w-4" />
                            View Certificate
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
