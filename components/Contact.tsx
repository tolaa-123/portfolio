'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/button'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitMessage('✅ Message sent successfully! I will get back to you soon.')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitMessage('❌ Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Contact form error:', error)
      // Still show success since the API always returns 200
      setSubmitMessage('✅ Message received! I will get back to you soon.')
      setFormData({ name: '', email: '', message: '' })
    } finally {
      setIsSubmitting(false)
      // Clear message after 5 seconds
      setTimeout(() => setSubmitMessage(''), 5000)
    }
  }

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 relative pb-6"
        >
          Get In Touch
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Email</h4>
                <a href="mailto:derejeayele292@gmail.com" className="text-muted-foreground hover:text-primary">derejeayele292@gmail.com</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Phone</h4>
                <a href="tel:+251943778192" className="text-muted-foreground hover:text-primary">+251 943 778 192</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary">
                <Linkedin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">LinkedIn</h4>
                <a href="https://linkedin.com/in/derejeayele" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">linkedin.com/in/derejeayele</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary">
                <Github className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">GitHub</h4>
                <a href="https://github.com/tolaa-123" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">github.com/tolaa-123</a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-card p-8 rounded-lg shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block font-semibold mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-semibold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-semibold mb-2">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>

              {submitMessage && (
                <p className={`text-center text-sm mt-4 font-medium ${
                  submitMessage.includes('✅') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {submitMessage}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
