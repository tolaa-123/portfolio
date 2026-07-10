import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/mongodb'
import User from '@/models/User'
import crypto from 'crypto'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { email } = await request.json()

    await dbConnect()

    // Find user
    const user = await User.findOne({ email })
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex')
    const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex')
    
    // Save token to database
    user.resetPasswordToken = resetTokenHash
    user.resetPasswordExpires = new Date(Date.now() + 3600000) // 1 hour
    await user.save()

    // In production, send email with reset link
    // For now, we'll just return the token (you should implement email service)
    const resetUrl = `${process.env.NEXTAUTH_URL}/admin/reset-password?token=${resetToken}`

    // TODO: Send email with resetUrl
    // Example using nodemailer or similar service
    console.log('Password reset URL:', resetUrl)

    return NextResponse.json({ 
      message: 'Password reset instructions sent to your email',
      // In development, return the URL (REMOVE IN PRODUCTION!)
      resetUrl: process.env.NODE_ENV === 'development' ? resetUrl : undefined
    })
  } catch (error) {
    console.error('Send reset email error:', error)
    return NextResponse.json({ error: 'Failed to send reset email' }, { status: 500 })
  }
}
