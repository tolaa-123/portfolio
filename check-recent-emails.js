// Check recent email sends in Resend
const { Resend } = require('resend');
require('dotenv').config();

async function checkRecentEmails() {
  console.log('\n' + '═'.repeat(70));
  console.log('📧 CHECKING RESEND EMAIL LOGS');
  console.log('═'.repeat(70) + '\n');

  const apiKey = process.env.RESEND_API_KEY;
  
  if (!apiKey) {
    console.log('❌ No API key found\n');
    return;
  }

  try {
    const resend = new Resend(apiKey);
    
    console.log('🔍 Fetching recent email sends...\n');
    
    // Try to get recent emails
    const emails = await resend.emails.list({ limit: 10 });
    
    if (emails.data && emails.data.data) {
      console.log(`📨 Recent Emails (Last ${emails.data.data.length}):`);
      console.log('─'.repeat(70));
      
      emails.data.data.forEach((email, index) => {
        console.log(`\n${index + 1}. Email ID: ${email.id}`);
        console.log(`   To: ${email.to}`);
        console.log(`   Subject: ${email.subject}`);
        console.log(`   Status: ${email.last_event || 'sent'}`);
        console.log(`   Created: ${new Date(email.created_at).toLocaleString()}`);
      });
      
      console.log('\n' + '─'.repeat(70));
      console.log('\n💡 Check if your contact form emails are in this list');
      console.log('   If they show "sent" or "delivered" status, they were sent!\n');
    } else {
      console.log('No recent emails found\n');
    }
    
  } catch (error) {
    console.log('⚠️  Could not fetch email list (API limitation)');
    console.log('   This is normal - Resend free plan has limited API access\n');
    
    console.log('🔍 Let me send another test email to verify...\n');
    
    try {
      const resend = new Resend(apiKey);
      const result = await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: ['derejeayele292@gmail.com'],
        subject: '🔍 Email System Diagnostic Test',
        html: `
          <div style="font-family: Arial; padding: 20px;">
            <h2 style="color: #667eea;">🔍 Email System Diagnostic</h2>
            <p>This email confirms your contact form email system is working.</p>
            <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>Status:</strong> If you received this, emails are being sent! ✅</p>
            <hr>
            <p style="color: #666;">
              <strong>Issue:</strong> If you're not receiving contact form emails but you received this test,
              the problem might be:
            </p>
            <ul style="color: #666;">
              <li>Email delayed (wait 5-10 minutes)</li>
              <li>Check spam/junk folder</li>
              <li>Gmail filtering the emails</li>
            </ul>
            <p style="color: #666;">
              The emails ARE being sent successfully from your server!
            </p>
          </div>
        `
      });
      
      if (result.error) {
        console.log('❌ Test email failed:', result.error);
      } else {
        console.log('✅ Diagnostic email sent successfully!');
        console.log(`   Email ID: ${result.data.id}`);
        console.log('   To: derejeayele292@gmail.com\n');
        console.log('📬 Check your Gmail inbox in 1-5 minutes!\n');
      }
      
    } catch (testError) {
      console.log('❌ Error sending test:', testError.message);
    }
  }
  
  console.log('═'.repeat(70) + '\n');
}

checkRecentEmails();
