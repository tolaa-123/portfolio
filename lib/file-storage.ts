import fs from 'fs'
import path from 'path'

interface ContactSubmission {
  id: string
  name: string
  email: string
  message: string
  subject: string
  status: 'unread' | 'read' | 'replied'
  createdAt: string
}

const DATA_DIR = path.join(process.cwd(), 'data')
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json')

// Ensure data directory exists
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

// Read all contacts
function readContacts(): ContactSubmission[] {
  ensureDataDir()
  
  if (!fs.existsSync(CONTACTS_FILE)) {
    return []
  }
  
  try {
    const data = fs.readFileSync(CONTACTS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error('Error reading contacts file:', error)
    return []
  }
}

// Save a new contact
export function saveContact(name: string, email: string, message: string, subject: string = 'Portfolio Contact'): ContactSubmission {
  const contacts = readContacts()
  
  const newContact: ContactSubmission = {
    id: `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name,
    email,
    message,
    subject,
    status: 'unread',
    createdAt: new Date().toISOString()
  }
  
  contacts.push(newContact)
  
  try {
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contacts, null, 2), 'utf-8')
    return newContact
  } catch (error) {
    console.error('Error saving contact:', error)
    throw new Error('Failed to save contact')
  }
}

// Get all contacts
export function getAllContacts(): ContactSubmission[] {
  return readContacts()
}

// Get contact by ID
export function getContactById(id: string): ContactSubmission | null {
  const contacts = readContacts()
  return contacts.find(c => c.id === id) || null
}

// Update contact status
export function updateContactStatus(id: string, status: 'unread' | 'read' | 'replied'): boolean {
  const contacts = readContacts()
  const index = contacts.findIndex(c => c.id === id)
  
  if (index === -1) {
    return false
  }
  
  contacts[index].status = status
  
  try {
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contacts, null, 2), 'utf-8')
    return true
  } catch (error) {
    console.error('Error updating contact:', error)
    return false
  }
}

// Delete contact
export function deleteContact(id: string): boolean {
  const contacts = readContacts()
  const filtered = contacts.filter(c => c.id !== id)
  
  if (filtered.length === contacts.length) {
    return false // Contact not found
  }
  
  try {
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify(filtered, null, 2), 'utf-8')
    return true
  } catch (error) {
    console.error('Error deleting contact:', error)
    return false
  }
}
