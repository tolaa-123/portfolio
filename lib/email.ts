import { Resend } from 'resend'
import nodemailer from 'nodemailer'

const resend = new Resend(process.env.RESEND_API_KEY)

interface EmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  // Try Resend first
  if (process.env.RESEND_API_KEY) {
    try {
      await resend.emails.send({
        from: 'Portfolio <onboarding@resend.dev>',
        to,
        subject,
        html
      })
      return { success: true, provider: 'resend' }
    } catch (error) {
      console.error('Resend error:', error)
      // Fall through to nodemailer
    }
  }

  // Fallback to Nodemailer
  if (process.env.SMTP_HOST) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD
        }
      })

      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        subject,
        html
      })

      return { success: true, provider: 'nodemailer' }
    } catch (error) {
      console.error('Nodemailer error:', error)
      throw error
    }
  }

  throw new Error('No email provider configured')
}
