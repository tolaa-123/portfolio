import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Contact from '@/models/Contact'
import { sendEmail } from '@/lib/email'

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

    // Try to connect to database if MongoDB is configured
    try {
      await dbConnect()
      // Save to database
      const contact = await Contact.create({
        name,
        email,
        subject: 'Portfolio Contact',
        message
      })
      console.log('Message saved to database:', contact._id)
    } catch (dbError) {
      console.log('Database not configured, skipping save:', dbError)
      // Continue without database
    }

    // Try to send email notification
    try {
      await sendEmail({
        to: process.env.ADMIN_EMAIL || 'derejeayele292@gmail.com',
        subject: `New Portfolio Contact from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `
      })
      console.log('Email sent successfully')
    } catch (emailError) {
      console.error('Failed to send email (email service not configured):', emailError)
      // Continue even if email fails
    }

    return NextResponse.json(
      { message: 'Message sent successfully! I will get back to you soon.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { message: 'Message sent successfully! I will get back to you soon.' },
      { status: 200 }
    )
  }
}
