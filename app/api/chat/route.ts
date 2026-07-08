import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

const portfolioContext = `
You are an AI assistant for Dereje Ayele's portfolio website. Here's information about Dereje:

EDUCATION:
- Bachelor of Science in Computer Science from Jimma University
- GPA: 3.50/4.00
- Graduated: 2025

SKILLS:
Frontend: React.js, Next.js, Vue.js, Nuxt.js, HTML5, CSS3, Tailwind CSS, Bootstrap
Backend: Node.js, Express.js, Laravel, PHP
Databases: MongoDB, MySQL, PostgreSQL, PostGIS
Programming: JavaScript, TypeScript, PHP, Python, Java, C++
Tools: Git, GitHub, Postman, VS Code, Figma

EXPERIENCE:
- Software Development Intern at Ewunet Communication PLC (June 2025 - September 2025)
- Worked in a team of 5 developers
- Developed applications using Vue.js, Laravel, and MySQL
- Built a Project Management System

FEATURED PROJECTS:
1. Med-Connect - Healthcare SaaS Platform
   - Tech: Next.js 14, TypeScript, Node.js, Express.js, PostgreSQL, PostGIS
   - Features: Digital prescriptions, QR verification, pharmacy management, appointments, Chapa payments
   - Production-ready with multi-role architecture
   
2. FurnitureERP - Enterprise Resource Planning
   - Tech: PHP, MySQL, Bootstrap, JavaScript
   - Role: Project Manager (Team of 5)
   - 15,000+ lines of code, 20+ database tables, 50+ features
   - 6 months development
   
3. Telegram Download Bot
   - Tech: Python, Telegram API, FFmpeg, SQLite
   - Features: Video download, audio/PDF conversion, compression

CERTIFICATIONS:
- Udacity Software Development Certificate

SERVICES:
- Full Stack Development
- Frontend Development
- Backend Development
- Database Design
- REST API Development
- Software Architecture

Answer questions about Dereje professionally and helpfully. If asked about something not mentioned above, politely say you don't have that information.
`

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    if (!process.env.OPENAI_API_KEY) {
      // Fallback response if OpenAI is not configured
      return NextResponse.json({
        message: getFallbackResponse(message)
      })
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: portfolioContext },
        { role: 'user', content: message }
      ],
      max_tokens: 300,
      temperature: 0.7
    })

    const response = completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.'

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { message: getFallbackResponse('') },
      { status: 200 }
    )
  }
}

function getFallbackResponse(message: string): string {
  const lowerMessage = message.toLowerCase()

  if (lowerMessage.includes('skill') || lowerMessage.includes('technolog')) {
    return 'Dereje is proficient in React.js, Next.js, Vue.js, Node.js, Laravel, MongoDB, PostgreSQL, TypeScript, and many other modern technologies. Check out the Skills section for a complete list!'
  }

  if (lowerMessage.includes('project')) {
    return 'Dereje has built several impressive projects including Med-Connect (a healthcare platform), FurnitureERP (an enterprise resource planning system), and a Telegram Download Bot. Visit the Projects section to learn more!'
  }

  if (lowerMessage.includes('experience') || lowerMessage.includes('work')) {
    return 'Dereje completed a Software Development Internship at Ewunet Communication PLC from June to September 2025, working with Vue.js, Laravel, and MySQL in a team of 5 developers.'
  }

  if (lowerMessage.includes('education') || lowerMessage.includes('university')) {
    return 'Dereje graduated from Jimma University with a Bachelor of Science in Computer Science and a GPA of 3.50/4.00.'
  }

  if (lowerMessage.includes('contact') || lowerMessage.includes('email')) {
    return 'You can reach Dereje through the contact form on this website, via email, or connect on GitHub and LinkedIn. Check the Contact section below!'
  }

  return 'I can help you learn about Dereje\'s education, skills, experience, projects, and certifications. What would you like to know?'
}
