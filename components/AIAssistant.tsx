'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { MessageCircle, Send, X, Bot, Languages } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

type Language = 'en' | 'am' | 'om'

const greetings = {
  en: 'Hi! I\'m Dereje\'s AI assistant. Ask me anything about his education, skills, experience, or projects!',
  am: 'ሰላም! እኔ የደረጀ AI ረዳት ነኝ። ስለ ትምህርቱ፣ ክህሎቱ፣ ልምድ ወይም ፕሮጀክቶቹ ማንኛውንም ነገር ይጠይቁኝ!',
  om: 'Akkam! Ani gargaaraa AI Dereje ti. Waa\'ee barnoota isaa, dandeettii isaa, muuxannoo ykn pirojektoota isaa waan kamiyyuu na gaafadhaa!'
}

const languageNames = {
  en: 'English',
  am: 'አማርኛ',
  om: 'Afaan Oromo'
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [language, setLanguage] = useState<Language>('en')
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: greetings.en
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    setMessages([{
      role: 'assistant',
      content: greetings[lang]
    }])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, language })
      })

      const data = await response.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.message }])
    } catch (error) {
      const errorMessages = {
        en: 'Sorry, I encountered an error. Please try again.',
        am: 'ይቅርታ፣ ስህተት አጋጥሞኛል። እባክዎ እንደገና ይሞክሩ።',
        om: 'Dhiifama, dogoggora mudate. Mee irra deebi\'ii yaali.'
      }
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: errorMessages[language]
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center z-50"
          >
            <MessageCircle className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-3rem)] z-50"
          >
            <Card className="shadow-2xl">
              <CardHeader className="bg-primary text-white rounded-t-lg">
                <div className="flex items-center justify-between mb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Bot className="h-5 w-5" />
                    AI Assistant
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:bg-white/20"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                
                {/* Language Selector */}
                <div className="flex items-center gap-2">
                  <Languages className="h-4 w-4" />
                  <div className="flex gap-1">
                    {(['en', 'am', 'om'] as Language[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => handleLanguageChange(lang)}
                        className={`px-3 py-1 text-xs rounded-md transition-all ${
                          language === lang
                            ? 'bg-white text-primary font-semibold'
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        {languageNames[lang]}
                      </button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {/* Messages */}
                <div className="h-96 overflow-y-auto p-4 space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.role === 'user'
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-foreground'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
                        <p className="text-sm">
                          {language === 'en' && 'Thinking...'}
                          {language === 'am' && 'እያሰብኩ ነው...'}
                          {language === 'om' && 'Yaadaa jira...'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="p-4 border-t">
                  <div className="flex gap-2">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={
                        language === 'en' ? 'Ask me anything...' :
                        language === 'am' ? 'ማንኛውንም ይጠይቁኝ...' :
                        'Waan kamiyyuu na gaafadhaa...'
                      }
                      disabled={isLoading}
                    />
                    <Button type="submit" size="icon" disabled={isLoading}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
