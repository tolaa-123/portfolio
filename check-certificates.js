require('dotenv').config()
const mongoose = require('mongoose')

async function checkCertificates() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    
    const Certificate = mongoose.model('Certificate', new mongoose.Schema({}, { strict: false }))
    const certs = await Certificate.find({})
    
    console.log(`\n✅ Found ${certs.length} certificates:\n`)
    
    certs.forEach(cert => {
      console.log(`ID: ${cert._id}`)
      console.log(`Title: ${cert.title}`)
      console.log(`Issuer: ${cert.issuer}`)
      console.log(`URL: ${cert.credentialUrl || 'None'}`)
      console.log('---')
    })
    
    await mongoose.disconnect()
  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

checkCertificates()
