'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Mail, Trash2, CheckCircle, Reply, ExternalLink } from 'lucide-react'
import Link from 'next/link'

interface Contact {
  _id: string
  name: string
  email: string
  message: string
  status: 'unread' | 'read' | 'replied'
  createdAt: string
}

export default function MessagesPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all')

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/admin/contacts', {
        cache: 'no-store', // Prevent caching
        headers: {
          'Cache-Control': 'no-cache'
        }
      })
      if (!response.ok) {
        throw new Error('Failed to fetch')
      }
      const data = await response.json()
      console.log('Fetched contacts:', data.length, 'messages')
      setContacts(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch contacts:', error)
      setContacts([])
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async (id: string) => {
    try {
      console.log('Marking as read:', id)
      const response = await fetch(`/api/admin/contacts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'read' })
      })
      
      if (!response.ok) {
        const error = await response.json()
        console.error('Failed to mark as read:', error)
        alert('Failed to mark as read. Please try again.')
        return
      }
      
      const updatedContact = await response.json()
      console.log('Marked as read successfully:', updatedContact)
      
      // Update local state immediately for instant UI update
      setContacts(prevContacts => 
        prevContacts.map(c => c._id === id ? { ...c, status: 'read' } : c)
      )
      
      // Then fetch from server to ensure sync
      await fetchContacts()
    } catch (error) {
      console.error('Error marking as read:', error)
      alert('Error marking as read. Please try again.')
    }
  }

  const markAsUnread = async (id: string) => {
    try {
      console.log('Marking as unread:', id)
      const response = await fetch(`/api/admin/contacts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'unread' })
      })
      
      if (!response.ok) {
        const error = await response.json()
        console.error('Failed to mark as unread:', error)
        alert('Failed to mark as unread. Please try again.')
        return
      }
      
      const updatedContact = await response.json()
      console.log('Marked as unread successfully:', updatedContact)
      
      // Update local state immediately for instant UI update
      setContacts(prevContacts => 
        prevContacts.map(c => c._id === id ? { ...c, status: 'unread' } : c)
      )
      
      // Then fetch from server to ensure sync
      await fetchContacts()
    } catch (error) {
      console.error('Error marking as unread:', error)
      alert('Error marking as unread. Please try again.')
    }
  }

  const deleteContact = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message? This action cannot be undone.')) return
    
    try {
      console.log('Deleting contact:', id)
      const response = await fetch(`/api/admin/contacts/${id}`, { method: 'DELETE' })
      
      if (!response.ok) {
        const error = await response.json()
        console.error('Failed to delete:', error)
        alert('Failed to delete message. Please try again.')
        return
      }
      
      console.log('Deleted successfully')
      alert('Message deleted successfully!')
      fetchContacts()
    } catch (error) {
      console.error('Error deleting contact:', error)
      alert('Error deleting message. Please try again.')
    }
  }

  const replyToEmail = (contact: Contact) => {
    try {
      console.log('Opening email client for:', contact.email)
      const subject = `Re: Your message from portfolio`
      const body = `Hi ${contact.name},\n\nThank you for reaching out!\n\nRegarding your message:\n"${contact.message}"\n\nBest regards,\nDereje Ayele`
      
      const mailtoLink = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      console.log('mailto link:', mailtoLink)
      
      // Try to open email client
      const opened = window.open(mailtoLink, '_blank')
      
      if (!opened) {
        // Fallback: Show copy-pasteable info
        const emailInfo = `To: ${contact.email}\nSubject: ${subject}\n\nBody:\n${body}`
        if (confirm('Could not open email client automatically.\n\nClick OK to copy email details, then paste into your email client manually.')) {
          navigator.clipboard.writeText(emailInfo).then(() => {
            alert('Email details copied to clipboard!')
          }).catch(() => {
            alert(`Email details:\n\n${emailInfo}`)
          })
        }
      }
      
      // Mark as read after attempting to reply
      setTimeout(() => {
        markAsRead(contact._id)
      }, 500)
    } catch (error) {
      console.error('Error opening email client:', error)
      // Show fallback with email details
      const emailDetails = `To: ${contact.email}\nSubject: Re: Your message from portfolio\n\nHi ${contact.name},\n\nThank you for reaching out!\n\nRegarding your message:\n"${contact.message}"\n\nBest regards,\nDereje Ayele`
      alert(`Could not open email client.\n\nCopy these details:\n\n${emailDetails}`)
    }
  }

  const openEmailClient = (email: string) => {
    try {
      console.log('Opening email client for:', email)
      window.location.href = `mailto:${email}`
    } catch (error) {
      console.error('Error opening email client:', error)
      alert('Could not open email client. Email address: ' + email)
    }
  }

  const filteredContacts = contacts.filter(contact => {
    if (filter === 'unread') return contact.status === 'unread'
    if (filter === 'read') return contact.status === 'read' || contact.status === 'replied'
    return true
  })

  const unreadCount = contacts.filter(c => c.status === 'unread').length

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <Button asChild variant="outline" size="sm" className="w-fit">
              <Link href="/admin/dashboard">
                <ArrowLeft className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                <span className="text-xs sm:text-sm">Back</span>
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Contact Messages</h1>
              <p className="text-sm sm:text-base text-gray-600 mt-1">
                View and manage submissions
                {unreadCount > 0 && (
                  <span className="ml-2 text-blue-600 font-semibold">
                    ({unreadCount} unread)
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4 sm:mb-6 overflow-x-auto pb-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            size="sm"
            className="text-xs sm:text-sm whitespace-nowrap"
          >
            All ({contacts.length})
          </Button>
          <Button
            variant={filter === 'unread' ? 'default' : 'outline'}
            onClick={() => setFilter('unread')}
            size="sm"
            className="text-xs sm:text-sm whitespace-nowrap"
          >
            Unread ({unreadCount})
          </Button>
          <Button
            variant={filter === 'read' ? 'default' : 'outline'}
            onClick={() => setFilter('read')}
            size="sm"
            className="text-xs sm:text-sm whitespace-nowrap"
          >
            Read ({contacts.length - unreadCount})
          </Button>
        </div>

        <div className="grid gap-3 sm:gap-4">
          {filteredContacts.length === 0 ? (
            <Card className="bg-white border-gray-200">
              <CardContent className="py-6 sm:py-8 text-center text-sm sm:text-base text-gray-600">
                {filter === 'all' && 'No messages yet'}
                {filter === 'unread' && 'No unread messages'}
                {filter === 'read' && 'No read messages'}
              </CardContent>
            </Card>
          ) : (
            filteredContacts.map((contact) => (
              <Card 
                key={contact._id} 
                className={`transition-all hover:shadow-xl border overflow-hidden ${contact.status === 'unread' ? 'border-l-4 border-l-blue-600 bg-gradient-to-r from-blue-50 to-purple-50' : 'bg-gray-50 border-gray-200'}`}
              >
                <CardHeader className="pb-3 px-4 sm:px-6 pt-4 sm:pt-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
                      <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg">
                        <Mail className="h-5 w-5 sm:h-7 sm:w-7 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 break-words">{contact.name}</CardTitle>
                          {contact.status === 'unread' && (
                            <span className="px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-semibold bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full shadow">
                              New
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => openEmailClient(contact.email)}
                            className="text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-1 sm:gap-1.5 transition-colors break-all"
                            title="Open in email client"
                          >
                            <Mail className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            <span className="break-all">{contact.email}</span>
                            <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3 flex-shrink-0" />
                          </button>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600 mt-2 flex items-center gap-1.5 sm:gap-2">
                          <svg className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="break-words">
                            {new Date(contact.createdAt).toLocaleString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => replyToEmail(contact)}
                        title="Reply via email"
                        className="bg-blue-50 border-blue-300 hover:bg-blue-100 hover:border-blue-400 text-blue-700 text-xs sm:text-sm"
                      >
                        <Reply className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                        Reply
                      </Button>
                      {contact.status === 'unread' ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => markAsRead(contact._id)}
                          title="Mark as read"
                          className="bg-green-50 border-green-300 hover:bg-green-100 hover:border-green-400 text-green-700 text-xs sm:text-sm"
                        >
                          <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          Read
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => markAsUnread(contact._id)}
                          title="Mark as unread"
                          className="bg-gray-50 border-gray-300 hover:bg-gray-100 hover:border-gray-400 text-gray-700 text-xs sm:text-sm"
                        >
                          <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          Unread
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteContact(contact._id)}
                        title="Delete message"
                        className="bg-red-50 border-red-300 hover:bg-red-100 hover:border-red-400 text-red-700 text-xs sm:text-sm"
                      >
                        <Trash2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="px-4 sm:px-6">
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg p-3 sm:p-5 border border-gray-200 shadow-sm">
                    <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2">
                      <svg className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                      Message:
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-gray-900 whitespace-pre-wrap break-words overflow-wrap-anywhere">
                      {contact.message}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Stats Summary */}
        {contacts.length > 0 && (
          <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-2 sm:gap-4">
            <Card className="bg-white border-gray-200">
              <CardContent className="pt-4 sm:pt-6 pb-4 sm:pb-6 px-2 sm:px-6">
                <div className="text-center">
                  <p className="text-xl sm:text-3xl font-bold text-blue-600">{contacts.length}</p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">Total</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200">
              <CardContent className="pt-4 sm:pt-6 pb-4 sm:pb-6 px-2 sm:px-6">
                <div className="text-center">
                  <p className="text-xl sm:text-3xl font-bold text-green-600">{contacts.length - unreadCount}</p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">Read</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200">
              <CardContent className="pt-4 sm:pt-6 pb-4 sm:pb-6 px-2 sm:px-6">
                <div className="text-center">
                  <p className="text-xl sm:text-3xl font-bold text-orange-600">{unreadCount}</p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">Unread</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
