'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, Send, User, Bot, Loader2 } from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'agent' | 'system'
  content: string
  timestamp: Date
  actions?: Array<{
    label: string
    action: string
    variant?: 'default' | 'outline'
  }>
}

interface AIChatProps {
  onActionClick?: (action: string) => void
  initialMessage?: string
  agentName?: string
}

export default function AIChat({ 
  onActionClick, 
  initialMessage = "Hello! I'm ARIA, your AI Risk & Investment Advisor. I'm here to guide you through your financing journey. How can I help you today?",
  agentName = "ARIA"
}: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    // Initial message from AI
    setMessages([{
      id: '1',
      type: 'agent',
      content: initialMessage,
      timestamp: new Date(),
      actions: [
        { label: 'Start Application', action: 'start_application' },
        { label: 'Learn More', action: 'learn_more', variant: 'outline' as const }
      ]
    }])
  }, [initialMessage])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const simulateAIResponse = (userMessage: string): Message => {
    const responses = [
      {
        content: "I understand you're interested in financing options. Based on your business profile, I can help you explore several paths. Let me ask you a few questions to better understand your needs.",
        actions: [
          { label: 'Business Loan', action: 'business_loan' },
          { label: 'Line of Credit', action: 'line_of_credit' },
          { label: 'Investment Capital', action: 'investment_capital' }
        ]
      },
      {
        content: "Great choice! I'll need to gather some information about your business to provide the best recommendations. This will help me assess your eligibility and suggest the most suitable financing options.",
        actions: [
          { label: 'Continue Assessment', action: 'continue_assessment' },
          { label: 'Upload Documents', action: 'upload_documents', variant: 'outline' as const }
        ]
      },
      {
        content: "I'm analyzing your business profile and financial needs. Based on similar companies in your industry, I'm seeing some promising opportunities. Would you like me to explain the process?",
        actions: [
          { label: 'Yes, Explain Process', action: 'explain_process' },
          { label: 'Show Recommendations', action: 'show_recommendations' }
        ]
      }
    ]

    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    
    return {
      id: Date.now().toString(),
      type: 'agent',
      content: randomResponse.content,
      timestamp: new Date(),
      actions: randomResponse.actions
    }
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = simulateAIResponse(inputValue)
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500 + Math.random() * 1000) // 1.5-2.5 seconds
  }

  const handleActionClick = (action: string) => {
    // Add system message showing the action
    const systemMessage: Message = {
      id: Date.now().toString(),
      type: 'system',
      content: `Action: ${action.replace('_', ' ')}`,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, systemMessage])
    
    // Simulate AI response to action
    setIsTyping(true)
    setTimeout(() => {
      let responseContent = ''
      let responseActions: Array<{label: string, action: string, variant?: 'default' | 'outline'}> = []

      switch (action) {
        case 'start_application':
          responseContent = "Excellent! I'll guide you through our streamlined application process. First, I need to understand your business better. What industry are you in?"
          responseActions = [
            { label: 'Technology', action: 'industry_tech' },
            { label: 'Manufacturing', action: 'industry_manufacturing' },
            { label: 'Services', action: 'industry_services' },
            { label: 'Other', action: 'industry_other', variant: 'outline' }
          ]
          break
        case 'business_loan':
          responseContent = "Business loans are great for equipment purchases, expansion, or working capital. I can help you find the right loan amount and terms. What's your primary need for funding?"
          responseActions = [
            { label: 'Equipment Purchase', action: 'need_equipment' },
            { label: 'Business Expansion', action: 'need_expansion' },
            { label: 'Working Capital', action: 'need_working_capital' }
          ]
          break
        case 'continue_assessment':
          responseContent = "Perfect! I'm starting your business assessment. I'll analyze your industry, revenue patterns, and growth potential. This usually takes 2-3 minutes. Meanwhile, you can prepare your recent financial statements."
          responseActions = [
            { label: 'Upload Financials', action: 'upload_financials' },
            { label: 'Continue Without Upload', action: 'continue_without_upload', variant: 'outline' }
          ]
          break
        default:
          responseContent = "I'm processing your request. Let me gather the relevant information and provide you with personalized recommendations."
          responseActions = [
            { label: 'Continue', action: 'continue' }
          ]
      }

      const aiResponse: Message = {
        id: Date.now().toString(),
        type: 'agent',
        content: responseContent,
        timestamp: new Date(),
        actions: responseActions
      }

      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000)

    // Call parent callback if provided
    onActionClick?.(action)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <Brain className="w-4 h-4 text-blue-600" />
          </div>
          {agentName} - AI Investment Advisor
          <div className="ml-auto">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${message.type === 'system' ? 'w-full' : ''}`}>
                {message.type === 'system' ? (
                  <div className="text-center">
                    <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                      {message.content}
                    </span>
                  </div>
                ) : (
                  <div className={`flex items-start gap-2 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    
                    <div className={`rounded-lg p-3 ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      
                      {message.actions && message.actions.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {message.actions.map((action, index) => (
                            <Button
                              key={index}
                              size="sm"
                              variant={action.variant || 'default'}
                              onClick={() => handleActionClick(action.action)}
                              className={action.variant === 'outline' ? 'bg-white text-gray-900 border-gray-300 hover:bg-gray-50' : ''}
                            >
                              {action.label}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                <div className={`text-xs text-gray-500 mt-1 ${message.type === 'user' ? 'text-right' : 'text-left'} ${message.type === 'system' ? 'text-center' : ''}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-[80%]">
                <div className="flex items-start gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-gray-100 text-gray-900 rounded-lg p-3">
                    <div className="flex items-center gap-1">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm">ARIA is thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        
        {/* Input Area */}
        <div className="border-t p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isTyping}
            />
            <Button 
              onClick={handleSendMessage} 
              disabled={!inputValue.trim() || isTyping}
              size="sm"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
