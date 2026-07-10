require('dotenv').config()
const mongoose = require('mongoose')

async function fixCertificates() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    
    const Certificate = mongoose.model('Certificate', new mongoose.Schema({}, { strict: false }))
    
    // Delete all existing certificates
    const deleteResult = await Certificate.deleteMany({})
    console.log(`✅ Deleted ${deleteResult.deletedCount} old certificates`)
    
    // Add the real Udacity certificate
    const udacityCert = await Certificate.create({
      title: 'Udacity Software Development Certificate',
      issuer: 'Udacity',
      issueDate: new Date('2023-12-01'), // Update with your actual date
      credentialId: 'udacity-2023',
      credentialUrl: '/udacity certificate (2).pdf',
      description: 'Completed comprehensive software development program covering modern development practices, algorithms, data structures, and software engineering principles.'
    })
    
    console.log('✅ Added Udacity certificate:', udacityCert.title)
    
    // Verify
    const allCerts = await Certificate.find({})
    console.log(`\n✅ Database now has ${allCerts.length} certificate(s):\n`)
    allCerts.forEach(cert => {
      console.log(`  - ${cert.title} (${cert.issuer})`)
    })
    
    await mongoose.disconnect()
    console.log('\n✅ Done!')
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

fixCertificates()
