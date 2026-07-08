import { NextRequest, NextResponse } from 'next/server'
import { saveContact } from '@/lib/file-storage'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validate inputs
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    console.log('📧 New contact form submission:')
    console.log('Name:', name)
    console.log('Email:', email)
    console.log('Message:', message)

    let savedToFile = false
    let savedToDatabase = false
    let emailSent = false

    // ALWAYS save to local file storage first (this is guaranteed to work)
    try {
      const savedContact = saveContact(name, email, message, 'Portfolio Contact')
      savedToFile = true
      console.log('✅ Contact saved to file storage:', savedContact.id)
      console.log('   Location: data/contacts.json')
    } catch (fileError) {
      console.error('❌ Failed to save to file storage:', fileError instanceof Error ? fileError.message : 'Unknown error')
      // This is critical - if we can't save to file, return error
      return NextResponse.json(
        { error: 'Failed to save your message. Please try again.' },
        { status: 500 }
      )
    }

    // Try to save to database if MongoDB is configured (optional)
    if (process.env.MONGODB_URI && process.env.MONGODB_URI.startsWith('mongodb')) {
      try {
        const dbConnect = (await import('@/lib/mongodb')).default
        await dbConnect()
        
        const Contact = (await import('@/models/Contact')).default
        const contact = await Contact.create({
          name,
          email,
          subject: 'Portfolio Contact',
          message
        })
        savedToDatabase = true
        console.log('✅ Also saved to MongoDB database:', contact._id)
      } catch (dbError) {
        console.log('⚠️ MongoDB save failed (file storage succeeded):', dbError instanceof Error ? dbError.message : 'Unknown error')
      }
    }

    // Try to send email notification (optional)
    if (process.env.RESEND_API_KEY || (process.env.SMTP_HOST && process.env.SMTP_USER)) {
      try {
        const { sendEmail } = await import('@/lib/email')
        await sendEmail({
          to: process.env.ADMIN_EMAIL || 'derejeayele292@gmail.com',
          subject: `New Portfolio Contact from ${name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
            <hr>
            <p><small>Submitted: ${new Date().toLocaleString()}</small></p>
          `
        })
        emailSent = true
        console.log('✅ Email notification sent')
      } catch (emailError) {
        console.log('⚠️ Email send failed (contact saved to file):', emailError instanceof Error ? emailError.message : 'Unknown error')
      }
    }

    console.log('---')
    console.log('Summary:')
    console.log('  File Storage:', savedToFile ? '✅ Saved' : '❌ Failed')
    console.log('  Database:', savedToDatabase ? '✅ Saved' : '⊝ Not configured')
    console.log('  Email:', emailSent ? '✅ Sent' : '⊝ Not configured')
    console.log('---')

    return NextResponse.json(
      { 
        success: true,
        message: 'Message sent successfully! I will get back to you soon.',
        saved: savedToFile
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('❌ Contact form error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
