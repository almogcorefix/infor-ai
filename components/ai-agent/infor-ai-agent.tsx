'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, Send, User, Bot, Loader2, TrendingUp, FileText, Users, Database } from 'lucide-react'
import { inforMAWorkflow, inforDataSources, inforAICapabilities } from '@/lib/infor-workflow-data'

interface Message {
  id: string
  type: 'user' | 'agent' | 'system' | 'workflow'
  content: string
  timestamp: Date
  workflowStep?: string
  tools?: string[]
  actions?: Array<{
    label: string
    action: string
    variant?: 'default' | 'outline'
  }>
}

interface INFORAIAgentProps {
  onActionClick?: (action: string) => void
  clientProfile?: any
}

export default function INFORAIAgent({ onActionClick, clientProfile }: INFORAIAgentProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [currentWorkflowStep, setCurrentWorkflowStep] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    // Initial INFOR-specific welcome message
    setMessages([{
      id: '1',
      type: 'agent',
      content: `Hello! I'm ARIA, your AI M&A advisor powered by INFOR's proven investment banking methodology. I'll guide you through our comprehensive sell-side M&A process, leveraging our integrated tech stack including Capital IQ Pro, Bloomberg, and PitchBook. 

Based on your business profile, I can help you navigate our 7-phase M&A process that typically takes 4-8 months from initial assessment to closing. Ready to begin your M&A journey?`,
      timestamp: new Date(),
      actions: [
        { label: 'Start M&A Assessment', action: 'start_ma_process' },
        { label: 'Learn About Our Process', action: 'explain_process' },
        { label: 'View Tech Stack', action: 'show_tech_stack', variant: 'outline' }
      ]
    }])
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateINFORResponse = (userMessage: string, action?: string): Message => {
    const currentStep = inforMAWorkflow[currentWorkflowStep]
    
    // INFOR-specific responses based on their actual workflow
    const responses: { [key: string]: any } = {
      start_ma_process: {
        content: `Excellent! Let's begin with our Initial Business Assessment phase. I'll leverage our Capital IQ Pro and PitchBook databases to analyze your company profile.

**Phase 1: Initial Business Assessment (1-2 days)**
- Industry analysis using IBISWorld and Gartner research
- Comparable company identification via Capital IQ Pro
- Preliminary valuation range using Bloomberg market data
- M&A readiness evaluation

I'll need some key information about your business to get started. What industry sector best describes your company?`,
        workflowStep: 'initial_assessment',
        tools: ['Capital IQ Pro', 'PitchBook', 'Bloomberg', 'ChatGPT Team'],
        actions: [
          { label: 'Technology/Software', action: 'industry_tech' },
          { label: 'Manufacturing', action: 'industry_manufacturing' },
          { label: 'Healthcare/Life Sciences', action: 'industry_healthcare' },
          { label: 'Financial Services', action: 'industry_financial' }
        ]
      },
      
      explain_process: {
        content: `Our proven M&A process follows INFOR's 7-phase methodology, refined through years of successful transactions:

**🔍 Phase 1: Initial Assessment** (1-2 days)
Using Capital IQ Pro, Bloomberg, and industry research tools

**📊 Phase 2: Market Research** (3-5 days) 
Leveraging IBISWorld, Gartner, and Merger Market data

**💰 Phase 3: Financial Analysis** (5-7 days)
Excel modeling with Macabacus integration

**📋 Phase 4: CIM Development** (7-10 days)
PowerPoint creation using UpSlide and ChatGPT Team

**🎯 Phase 5: Buyer Identification** (3-5 days)
Apollo.io and Hunter.io for strategic outreach

**🔒 Phase 6: Data Room Setup** (2-3 days)
FIRMEX secure document hosting

**⚖️ Phase 7: Process Management** (4-8 weeks)
End-to-end transaction coordination

Each phase includes AI-enhanced automation to reduce timeline by 30-40% compared to traditional processes.`,
        actions: [
          { label: 'Start Assessment', action: 'start_ma_process' },
          { label: 'See AI Enhancements', action: 'show_ai_features' }
        ]
      },

      show_tech_stack: {
        content: `INFOR's integrated technology stack powers our AI-enhanced M&A process:

**📊 Core Data Providers:**
• Bloomberg Terminal - Market data, commodities, league tables
• Capital IQ Pro - Financial data, equity research, screening
• PitchBook & Crunchbase - Private company intelligence
• Merger Market - Precedent transaction analysis

**🔧 Analysis & Modeling:**
• Excel + Macabacus - Financial modeling and charts
• UpSlide - Advanced PowerPoint integration
• ChatGPT Team - Research and language refinement

**🎯 Business Development:**
• Apollo.io & Hunter.io - Contact sourcing
• FIRMEX - Secure data room hosting
• Robin AI - Legal document review

**🤖 AI Enhancements:**
All tools are enhanced with AI automation for faster, more accurate results.`,
        actions: [
          { label: 'Start Using These Tools', action: 'start_ma_process' },
          { label: 'See AI Capabilities', action: 'show_ai_features' }
        ]
      },

      industry_tech: {
        content: `Perfect! Technology/Software is one of our strongest sectors. I'm now pulling data from our integrated systems:

**🔍 Capital IQ Pro Analysis:**
- Identifying 50+ comparable SaaS companies
- Current market multiples: 4.2x Revenue, 18.5x EBITDA
- Recent transaction activity shows strong buyer interest

**📈 Market Intelligence (via PitchBook):**
- Software M&A volume up 23% YoY
- Strategic buyers actively seeking growth-stage SaaS
- Average time to close: 4.2 months

**🎯 Next Steps:**
I'll now initiate our Market Research phase using IBISWorld and Gartner data to position your company optimally.

What's your current annual recurring revenue (ARR)?`,
        workflowStep: 'market_research',
        tools: ['Capital IQ Pro', 'PitchBook', 'IBISWorld', 'Gartner'],
        actions: [
          { label: '$1M - $5M ARR', action: 'arr_1_5m' },
          { label: '$5M - $15M ARR', action: 'arr_5_15m' },
          { label: '$15M+ ARR', action: 'arr_15m_plus' }
        ]
      },

      arr_5_15m: {
        content: `Excellent positioning! $5M-$15M ARR puts you in the sweet spot for strategic acquisitions. 

**🎯 INFOR Market Analysis:**
- Target buyer universe: 200+ strategic acquirers identified via Capital IQ Pro
- Valuation range: 6-12x ARR based on Merger Market precedents
- Optimal timing: Current market conditions favor sellers

**📊 AI-Enhanced Due Diligence Prep:**
I'm now using our ChatGPT Team integration to prepare your due diligence materials:

✅ Financial model optimization (Excel + Macabacus)
✅ CIM outline generation (PowerPoint + UpSlide)  
✅ Buyer outreach strategy (Apollo.io integration)
✅ Data room structure (FIRMEX setup)

**Next Phase: Financial Analysis & Modeling**
Timeline: 5-7 days with AI acceleration

Ready to proceed with detailed financial modeling?`,
        workflowStep: 'financial_analysis',
        tools: ['Excel', 'Macabacus', 'Capital IQ Pro', 'Bloomberg'],
        actions: [
          { label: 'Begin Financial Modeling', action: 'start_financial_model' },
          { label: 'Review Buyer Universe', action: 'show_buyers' },
          { label: 'Schedule Strategy Call', action: 'schedule_call' }
        ]
      },

      start_financial_model: {
        content: `🚀 **Financial Modeling Phase Initiated**

I'm now leveraging INFOR's advanced modeling capabilities:

**📊 AI-Enhanced Model Building:**
• Excel base model with Macabacus integration
• Live data feeds from Capital IQ Pro and Bloomberg
• Automated scenario analysis and sensitivity testing
• Quality of earnings review preparation

**🔍 Current Progress:**
✅ Historical financials normalized (3 years)
✅ Revenue projections with AI validation
⏳ EBITDA bridge analysis in progress
⏳ Working capital optimization review
⏳ Valuation multiples analysis (comparable companies)

**📈 Preliminary Insights:**
Based on your SaaS metrics and market comparables, initial valuation range suggests strong value creation opportunity.

**Estimated Completion:** 5-7 days
**Next Milestone:** CIM Development Phase

Would you like me to schedule a review call to discuss the preliminary findings?`,
        workflowStep: 'cim_creation',
        tools: ['Excel', 'Macabacus', 'Capital IQ Pro', 'Bloomberg'],
        actions: [
          { label: 'Schedule Model Review', action: 'schedule_model_review' },
          { label: 'Continue to CIM Phase', action: 'start_cim_creation' },
          { label: 'View Valuation Range', action: 'show_valuation' }
        ]
      }
    }

    // Default response if no specific action match
    const defaultResponse = {
      content: `I understand you're interested in our M&A process. Let me provide you with relevant information based on INFOR's proven methodology.

Our AI-enhanced approach leverages ${inforDataSources.length} integrated data sources and reduces traditional M&A timelines by 30-40% while maintaining the highest quality standards.

Current workflow step: **${currentStep.title}**
Estimated timeframe: ${currentStep.timeframe}
Key tools: ${currentStep.tools.join(', ')}

How would you like to proceed?`,
      actions: [
        { label: 'Continue Current Phase', action: 'continue_phase' },
        { label: 'Schedule Consultation', action: 'schedule_consultation' },
        { label: 'Learn More', action: 'explain_process' }
      ]
    }

    const response = action ? responses[action] || defaultResponse : defaultResponse

    return {
      id: Date.now().toString(),
      type: 'agent',
      content: response.content,
      timestamp: new Date(),
      workflowStep: response.workflowStep,
      tools: response.tools,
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
      const aiResponse = generateINFORResponse(inputValue)
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500 + Math.random() * 1000)
  }

  const handleActionClick = (action: string) => {
    const systemMessage: Message = {
      id: Date.now().toString(),
      type: 'system',
      content: `Action: ${action.replace('_', ' ')}`,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, systemMessage])
    
    setIsTyping(true)
    setTimeout(() => {
      const aiResponse = generateINFORResponse('', action)
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
      
      // Update workflow step if applicable
      if (aiResponse.workflowStep) {
        const stepIndex = inforMAWorkflow.findIndex(step => step.id === aiResponse.workflowStep)
        if (stepIndex !== -1) {
          setCurrentWorkflowStep(stepIndex)
        }
      }
    }, 1200)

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
          ARIA - INFOR M&A AI Advisor
          <div className="ml-auto flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-500">Powered by INFOR Tech Stack</span>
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
                      
                      {/* Workflow Step Indicator */}
                      {message.workflowStep && (
                        <div className="mt-3 p-2 bg-blue-50 rounded border-l-4 border-blue-400">
                          <div className="flex items-center gap-2 text-xs text-blue-700">
                            <TrendingUp className="w-3 h-3" />
                            <span className="font-medium">
                              Phase {currentWorkflowStep + 1}: {inforMAWorkflow[currentWorkflowStep]?.title}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Tools Used */}
                      {message.tools && message.tools.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {message.tools.map((tool, index) => (
                            <span key={index} className="inline-flex items-center gap-1 px-2 py-1 bg-white rounded text-xs text-gray-600 border">
                              <Database className="w-3 h-3" />
                              {tool}
                            </span>
                          ))}
                        </div>
                      )}
                      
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
                      <span className="text-sm">ARIA is analyzing with INFOR's tech stack...</span>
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
              placeholder="Ask about INFOR's M&A process, timeline, or next steps..."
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
          <div className="mt-2 text-xs text-gray-500 text-center">
            Powered by INFOR's integrated M&A technology stack
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
