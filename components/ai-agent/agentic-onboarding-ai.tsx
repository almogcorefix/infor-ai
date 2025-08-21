'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Brain, Send, User, Bot, Loader2, Globe, DollarSign, TrendingUp, Users, Zap, Target, Award, Lightbulb } from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'agent' | 'system' | 'analysis'
  content: string
  timestamp: Date
  actions?: Array<{
    label: string
    action: string
    variant?: 'default' | 'outline'
  }>
  inputType?: 'text' | 'url' | 'number' | 'select'
  inputPlaceholder?: string
  selectOptions?: string[]
  analysisData?: any
}

interface BusinessProfile {
  website?: string
  industry?: string
  businessModel?: string
  revenue?: number
  employees?: number
  growthRate?: number
  profitability?: string
  keyMetrics?: any
  aiInsights?: string[]
  valuationRange?: { min: number; max: number }
  buyerTypes?: string[]
  competitiveAdvantages?: string[]
}

interface AgenticOnboardingAIProps {
  onProfileUpdate?: (profile: BusinessProfile) => void
  onActionClick?: (action: string) => void
}

export default function AgenticOnboardingAI({ onProfileUpdate, onActionClick }: AgenticOnboardingAIProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>({})
  const [currentStep, setCurrentStep] = useState('welcome')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    // Agentic welcome message
    setMessages([{
      id: '1',
      type: 'agent',
      content: `🚀 **Welcome to ARIA's Intelligent M&A Assessment!**

I'm your AI M&A advisor, and I'm going to build a comprehensive profile of your business using advanced analysis techniques. This isn't just a form - I'll intelligently analyze your business model, competitive position, and market dynamics to provide personalized insights.

**Here's how my agentic process works:**
• I'll analyze your website to understand your business model
• Extract key insights about your industry and competitive landscape  
• Assess your financial metrics and growth trajectory
• Build a dynamic valuation model based on your specific situation
• Identify optimal buyer types and positioning strategy

Ready to experience truly intelligent M&A advisory? Let's start with your website - I'll analyze it in real-time to understand your business! 🧠`,
      timestamp: new Date(),
      actions: [
        { label: 'Start Intelligent Analysis', action: 'start_website_analysis' },
        { label: 'Learn About My Process', action: 'explain_agentic_process' }
      ]
    }])
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    onProfileUpdate?.(businessProfile)
  }, [businessProfile, onProfileUpdate])

  const analyzeWebsite = async (url: string) => {
    // Simulate AI website analysis
    const analyses = {
      'techflow.com': {
        industry: 'SaaS/Software',
        businessModel: 'B2B SaaS Platform',
        keyFeatures: ['Project Management', 'Team Collaboration', 'Analytics Dashboard'],
        targetMarket: 'Mid-market enterprises (100-1000 employees)',
        competitiveAdvantages: ['AI-powered insights', 'Seamless integrations', 'Enterprise security'],
        marketSize: '$12B TAM',
        competitors: ['Asana', 'Monday.com', 'Notion'],
        techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
        revenueModel: 'Subscription-based (monthly/annual)',
        estimatedARR: '$2-5M based on feature set and market positioning'
      },
      'default': {
        industry: 'Technology/Software',
        businessModel: 'B2B Software Solution',
        keyFeatures: ['Core platform functionality', 'User management', 'Analytics'],
        targetMarket: 'Small to medium businesses',
        competitiveAdvantages: ['User-friendly interface', 'Competitive pricing', 'Strong support'],
        marketSize: '$5B+ addressable market',
        competitors: ['Industry leaders in the space'],
        techStack: ['Modern web technologies', 'Cloud infrastructure'],
        revenueModel: 'Subscription or license-based',
        estimatedARR: '$1-10M based on market presence'
      }
    }

    const domain = url.replace(/https?:\/\//, '').replace(/www\./, '').split('/')[0]
    return analyses[domain as keyof typeof analyses] || analyses.default
  }

  const generateFinancialInsights = (profile: BusinessProfile) => {
    const insights = []
    
    if (profile.revenue && profile.revenue > 5000000) {
      insights.push("🎯 **Premium Valuation Tier**: Your revenue puts you in the sweet spot for strategic acquisitions")
    }
    
    if (profile.growthRate && profile.growthRate > 30) {
      insights.push("🚀 **High-Growth Premium**: Your growth rate commands premium multiples from buyers")
    }
    
    if (profile.industry === 'SaaS/Software') {
      insights.push("💎 **SaaS Advantage**: Software companies are seeing 6-12x revenue multiples in current market")
    }
    
    if (profile.employees && profile.employees < 50) {
      insights.push("⚡ **Efficient Operations**: Your lean team structure is attractive to acquirers focused on margins")
    }

    return insights
  }

  const calculateValuationRange = (profile: BusinessProfile) => {
    if (!profile.revenue) return undefined

    let baseMultiple = 3
    
    // Industry adjustments
    if (profile.industry === 'SaaS/Software') baseMultiple = 6
    if (profile.industry === 'Healthcare/Life Sciences') baseMultiple = 4
    if (profile.industry === 'Manufacturing') baseMultiple = 2.5
    
    // Growth adjustments
    if (profile.growthRate && profile.growthRate > 50) baseMultiple *= 1.5
    else if (profile.growthRate && profile.growthRate > 25) baseMultiple *= 1.2
    
    // Profitability adjustments
    if (profile.profitability === 'highly_profitable') baseMultiple *= 1.3
    else if (profile.profitability === 'break_even') baseMultiple *= 0.9
    
    const minValuation = profile.revenue * baseMultiple * 0.8
    const maxValuation = profile.revenue * baseMultiple * 1.4
    
    return { min: minValuation, max: maxValuation }
  }

  const identifyBuyerTypes = (profile: BusinessProfile) => {
    const buyers = []
    
    if (profile.industry === 'SaaS/Software') {
      buyers.push('Strategic Tech Acquirers', 'Private Equity (SaaS-focused)', 'Enterprise Software Companies')
    }
    
    if (profile.revenue && profile.revenue > 10000000) {
      buyers.push('Large Corporate Acquirers', 'Growth Equity Firms')
    }
    
    if (profile.growthRate && profile.growthRate > 40) {
      buyers.push('High-Growth Focused PE', 'Strategic Growth Buyers')
    }
    
    return buyers.length > 0 ? buyers : ['Strategic Industry Players', 'Financial Buyers', 'Growth-Focused Acquirers']
  }

  const generateResponse = (userMessage: string, action?: string): Message => {
    const responses: { [key: string]: any } = {
      start_website_analysis: {
        content: `🌐 **Let's Analyze Your Business Website**

I'll perform an intelligent analysis of your website to understand:
• Business model and value proposition
• Target market and customer segments  
• Competitive positioning and advantages
• Technology stack and scalability
• Revenue model and growth indicators

Please provide your company website URL:`,
        inputType: 'url',
        inputPlaceholder: 'https://yourcompany.com',
        actions: [
          { label: 'Analyze Website', action: 'analyze_website_url' }
        ]
      },

      explain_agentic_process: {
        content: `🧠 **My Agentic AI Process Explained**

Unlike traditional forms, I use advanced AI techniques to:

**🔍 Website Intelligence**
• Parse your website content and structure
• Identify business model and value drivers
• Analyze competitive landscape and positioning
• Extract technology and scalability insights

**📊 Financial Analysis Engine**
• Build dynamic valuation models based on your metrics
• Compare against industry benchmarks and multiples
• Identify growth drivers and optimization opportunities
• Predict buyer interest and optimal timing

**🎯 Strategic Recommendations**
• Match you with ideal buyer types based on your profile
• Suggest positioning strategies to maximize value
• Identify potential deal structures and terms
• Provide market timing and competitive insights

**🚀 Continuous Learning**
• Adapt recommendations based on your responses
• Refine analysis as we gather more data points
• Provide increasingly personalized insights

Ready to experience this intelligent analysis?`,
        actions: [
          { label: 'Start Website Analysis', action: 'start_website_analysis' },
          { label: 'Skip to Financial Metrics', action: 'collect_financial_metrics' }
        ]
      },

      analyze_website_url: {
        content: `🔍 **Analyzing Your Website...**

*AI Analysis in Progress*`,
        type: 'analysis'
      },

      collect_financial_metrics: {
        content: `💰 **Financial Metrics Collection**

Now I need some key financial metrics to build your valuation model. Don't worry - this information is kept confidential and helps me provide more accurate insights.

What's your approximate annual revenue?`,
        inputType: 'select',
        selectOptions: ['Under $1M', '$1M - $3M', '$3M - $10M', '$10M - $25M', '$25M+', 'Prefer not to disclose'],
        actions: [
          { label: 'Continue Analysis', action: 'process_revenue' }
        ]
      },

      collect_growth_metrics: {
        content: `📈 **Growth Trajectory Analysis**

Excellent! Now let's understand your growth dynamics.

What's your approximate year-over-year growth rate?`,
        inputType: 'select',
        selectOptions: ['0-10%', '10-25%', '25-50%', '50-100%', '100%+', 'Declining', 'Variable/Seasonal'],
        actions: [
          { label: 'Analyze Growth', action: 'process_growth' }
        ]
      },

      collect_team_metrics: {
        content: `👥 **Team & Operations Analysis**

Understanding your team size helps me assess operational efficiency and scalability.

How many full-time employees do you have?`,
        inputType: 'select',
        selectOptions: ['1-5', '6-15', '16-50', '51-100', '100-250', '250+'],
        actions: [
          { label: 'Complete Analysis', action: 'generate_comprehensive_analysis' }
        ]
      }
    }

    const response = action ? responses[action] : undefined
    
    return {
      id: Date.now().toString(),
      type: action === 'analyze_website_url' ? 'analysis' : 'agent',
      content: response?.content || `I understand you're interested in "${userMessage}". Let me provide you with intelligent insights based on what we've discussed so far.`,
      timestamp: new Date(),
      inputType: response?.inputType,
      inputPlaceholder: response?.inputPlaceholder,
      selectOptions: response?.selectOptions,
      actions: response?.actions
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
    
    // Process the input based on current step
    if (currentStep === 'website_analysis') {
      processWebsiteAnalysis(inputValue)
    } else if (currentStep === 'revenue_collection') {
      processRevenueInput(inputValue)
    } else if (currentStep === 'growth_collection') {
      processGrowthInput(inputValue)
    } else if (currentStep === 'team_collection') {
      processTeamInput(inputValue)
    }
    
    setInputValue('')
  }

  const processWebsiteAnalysis = async (url: string) => {
    setIsTyping(true)
    
    // Simulate AI analysis delay
    setTimeout(async () => {
      const analysis = await analyzeWebsite(url)
      
      const updatedProfile = {
        ...businessProfile,
        website: url,
        industry: analysis.industry,
        businessModel: analysis.businessModel,
        competitiveAdvantages: analysis.competitiveAdvantages
      }
      
      setBusinessProfile(updatedProfile)
      
      const analysisMessage: Message = {
        id: Date.now().toString(),
        type: 'analysis',
        content: `🎉 **Website Analysis Complete!**

**🏢 Business Intelligence Extracted:**
• **Industry**: ${analysis.industry}
• **Business Model**: ${analysis.businessModel}
• **Target Market**: ${analysis.targetMarket}
• **Key Features**: ${analysis.keyFeatures.join(', ')}

**🎯 Competitive Analysis:**
• **Main Competitors**: ${analysis.competitors.join(', ')}
• **Competitive Advantages**: ${analysis.competitiveAdvantages.join(', ')}
• **Market Size**: ${analysis.marketSize}

**💡 AI Insights:**
• **Revenue Model**: ${analysis.revenueModel}
• **Tech Stack**: ${analysis.techStack.join(', ')}
• **Estimated ARR**: ${analysis.estimatedARR}

**🚀 Next Step**: Let's gather your financial metrics to build a precise valuation model!`,
        timestamp: new Date(),
        analysisData: analysis,
        actions: [
          { label: 'Continue to Financial Metrics', action: 'collect_financial_metrics' }
        ]
      }
      
      setMessages(prev => [...prev, analysisMessage])
      setCurrentStep('financial_metrics')
      setIsTyping(false)
    }, 3000)
  }

  const processRevenueInput = (revenue: string) => {
    const revenueMap: { [key: string]: number } = {
      'Under $1M': 500000,
      '$1M - $3M': 2000000,
      '$3M - $10M': 6500000,
      '$10M - $25M': 17500000,
      '$25M+': 35000000
    }
    
    const updatedProfile = {
      ...businessProfile,
      revenue: revenueMap[revenue] || 0
    }
    
    setBusinessProfile(updatedProfile)
    setCurrentStep('growth_collection')
    
    setIsTyping(true)
    setTimeout(() => {
      const response = generateResponse('', 'collect_growth_metrics')
      setMessages(prev => [...prev, response])
      setIsTyping(false)
    }, 1000)
  }

  const processGrowthInput = (growth: string) => {
    const growthMap: { [key: string]: number } = {
      '0-10%': 5,
      '10-25%': 17.5,
      '25-50%': 37.5,
      '50-100%': 75,
      '100%+': 150,
      'Declining': -10,
      'Variable/Seasonal': 15
    }
    
    const updatedProfile = {
      ...businessProfile,
      growthRate: growthMap[growth] || 0
    }
    
    setBusinessProfile(updatedProfile)
    setCurrentStep('team_collection')
    
    setIsTyping(true)
    setTimeout(() => {
      const response = generateResponse('', 'collect_team_metrics')
      setMessages(prev => [...prev, response])
      setIsTyping(false)
    }, 1000)
  }

  const processTeamInput = (teamSize: string) => {
    const teamMap: { [key: string]: number } = {
      '1-5': 3,
      '6-15': 10,
      '16-50': 33,
      '51-100': 75,
      '100-250': 175,
      '250+': 400
    }
    
    const updatedProfile = {
      ...businessProfile,
      employees: teamMap[teamSize] || 0
    }
    
    setBusinessProfile(updatedProfile)
    
    // Generate comprehensive analysis
    generateComprehensiveAnalysis(updatedProfile)
  }

  const generateComprehensiveAnalysis = (profile: BusinessProfile) => {
    setIsTyping(true)
    
    setTimeout(() => {
      const insights = generateFinancialInsights(profile)
      const valuationRange = calculateValuationRange(profile)
      const buyerTypes = identifyBuyerTypes(profile)
      
      const finalProfile = {
        ...profile,
        aiInsights: insights,
        valuationRange,
        buyerTypes
      }
      
      setBusinessProfile(finalProfile)
      
      const comprehensiveAnalysis: Message = {
        id: Date.now().toString(),
        type: 'analysis',
        content: `🎯 **Comprehensive AI Analysis Complete!**

**💎 Valuation Analysis:**
${valuationRange ? `• **Estimated Range**: $${(valuationRange.min/1000000).toFixed(1)}M - $${(valuationRange.max/1000000).toFixed(1)}M` : '• Custom valuation analysis required'}
• **Multiple**: ${profile.industry === 'SaaS/Software' ? '6-12x Revenue' : '3-8x Revenue'}
• **Market Position**: ${profile.revenue && profile.revenue > 10000000 ? 'Premium tier' : 'Growth stage'}

**🎯 Strategic Buyer Analysis:**
${buyerTypes.map(buyer => `• ${buyer}`).join('\n')}

**🚀 AI-Generated Insights:**
${insights.map(insight => insight).join('\n')}

**📊 Key Success Factors:**
• **Market Timing**: Current M&A market favors ${profile.industry} companies
• **Growth Trajectory**: ${profile.growthRate && profile.growthRate > 25 ? 'Strong growth commands premium' : 'Stable growth provides predictability'}
• **Team Efficiency**: ${profile.employees && profile.revenue ? `$${Math.round((profile.revenue/profile.employees)/1000)}K revenue per employee` : 'Efficient operations'}

**🎉 Ready for Next Steps:**
Your business profile shows strong M&A potential. I recommend proceeding with our structured process to maximize your outcome!`,
        timestamp: new Date(),
        actions: [
          { label: 'Start M&A Process', action: 'begin_ma_process' },
          { label: 'Refine Analysis', action: 'refine_analysis' },
          { label: 'Schedule Strategy Call', action: 'schedule_call' }
        ]
      }
      
      setMessages(prev => [...prev, comprehensiveAnalysis])
      setIsTyping(false)
    }, 4000)
  }

  const handleActionClick = (action: string) => {
    if (action === 'analyze_website_url' && inputValue) {
      setCurrentStep('website_analysis')
      processWebsiteAnalysis(inputValue)
      setInputValue('')
      return
    }
    
    const systemMessage: Message = {
      id: Date.now().toString(),
      type: 'system',
      content: `Action: ${action.replace(/_/g, ' ')}`,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, systemMessage])
    
    setIsTyping(true)
    setTimeout(() => {
      const aiResponse = generateResponse('', action)
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
      
      if (action === 'start_website_analysis') {
        setCurrentStep('website_input')
      } else if (action === 'collect_financial_metrics') {
        setCurrentStep('revenue_collection')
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

  const handleSelectOption = (option: string) => {
    setInputValue(option)
    
    if (currentStep === 'revenue_collection') {
      processRevenueInput(option)
    } else if (currentStep === 'growth_collection') {
      processGrowthInput(option)
    } else if (currentStep === 'team_collection') {
      processTeamInput(option)
    }
  }

  const currentMessage = messages[messages.length - 1]

  return (
    <Card className="h-[700px] flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center animate-pulse">
            <Brain className="w-4 h-4 text-white" />
          </div>
          ARIA - Agentic AI M&A Advisor
          <div className="ml-auto flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500 animate-pulse" />
            <span className="text-xs text-gray-500">AI Analysis Active</span>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[90%] ${message.type === 'system' ? 'w-full' : ''}`}>
                {message.type === 'system' ? (
                  <div className="text-center">
                    <span className="text-xs bg-purple-100 text-purple-600 px-3 py-1 rounded-full">
                      {message.content}
                    </span>
                  </div>
                ) : (
                  <div className={`flex items-start gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : message.type === 'analysis'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white animate-pulse'
                        : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                    }`}>
                      {message.type === 'user' ? <User className="w-4 h-4" /> : 
                       message.type === 'analysis' ? <Lightbulb className="w-4 h-4" /> : 
                       <Bot className="w-4 h-4" />}
                    </div>
                    
                    <div className={`rounded-lg p-4 ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : message.type === 'analysis'
                        ? 'bg-gradient-to-r from-purple-50 to-pink-50 text-gray-900 border-2 border-purple-200'
                        : 'bg-gray-50 text-gray-900 border'
                    }`}>
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {message.content}
                      </div>
                      
                      {/* Select Options */}
                      {message.selectOptions && message.selectOptions.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          {message.selectOptions.map((option, index) => (
                            <Button
                              key={index}
                              size="sm"
                              variant="outline"
                              onClick={() => handleSelectOption(option)}
                              className="text-xs"
                            >
                              {option}
                            </Button>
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
                              className={`${action.variant === 'outline' ? 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50' : ''} ${
                                message.type === 'analysis' ? 'bg-purple-600 hover:bg-purple-700' : ''
                              }`}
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
              <div className="max-w-[90%]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white flex items-center justify-center flex-shrink-0 animate-pulse">
                    <Brain className="w-4 h-4" />
                  </div>
                  <div className="bg-gray-50 text-gray-900 rounded-lg p-4 border">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-purple-600" />
                      <span className="text-sm">ARIA is analyzing your data with advanced AI...</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        
        {/* Input Area */}
        <div className="border-t p-4 bg-gradient-to-r from-purple-50 to-blue-50">
          <div className="flex gap-2">
            <input
              type={currentMessage?.inputType || 'text'}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={currentMessage?.inputPlaceholder || "Ask me anything about your M&A process..."}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              disabled={isTyping}
            />
            <Button 
              onClick={handleSendMessage} 
              disabled={!inputValue.trim() || isTyping}
              size="sm"
              className="px-4 bg-purple-600 hover:bg-purple-700"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <div className="mt-2 text-xs text-gray-500 text-center">
            🧠 Powered by Agentic AI - Building your profile intelligently
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
