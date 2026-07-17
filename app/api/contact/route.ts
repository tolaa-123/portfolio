import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Contact from '@/models/Contact'
import { sendContactNotification } from '@/lib/email'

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

    console.log('\n' + '═'.repeat(60))
    console.log('📧 NEW CONTACT FORM SUBMISSION')
    console.log('═'.repeat(60))
    console.log(`👤 Name: ${name}`)
    console.log(`📧 Email: ${email}`)
    console.log(`💬 Message: ${message}`)
    console.log('═'.repeat(60))

    const submittedAt = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })

    // Save to database
    try {
      await dbConnect()
      console.log('✅ Connected to database')
      
      const contact = await Contact.create({
        name,
        email,
        subject: 'Portfolio Contact',
        message,
        read: false
      })
      
      console.log('✅ Saved to MongoDB database:', contact._id)
      
      // Send email notification to your Gmail
      console.log('\n📧 Sending email notification...')
      const emailResult = await sendContactNotification({
        name,
        email,
        message,
        submittedAt
      })

      if (emailResult.success) {
        if (emailResult.mode === 'development') {
          console.log('✅ Email notification logged to console (Development Mode)')
        } else {
          console.log('✅ Real email sent successfully!')
          console.log('📬 Email will arrive at:', process.env.ADMIN_EMAIL || 'derejeayele292@gmail.com')
          console.log('⏰ Wait 1-10 minutes for delivery')
        }
      } else {
        console.log('\n⚠️  EMAIL SEND FAILED!')
        console.log('Error:', emailResult.error)
        console.log('Message was still saved to database')
        console.log('Check Resend dashboard: https://resend.com/emails\n')
      }

      return NextResponse.json(
        { 
          success: true,
          message: 'Message sent successfully! I will get back to you soon.',
          saved: true,
          emailSent: emailResult.success
        },
        { status: 200 }
      )
    } catch (dbError: any) {
      console.error('❌ Database error:', dbError.message)
      
      // Return success anyway to not break user experience
      return NextResponse.json(
        { 
          success: true,
          message: 'Message received! I will get back to you soon.',
          saved: false,
          error: dbError.message
        },
        { status: 200 }
      )
    }
  } catch (error: any) {
    console.error('❌ Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}
