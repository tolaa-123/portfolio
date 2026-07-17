// Email service using Resend
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface ContactNotificationProps {
  name: string
  email: string
  message: string
  submittedAt: string
}

export async function sendContactNotification({
  name,
  email,
  message,
  submittedAt
}: ContactNotificationProps) {
  try {
    // If no API key, log to console (development)
    if (!process.env.RESEND_API_KEY) {
      console.log('\n📧 EMAIL NOTIFICATION (Development Mode)')
      console.log('═'.repeat(60))
      console.log(`To: ${process.env.ADMIN_EMAIL || 'admin@derejeayele.com'}`)
      console.log(`From: ${name} <${email}>`)
      console.log(`Subject: 🔔 New Contact Form Message from ${name}`)
      console.log('\nMessage:')
      console.log(message)
      console.log('\n' + '═'.repeat(60))
      console.log('📍 View in Admin: http://localhost:3000/admin/dashboard/messages')
      console.log('═'.repeat(60) + '\n')
      
      return { success: true, mode: 'development' }
    }

    // Production: Send real email via Resend
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@derejeayele.com'
    
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [adminEmail],
      subject: `🔔 New Contact Form Message from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
              body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f5f5f5;
              }
              .container {
                background: white;
                border-radius: 12px;
                padding: 30px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
              }
              .header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px;
                border-radius: 8px;
                margin-bottom: 30px;
                text-align: center;
              }
              .header h1 {
                margin: 0;
                font-size: 24px;
                font-weight: 600;
              }
              .badge {
                display: inline-block;
                background: #10b981;
                color: white;
                padding: 4px 12px;
                border-radius: 12px;
                font-size: 12px;
                font-weight: 600;
                text-transform: uppercase;
                margin-top: 8px;
              }
              .info-row {
                display: flex;
                padding: 12px 0;
                border-bottom: 1px solid #e5e7eb;
              }
              .info-row:last-child {
                border-bottom: none;
              }
              .info-label {
                font-weight: 600;
                color: #6b7280;
                width: 100px;
                flex-shrink: 0;
              }
              .info-value {
                color: #111827;
              }
              .message-box {
                background: #f9fafb;
                border-left: 4px solid #667eea;
                padding: 16px;
                border-radius: 4px;
                margin: 20px 0;
              }
              .message-box p {
                margin: 0;
                white-space: pre-wrap;
                word-break: break-word;
              }
              .button {
                display: inline-block;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white !important;
                padding: 14px 28px;
                border-radius: 8px;
                text-decoration: none;
                font-weight: 600;
                margin: 20px 0;
                text-align: center;
              }
              .button:hover {
                opacity: 0.9;
              }
              .secondary-button {
                display: inline-block;
                background: white;
                color: #667eea !important;
                border: 2px solid #667eea;
                padding: 12px 24px;
                border-radius: 8px;
                text-decoration: none;
                font-weight: 600;
                margin-left: 10px;
              }
              .footer {
                text-align: center;
                color: #6b7280;
                font-size: 14px;
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #e5e7eb;
              }
              .timestamp {
                color: #9ca3af;
                font-size: 14px;
                font-style: italic;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🔔 New Contact Form Message</h1>
                <span class="badge">Action Required</span>
              </div>
              
              <p style="font-size: 16px; margin-bottom: 20px;">
                You have received a new message through your portfolio contact form.
              </p>
              
              <div style="margin: 20px 0;">
                <div class="info-row">
                  <div class="info-label">👤 Name:</div>
                  <div class="info-value"><strong>${name}</strong></div>
                </div>
                <div class="info-row">
                  <div class="info-label">📧 Email:</div>
                  <div class="info-value"><a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a></div>
                </div>
                <div class="info-row">
                  <div class="info-label">📅 Date:</div>
                  <div class="info-value" class="timestamp">${submittedAt}</div>
                </div>
              </div>
              
              <h3 style="color: #111827; margin-top: 24px; margin-bottom: 12px;">Message:</h3>
              <div class="message-box">
                <p>${message.replace(/\n/g, '<br>')}</p>
              </div>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="http://localhost:3000/admin/dashboard/messages" class="button">
                  📨 View in Admin Panel
                </a>
                <a href="mailto:${email}?subject=Re:%20Your%20message%20from%20portfolio&body=Hi%20${encodeURIComponent(name)},%0A%0AThank%20you%20for%20reaching%20out!%0A%0ARegarding%20your%20message:%0A%22${encodeURIComponent(message)}%22%0A%0ABest%20regards,%0ADereje%20Ayele" class="secondary-button">
                  ↩️ Reply Now
                </a>
              </div>
              
              <div class="footer">
                <p><strong>💡 Quick Actions:</strong></p>
                <p style="margin: 8px 0;">
                  <a href="http://localhost:3000/admin/dashboard/messages" style="color: #667eea; text-decoration: none;">View All Messages</a> • 
                  <a href="mailto:${email}" style="color: #667eea; text-decoration: none;">Reply via Email</a> • 
                  <a href="http://localhost:3000/admin/dashboard" style="color: #667eea; text-decoration: none;">Admin Dashboard</a>
                </p>
                <p style="margin-top: 16px; color: #9ca3af; font-size: 12px;">
                  This is an automated notification from your portfolio contact form.
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
🔔 New Contact Form Message

From: ${name} <${email}>
Date: ${submittedAt}

Message:
${message}

---
Quick Actions:
• View in Admin: http://localhost:3000/admin/dashboard/messages
• Reply: mailto:${email}

This is an automated notification from your portfolio contact form.
      `
    })

    if (error) {
      console.error('\n❌ EMAIL SEND FAILED:')
      console.error('Error details:', JSON.stringify(error, null, 2))
      console.error('This is a Resend API error\n')
      return { success: false, error }
    }

    console.log('\n✅ EMAIL SENT SUCCESSFULLY!')
    console.log('Email ID:', data?.id)
    console.log('To:', adminEmail)
    console.log('Subject: 🔔 New Contact Form Message from', name)
    console.log('Check Gmail inbox within 1-10 minutes\n')
    return { success: true, data }
    
  } catch (error) {
    console.error('❌ Email notification failed:', error)
    return { success: false, error }
  }
}
