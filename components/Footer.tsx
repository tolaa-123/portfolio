'use client'

import { Facebook, Twitter, Linkedin, Github } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">Dereje Ayele</h3>
            <p className="text-muted-foreground">
              Full Stack Developer & Software Engineer
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</a></li>
              <li><a href="#skills" className="text-muted-foreground hover:text-primary transition-colors">Skills</a></li>
              <li><a href="#projects" className="text-muted-foreground hover:text-primary transition-colors">Projects</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <p className="text-muted-foreground mb-2">derejeayele292@gmail.com</p>
            <p className="text-muted-foreground mb-4">+251 943 778 192</p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://github.com/tolaa-123"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white hover:-translate-y-1 transition-transform"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/derejeayele"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white hover:-translate-y-1 transition-transform"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com/derejeayele"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white hover:-translate-y-1 transition-transform"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="mailto:derejeayele292@gmail.com"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white hover:-translate-y-1 transition-transform"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground">
            &copy; {currentYear} Dereje Ayele. All Rights Reserved. Built with Next.js & TypeScript
          </p>
        </div>
      </div>
    </footer>
  )
}
