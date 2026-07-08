// View all saved contacts from file storage
// Run with: node view-contacts.js

const fs = require('fs')
const path = require('path')

const CONTACTS_FILE = path.join(process.cwd(), 'data', 'contacts.json')

function viewContacts() {
  console.log('📬 Contact Form Submissions Viewer')
  console.log('=' .repeat(60))
  console.log('')

  if (!fs.existsSync(CONTACTS_FILE)) {
    console.log('❌ No contacts file found.')
    console.log('   Location expected: data/contacts.json')
    console.log('')
    console.log('💡 Submit a contact form first to create the file.')
    return
  }

  try {
    const data = fs.readFileSync(CONTACTS_FILE, 'utf-8')
    const contacts = JSON.parse(data)

    if (contacts.length === 0) {
      console.log('📭 No contacts yet.')
      console.log('   Submit a contact form to see it here!')
      return
    }

    console.log(`📊 Total Contacts: ${contacts.length}`)
    console.log('')

    contacts.forEach((contact, index) => {
      console.log(`Contact #${index + 1}`)
      console.log('-'.repeat(60))
      console.log(`ID:        ${contact.id}`)
      console.log(`Name:      ${contact.name}`)
      console.log(`Email:     ${contact.email}`)
      console.log(`Subject:   ${contact.subject}`)
      console.log(`Status:    ${contact.status}`)
      console.log(`Date:      ${new Date(contact.createdAt).toLocaleString()}`)
      console.log(`Message:`)
      console.log(`  ${contact.message}`)
      console.log('')
    })

    // Summary by status
    const unread = contacts.filter(c => c.status === 'unread').length
    const read = contacts.filter(c => c.status === 'read').length
    const replied = contacts.filter(c => c.status === 'replied').length

    console.log('=' .repeat(60))
    console.log('Status Summary:')
    console.log(`  Unread:  ${unread}`)
    console.log(`  Read:    ${read}`)
    console.log(`  Replied: ${replied}`)
    console.log(`  Total:   ${contacts.length}`)
    console.log('')
    console.log(`📂 File location: ${CONTACTS_FILE}`)
    
  } catch (error) {
    console.error('❌ Error reading contacts:', error.message)
  }
}

viewContacts()
