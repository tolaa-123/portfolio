import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import User from '@/models/User'
import crypto from 'crypto'

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    await dbConnect()

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() })
    
    // Don't reveal if user exists or not (security best practice)
    if (!user) {
      return NextResponse.json({ 
        message: 'If an account exists with that email, you will receive password reset instructions.'
      })
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex')
    const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex')
    
    // Save token to database (expires in 1 hour)
    user.resetPasswordToken = resetTokenHash
    user.resetPasswordExpires = new Date(Date.now() + 3600000) // 1 hour
    await user.save()

    // Create reset URL
    const resetUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/admin/reset-password?token=${resetToken}`

    // TODO: In production, send email with resetUrl using your email service
    // Example: await sendEmail(email, 'Password Reset', resetUrl)
    
    console.log('Password reset URL:', resetUrl)
    console.log('Copy this URL and paste in browser to reset password')

    return NextResponse.json({ 
      message: 'If an account exists with that email, you will receive password reset instructions.',
      // REMOVE THIS IN PRODUCTION - only for development
      resetUrl: process.env.NODE_ENV === 'development' ? resetUrl : undefined
    })
  } catch (error) {
    console.error('Forgot password error:', error)
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 })
  }
}
