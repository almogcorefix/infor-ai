'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, Send, User, Bot, Loader2, TrendingUp } from 'lucide-react'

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

interface CustomerAIAgentProps {
  onActionClick?: (action: string) => void
  clientProfile?: any
}

export default function CustomerAIAgent({ onActionClick, clientProfile }: CustomerAIAgentProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    // Clean, customer-focused welcome message
    setMessages([{
      id: '1',
      type: 'agent',
      content: `Hello! I'm ARIA, your M&A advisor. I'll guide you through our proven process to help you achieve the best outcome for your business sale.

Our approach combines decades of investment banking expertise with modern efficiency to deliver results 40% faster than traditional methods.

Ready to explore your options?`,
      timestamp: new Date(),
      actions: [
        { label: 'Start M&A Process', action: 'start_process' },
        { label: 'Learn About Our Approach', action: 'explain_approach' },
        { label: 'See Success Stories', action: 'show_success', variant: 'outline' }
      ]
    }])
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateResponse = (userMessage: string, action?: string): Message => {
    // Customer-focused responses without technical tool mentions
    const responses: { [key: string]: any } = {
      start_process: {
        content: `Excellent! Let's begin with understanding your business and goals.

**Our Process Overview:**
We'll work together through a structured approach that typically takes 4-6 months from start to finish:

• **Business Assessment** - Understanding your company's strengths and value drivers
• **Market Positioning** - Identifying the best opportunities in your industry  
• **Valuation Analysis** - Determining optimal pricing strategy
• **Marketing Materials** - Creating compelling presentations for buyers
• **Buyer Outreach** - Connecting with the right strategic and financial buyers
• **Due Diligence** - Managing the buyer review process
• **Negotiation & Closing** - Securing the best terms and completing the transaction

What industry is your business in?`,
        actions: [
          { label: 'Technology/Software', action: 'industry_tech' },
          { label: 'Manufacturing', action: 'industry_manufacturing' },
          { label: 'Healthcare/Services', action: 'industry_healthcare' },
          { label: 'Other Industry', action: 'industry_other' }
        ]
      },
      
      explain_approach: {
        content: `Our approach is built on three key principles:

**🎯 Personalized Strategy**
Every business is unique. We develop a customized strategy based on your specific situation, goals, and market dynamics.

**⚡ Efficient Process**
We've streamlined the traditional M&A process using modern methods, reducing timeline by 40% while maintaining quality.

**🤝 Expert Guidance**
You'll work with experienced advisors who understand your industry and have successfully completed hundreds of transactions.

**What makes us different:**
• Deep industry expertise across multiple sectors
• Extensive buyer network of strategic and financial acquirers
• Proven track record with 95%+ successful completion rate
• Transparent communication throughout the entire process

Ready to see how this applies to your business?`,
        actions: [
          { label: 'Start Assessment', action: 'start_process' },
          { label: 'Schedule Consultation', action: 'schedule_call' }
        ]
      },

      show_success: {
        content: `Here are some recent success stories:

**TechFlow Solutions** - Software Company
• Industry: SaaS Platform
• Result: 8.5x revenue multiple, closed in 4 months
• Outcome: "The process was seamless and the result exceeded our expectations"

**GreenLeaf Manufacturing** - Industrial Company  
• Industry: Sustainable Manufacturing
• Result: 12x EBITDA multiple, strategic acquisition
• Outcome: "Found the perfect buyer who valued our mission and team"

**HealthTech Innovations** - Healthcare Technology
• Industry: Medical Devices
• Result: Premium valuation, retained management team
• Outcome: "Couldn't have asked for a better partner or outcome"

**Key Success Factors:**
• Thorough preparation and positioning
• Comprehensive buyer outreach
• Expert negotiation and deal management
• Focus on maximizing value, not just price

Would you like to explore what's possible for your business?`,
        actions: [
          { label: 'Start My Assessment', action: 'start_process' },
          { label: 'Learn More', action: 'explain_approach' }
        ]
      },

      industry_tech: {
        content: `Perfect! Technology companies are in high demand right now.

**Current Market Dynamics:**
• Strong buyer appetite for tech companies
• Premium valuations for profitable, growing businesses
• Strategic buyers seeking innovation and market expansion
• Average transaction timeline: 4-5 months

**Key Value Drivers We'll Focus On:**
• Recurring revenue and customer retention
• Scalability and growth potential  
• Competitive differentiation
• Management team and culture

**Next Steps:**
I'd like to understand more about your business to provide personalized insights.

What's your approximate annual revenue range?`,
        actions: [
          { label: '$1M - $5M', action: 'revenue_1_5m' },
          { label: '$5M - $15M', action: 'revenue_5_15m' },
          { label: '$15M+', action: 'revenue_15m_plus' },
          { label: 'Prefer not to say', action: 'revenue_private' }
        ]
      },

      revenue_5_15m: {
        content: `Excellent positioning! Companies in the $5M-$15M range are highly attractive to both strategic and financial buyers.

**What This Means for You:**
• Multiple buyer types interested (strategic acquirers, private equity)
• Valuation multiples typically range from 4-10x revenue depending on growth and profitability
• Strong negotiating position in current market
• Timeline typically 4-6 months from start to close

**Our Recommended Approach:**
1. **Preparation Phase** (4-6 weeks) - Optimize your business presentation and financials
2. **Market Outreach** (6-8 weeks) - Connect with qualified buyers in your space  
3. **Due Diligence** (4-6 weeks) - Manage buyer review process
4. **Negotiation & Closing** (2-4 weeks) - Secure optimal terms

**Immediate Next Steps:**
We'll conduct a comprehensive business assessment to identify your key value drivers and optimal positioning strategy.

Ready to move forward with a detailed evaluation?`,
        actions: [
          { label: 'Yes, Let\'s Begin', action: 'begin_assessment' },
          { label: 'Schedule Call First', action: 'schedule_call' },
          { label: 'Learn More', action: 'explain_approach' }
        ]
      },

      begin_assessment: {
        content: `🚀 **Assessment Phase Initiated**

Great! I'm now preparing your comprehensive business assessment.

**What We're Analyzing:**
• Financial performance and trends
• Market position and competitive advantages
• Growth opportunities and scalability
• Potential buyer universe and fit
• Optimal valuation approach and timing

**Timeline:** 3-5 business days for initial assessment

**What Happens Next:**
1. You'll receive a detailed assessment report
2. We'll schedule a strategy session to review findings
3. If you decide to proceed, we'll begin preparation phase
4. Throughout the process, I'll be here to answer questions and provide updates

**Your Dedicated Team:**
You'll work directly with senior advisors who specialize in your industry and transaction size.

I'll keep you updated on our progress. In the meantime, is there anything specific you'd like me to focus on in the assessment?`,
        actions: [
          { label: 'Focus on Valuation', action: 'focus_valuation' },
          { label: 'Focus on Buyers', action: 'focus_buyers' },
          { label: 'Comprehensive Review', action: 'comprehensive' },
          { label: 'Schedule Strategy Call', action: 'schedule_call' }
        ]
      }
    }

    // Simple default response
    const defaultResponse = {
      content: `I understand you're interested in exploring your options. Let me provide you with relevant information about our M&A process.

Our streamlined approach helps business owners achieve optimal outcomes while reducing the typical timeline by 40%.

How would you like to proceed?`,
      actions: [
        { label: 'Start Assessment', action: 'start_process' },
        { label: 'Learn Our Approach', action: 'explain_approach' },
        { label: 'Schedule Consultation', action: 'schedule_call' }
      ]
    }

    const response = action ? responses[action] || defaultResponse : defaultResponse

    return {
      id: Date.now().toString(),
      type: 'agent',
      content: response.content,
      timestamp: new Date(),
      actions: response.actions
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

    // Simulate AI processing time
    setTimeout(() => {
      const aiResponse = generateResponse(inputValue)
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1200 + Math.random() * 800)
  }

  const handleActionClick = (action: string) => {
    const systemMessage: Message = {
      id: Date.now().toString(),
      type: 'system',
      content: `Selected: ${action.replace('_', ' ')}`,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, systemMessage])
    
    setIsTyping(true)
    setTimeout(() => {
      const aiResponse = generateResponse('', action)
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000)

    onActionClick?.(action)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <Card className="h-[700px] flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          ARIA - Your M&A Advisor
          <div className="ml-auto flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-500">Online</span>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] ${message.type === 'system' ? 'w-full' : ''}`}>
                {message.type === 'system' ? (
                  <div className="text-center">
                    <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                      {message.content}
                    </span>
                  </div>
                ) : (
                  <div className={`flex items-start gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    }`}>
                      {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    
                    <div className={`rounded-lg p-4 ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-50 text-gray-900 border'
                    }`}>
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {message.content}
                      </div>
                      
                      {/* Action Buttons */}
                      {message.actions && message.actions.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {message.actions.map((action, index) => (
                            <Button
                              key={index}
                              size="sm"
                              variant={action.variant || 'default'}
                              onClick={() => handleActionClick(action.action)}
                              className={action.variant === 'outline' ? 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50' : ''}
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
              <div className="max-w-[85%]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-gray-50 text-gray-900 rounded-lg p-4 border">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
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
        <div className="border-t p-4 bg-gray-50">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about the M&A process, timeline, or your specific situation..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              disabled={isTyping}
            />
            <Button 
              onClick={handleSendMessage} 
              disabled={!inputValue.trim() || isTyping}
              size="sm"
              className="px-4"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
