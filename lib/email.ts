import { Resend } from 'resend'
import nodemailer from 'nodemailer'

interface EmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  // Try Resend first
  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY)
      const result = await resend.emails.send({
        from: 'Portfolio <onboarding@resend.dev>',
        to,
        subject,
        html
      })
      return { success: true, provider: 'resend', result }
    } catch (error) {
      console.error('Resend error:', error instanceof Error ? error.message : error)
      // Fall through to nodemailer
    }
  }

  // Fallback to Nodemailer
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD) {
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

      const result = await transporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        subject,
        html
      })

      return { success: true, provider: 'nodemailer', result }
    } catch (error) {
      console.error('Nodemailer error:', error instanceof Error ? error.message : error)
      throw new Error(`Nodemailer failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  throw new Error('No email provider configured (RESEND_API_KEY or SMTP_HOST required)')
}
