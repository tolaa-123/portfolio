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
  read?: boolean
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
      const response = await fetch('/api/admin/contacts')
      if (!response.ok) {
        throw new Error('Failed to fetch')
      }
      const data = await response.json()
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
      await fetch(`/api/admin/contacts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: true })
      })
      fetchContacts()
    } catch (error) {
      console.error('Failed to mark as read:', error)
    }
  }

  const markAsUnread = async (id: string) => {
    try {
      await fetch(`/api/admin/contacts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: false })
      })
      fetchContacts()
    } catch (error) {
      console.error('Failed to mark as unread:', error)
    }
  }

  const deleteContact = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return
    
    try {
      await fetch(`/api/admin/contacts/${id}`, { method: 'DELETE' })
      fetchContacts()
    } catch (error) {
      console.error('Failed to delete contact:', error)
    }
  }

  const replyToEmail = (contact: Contact) => {
    const subject = `Re: Your message from portfolio`
    const body = `Hi ${contact.name},\n\nThank you for reaching out!\n\nRegarding your message:\n"${contact.message}"\n\nBest regards,\nDereje Ayele`
    
    const mailtoLink = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoLink
  }

  const openEmailClient = (email: string) => {
    window.location.href = `mailto:${email}`
  }

  const filteredContacts = contacts.filter(contact => {
    if (filter === 'unread') return !contact.read
    if (filter === 'read') return contact.read
    return true
  })

  const unreadCount = contacts.filter(c => !c.read).length

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button asChild variant="outline">
              <Link href="/admin/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Contact Messages</h1>
              <p className="text-muted-foreground">
                View and manage contact form submissions
                {unreadCount > 0 && (
                  <span className="ml-2 text-blue-500 font-semibold">
                    ({unreadCount} unread)
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            size="sm"
          >
            All ({contacts.length})
          </Button>
          <Button
            variant={filter === 'unread' ? 'default' : 'outline'}
            onClick={() => setFilter('unread')}
            size="sm"
          >
            Unread ({unreadCount})
          </Button>
          <Button
            variant={filter === 'read' ? 'default' : 'outline'}
            onClick={() => setFilter('read')}
            size="sm"
          >
            Read ({contacts.length - unreadCount})
          </Button>
        </div>

        <div className="grid gap-4">
          {filteredContacts.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                {filter === 'all' && 'No messages yet'}
                {filter === 'unread' && 'No unread messages'}
                {filter === 'read' && 'No read messages'}
              </CardContent>
            </Card>
          ) : (
            filteredContacts.map((contact) => (
              <Card 
                key={contact._id} 
                className={`transition-all ${!contact.read ? 'border-l-4 border-l-blue-500 bg-slate-800/50' : 'opacity-70'}`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{contact.name}</CardTitle>
                          {!contact.read && (
                            <span className="px-2 py-1 text-xs bg-blue-600 text-white rounded">
                              New
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            onClick={() => openEmailClient(contact.email)}
                            className="text-sm text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1"
                          >
                            {contact.email}
                            <ExternalLink className="h-3 w-3" />
                          </button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(contact.createdAt).toLocaleString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => replyToEmail(contact)}
                        title="Reply via email"
                      >
                        <Reply className="h-4 w-4" />
                      </Button>
                      {!contact.read ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => markAsRead(contact._id)}
                          title="Mark as read"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => markAsUnread(contact._id)}
                          title="Mark as unread"
                        >
                          <Mail className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteContact(contact._id)}
                        title="Delete message"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-900 rounded-lg p-4">
                    <p className="text-sm font-semibold text-gray-300 mb-2">Message:</p>
                    <p className="whitespace-pre-wrap text-gray-200">{contact.message}</p>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Stats Summary */}
        {contacts.length > 0 && (
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-500">{contacts.length}</p>
                  <p className="text-sm text-muted-foreground">Total Messages</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-500">{contacts.length - unreadCount}</p>
                  <p className="text-sm text-muted-foreground">Read</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-orange-500">{unreadCount}</p>
                  <p className="text-sm text-muted-foreground">Unread</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
