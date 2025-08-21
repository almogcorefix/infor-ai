'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { 
  Brain, 
  ArrowLeft, 
  ArrowRight,
  Globe,
  DollarSign,
  TrendingUp,
  Users,
  Lightbulb,
  CheckCircle,
  Loader2,
  Zap
} from 'lucide-react'

interface BusinessProfile {
  website?: string
  industry?: string
  businessModel?: string
  revenue?: number
  employees?: number
  growthRate?: number
  aiInsights?: string[]
  valuationRange?: { min: number; max: number }
  buyerTypes?: string[]
}

const steps = [
  {
    id: 'welcome',
    title: 'Welcome to ARIA',
    subtitle: 'INFOR\'s AI-Powered M&A Analysis',
    icon: Brain,
    color: 'infor-navy'
  },
  {
    id: 'website',
    title: 'Website Intelligence',
    subtitle: 'Powered by Hebbia-style document analysis',
    icon: Globe,
    color: 'infor-blue'
  },
  {
    id: 'financial',
    title: 'Financial Analysis',
    subtitle: 'Enhanced with Shortcut.ai capabilities',
    icon: DollarSign,
    color: 'infor-gold'
  },
  {
    id: 'growth',
    title: 'Market Intelligence',
    subtitle: 'Leveraging Capital IQ Pro & PitchBook',
    icon: TrendingUp,
    color: 'infor-dark-blue'
  },
  {
    id: 'team',
    title: 'Operational Analysis',
    subtitle: 'AI-driven efficiency assessment',
    icon: Users,
    color: 'infor-blue'
  },
  {
    id: 'insights',
    title: 'M&A Readiness Report',
    subtitle: 'Comprehensive exit strategy insights',
    icon: Lightbulb,
    color: 'infor-gold'
  }
]

export default function OnboardingPage() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>({})
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [inputValue, setInputValue] = useState('')

  const currentStep = steps[currentStepIndex]
  const isLastStep = currentStepIndex === steps.length - 1
  const isFirstStep = currentStepIndex === 0

  const nextStep = () => {
    if (!isLastStep) {
      setCurrentStepIndex(prev => prev + 1)
      setInputValue('')
    }
  }

  const prevStep = () => {
    if (!isFirstStep) {
      setCurrentStepIndex(prev => prev - 1)
    }
  }

  const handleWebsiteAnalysis = async () => {
    if (!inputValue.trim()) return
    
    setIsAnalyzing(true)
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockAnalysis = {
        website: inputValue,
        industry: 'SaaS/Software',
        businessModel: 'B2B SaaS Platform'
      }
      
      setBusinessProfile(prev => ({ ...prev, ...mockAnalysis }))
      setIsAnalyzing(false)
      nextStep()
    }, 3000)
  }

  const handleFinancialInput = (revenue: string) => {
    const revenueMap: { [key: string]: number } = {
      'Under $1M': 500000,
      '$1M - $5M': 2500000,
      '$5M - $15M': 10000000,
      '$15M+': 25000000
    }
    
    setBusinessProfile(prev => ({ 
      ...prev, 
      revenue: revenueMap[revenue] || 0 
    }))
    nextStep()
  }

  const handleGrowthInput = (growth: string) => {
    const growthMap: { [key: string]: number } = {
      '0-25%': 12.5,
      '25-50%': 37.5,
      '50-100%': 75,
      '100%+': 150
    }
    
    setBusinessProfile(prev => ({ 
      ...prev, 
      growthRate: growthMap[growth] || 0 
    }))
    nextStep()
  }

  const handleTeamInput = (teamSize: string) => {
    const teamMap: { [key: string]: number } = {
      '1-10': 5,
      '11-50': 30,
      '51-100': 75,
      '100+': 200
    }
    
    const employees = teamMap[teamSize] || 0
    
    // Generate final insights
    const insights = generateInsights({ ...businessProfile, employees })
    const valuationRange = calculateValuation({ ...businessProfile, employees })
    const buyerTypes = identifyBuyers({ ...businessProfile, employees })
    
    setBusinessProfile(prev => ({ 
      ...prev, 
      employees,
      aiInsights: insights,
      valuationRange,
      buyerTypes
    }))
    nextStep()
  }

  const generateInsights = (profile: BusinessProfile) => {
    const insights = []
    
    if (profile.revenue && profile.revenue > 5000000) {
      insights.push("🎯 Premium valuation tier - your revenue attracts strategic buyers")
    }
    
    if (profile.growthRate && profile.growthRate > 50) {
      insights.push("🚀 High-growth premium - expect 20-40% valuation boost")
    }
    
    if (profile.industry === 'SaaS/Software') {
      insights.push("💎 SaaS advantage - current market multiples at 6-12x revenue")
    }
    
    if (profile.employees && profile.revenue) {
      const revenuePerEmployee = profile.revenue / profile.employees
      if (revenuePerEmployee > 200000) {
        insights.push("⚡ Highly efficient operations - strong margin profile")
      }
    }
    
    return insights
  }

  const calculateValuation = (profile: BusinessProfile) => {
    if (!profile.revenue) return undefined
    
    let multiple = 4
    if (profile.industry === 'SaaS/Software') multiple = 7
    if (profile.growthRate && profile.growthRate > 50) multiple *= 1.4
    
    return {
      min: profile.revenue * multiple * 0.8,
      max: profile.revenue * multiple * 1.3
    }
  }

  const identifyBuyers = (profile: BusinessProfile) => {
    const buyers = []
    
    if (profile.industry === 'SaaS/Software') {
      buyers.push('Strategic Tech Acquirers', 'SaaS-focused PE Firms')
    }
    
    if (profile.revenue && profile.revenue > 10000000) {
      buyers.push('Large Corporate Buyers')
    }
    
    return buyers
  }

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`
    }
    return `$${(amount / 1000).toFixed(0)}K`
  }

  const renderStepContent = () => {
    switch (currentStep.id) {
      case 'welcome':
        return (
          <div className="text-center space-y-8">
            <div className="w-24 h-24 bg-infor-gradient rounded-full flex items-center justify-center mx-auto animate-pulse">
              <Brain className="w-12 h-12 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-infor-navy mb-4 font-infor">
                Welcome to ARIA's AI Analysis
              </h2>
              <p className="text-xl text-infor-gray max-w-2xl mx-auto font-infor">
                I'll analyze your business using INFOR's proven M&A methodology enhanced with cutting-edge AI tools like Hebbia, Rogo.ai, and Shortcut.ai to build a comprehensive exit strategy in just 5 minutes.
              </p>
            </div>
            <div className="bg-gradient-to-r from-infor-light-gray/30 to-infor-white p-8 rounded-xl border border-infor-light-gray">
              <h3 className="text-xl font-semibold text-infor-navy mb-6 font-infor">INFOR's AI-Enhanced M&A Analysis:</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-infor-blue rounded-full flex items-center justify-center">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-medium text-infor-navy font-infor block">Website Intelligence</span>
                    <span className="text-xs text-infor-gray">Hebbia-style document analysis</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-infor-gold rounded-full flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-medium text-infor-navy font-infor block">Financial Modeling</span>
                    <span className="text-xs text-infor-gray">Shortcut.ai Excel automation</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-infor-dark-blue rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-medium text-infor-navy font-infor block">Market Intelligence</span>
                    <span className="text-xs text-infor-gray">Capital IQ Pro & PitchBook</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-infor-blue rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-medium text-infor-navy font-infor block">M&A Readiness</span>
                    <span className="text-xs text-infor-gray">Rogo.ai strategic analysis</span>
                  </div>
                </div>
              </div>
            </div>
            <Button onClick={nextStep} size="lg" className="text-xl px-12 py-6 bg-infor-gradient hover:bg-infor-dark-blue text-white font-infor">
              <ArrowRight className="w-6 h-6 mr-3" />
              Start AI Analysis
            </Button>
          </div>
        )

      case 'website':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-infor-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Website Intelligence</h2>
              <p className="text-lg text-gray-600 max-w-xl mx-auto">
                Using Hebbia-style AI document analysis, I'll parse your website to understand your business model, competitive position, and M&A readiness - similar to how INFOR processes deal documents.
              </p>
              <div className="mt-4 flex justify-center">
                <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                  <span className="text-sm text-blue-700 font-medium">Powered by INFOR's AI Stack</span>
                </div>
              </div>
            </div>

            {!isAnalyzing ? (
              <div className="max-w-md mx-auto space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-3">
                    Enter your company website URL:
                  </label>
                  <Input
                    type="url"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="https://yourcompany.com"
                    className="text-lg p-4 h-14"
                  />
                </div>
                <Button 
                  onClick={handleWebsiteAnalysis}
                  disabled={!inputValue.trim()}
                  className="w-full text-lg py-4 h-14"
                  size="lg"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Analyze Website with AI
                </Button>
              </div>
            ) : (
              <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-infor-blue rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <Loader2 className="w-10 h-10 text-white animate-spin" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">AI Analysis in Progress...</h3>
                  <p className="text-lg text-gray-600">
                    Analyzing website structure, content, and business model
                  </p>
                </div>
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 max-w-md mx-auto">
                  <div className="text-blue-800 space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Hebbia-style document parsing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Business model identification</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>M&A readiness assessment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Industry positioning analysis</span>
                    </div>
                    <div className="flex items-center gap-2 animate-pulse">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Generating INFOR-style insights...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )

      case 'financial':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-infor-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Financial Analysis</h2>
              <p className="text-lg text-gray-600 max-w-xl mx-auto">
                Your revenue helps me calculate accurate valuation ranges and identify optimal buyer types.
              </p>
            </div>

            {businessProfile.industry && (
              <div className="bg-green-50 p-4 rounded-lg border border-green-200 max-w-md mx-auto">
                <div className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Business Model: {businessProfile.businessModel}</span>
                </div>
              </div>
            )}

            <div className="max-w-lg mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">What's your approximate annual revenue?</h3>
              <div className="grid grid-cols-1 gap-4">
                {['Under $1M', '$1M - $5M', '$5M - $15M', '$15M+'].map((option) => (
                  <Button
                    key={option}
                    variant="outline"
                    onClick={() => handleFinancialInput(option)}
                    className="p-6 h-auto text-left justify-start hover:bg-green-50 hover:border-green-300"
                  >
                    <div>
                      <div className="text-lg font-medium">{option}</div>
                      <div className="text-sm text-gray-500">
                        {option === 'Under $1M' && 'Early stage company'}
                        {option === '$1M - $5M' && 'Growth stage company'}
                        {option === '$5M - $15M' && 'Scale stage company'}
                        {option === '$15M+' && 'Mature stage company'}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )

      case 'growth':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-infor-dark-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Growth Assessment</h2>
              <p className="text-lg text-gray-600 max-w-xl mx-auto">
                Growth rate is a key driver of valuation multiples and buyer interest.
              </p>
            </div>

            {businessProfile.revenue && (
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200 max-w-md mx-auto">
                <div className="flex items-center gap-2 text-orange-800">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Revenue: {formatCurrency(businessProfile.revenue)}</span>
                </div>
              </div>
            )}

            <div className="max-w-lg mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">What's your year-over-year growth rate?</h3>
              <div className="grid grid-cols-1 gap-4">
                {['0-25%', '25-50%', '50-100%', '100%+'].map((option) => (
                  <Button
                    key={option}
                    variant="outline"
                    onClick={() => handleGrowthInput(option)}
                    className="p-6 h-auto text-left justify-start hover:bg-orange-50 hover:border-orange-300"
                  >
                    <div>
                      <div className="text-lg font-medium">{option}</div>
                      <div className="text-sm text-gray-500">
                        {option === '0-25%' && 'Steady, sustainable growth'}
                        {option === '25-50%' && 'Strong growth trajectory'}
                        {option === '50-100%' && 'High growth company'}
                        {option === '100%+' && 'Hypergrowth company'}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )

      case 'team':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-infor-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Team Analysis</h2>
              <p className="text-lg text-gray-600 max-w-xl mx-auto">
                Team size helps me assess operational efficiency and scalability potential.
              </p>
            </div>

            {businessProfile.growthRate && (
              <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200 max-w-md mx-auto">
                <div className="flex items-center gap-2 text-indigo-800">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Growth Rate: {businessProfile.growthRate}% YoY</span>
                </div>
              </div>
            )}

            <div className="max-w-lg mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">How many full-time employees do you have?</h3>
              <div className="grid grid-cols-1 gap-4">
                {['1-10', '11-50', '51-100', '100+'].map((option) => (
                  <Button
                    key={option}
                    variant="outline"
                    onClick={() => handleTeamInput(option)}
                    className="p-6 h-auto text-left justify-start hover:bg-indigo-50 hover:border-indigo-300"
                  >
                    <div>
                      <div className="text-lg font-medium">{option} employees</div>
                      <div className="text-sm text-gray-500">
                        {option === '1-10' && 'Lean startup team'}
                        {option === '11-50' && 'Growing team'}
                        {option === '51-100' && 'Established company'}
                        {option === '100+' && 'Large organization'}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )

      case 'insights':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-infor-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">AI Analysis Complete!</h2>
              <p className="text-lg text-gray-600">
                Here's your comprehensive business profile and M&A insights.
              </p>
            </div>

            <div className="max-w-2xl mx-auto space-y-6">
              {/* Valuation */}
              {businessProfile.valuationRange && (
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-8 rounded-xl border border-yellow-200">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Estimated Valuation</h3>
                  <div className="text-4xl font-bold text-orange-700 mb-3">
                    {formatCurrency(businessProfile.valuationRange.min)} - {formatCurrency(businessProfile.valuationRange.max)}
                  </div>
                  <p className="text-orange-600">Based on current market conditions and your business profile</p>
                </div>
              )}

              {/* AI Insights */}
              {businessProfile.aiInsights && businessProfile.aiInsights.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Key AI Insights</h3>
                  {businessProfile.aiInsights.map((insight, index) => (
                    <div key={index} className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                      <p className="text-blue-800 text-lg">{insight}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Buyer Types */}
              {businessProfile.buyerTypes && businessProfile.buyerTypes.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Target Buyers</h3>
                  <div className="flex flex-wrap gap-3">
                    {businessProfile.buyerTypes.map((buyer, index) => (
                      <span key={index} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium">
                        {buyer}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-6">
                <Link href="/dashboard">
                  <Button className="w-full text-xl py-6 bg-infor-gradient hover:bg-infor-dark-blue text-white font-infor" size="lg">
                    <ArrowRight className="w-6 h-6 mr-3" />
                    View Your M&A Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-infor-white via-infor-light-gray/20 to-infor-white">
      {/* Navigation */}
      <nav className="border-b border-infor-light-gray bg-infor-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center text-infor-gray hover:text-infor-navy font-infor">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
            <div className="flex items-center">
              <Image 
                src="/logo.png" 
                alt="INFOR-AI Logo" 
                width={120} 
                height={40} 
                className="h-10 w-auto object-contain" 
              />
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = index === currentStepIndex
              const isCompleted = index < currentStepIndex
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    isCompleted ? 'bg-infor-gold text-white' :
                    isActive ? `bg-${step.color} text-white` :
                    'bg-infor-light-gray text-infor-gray'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-20 h-1 mx-3 transition-all ${
                      isCompleted ? 'bg-infor-gold' : 'bg-infor-light-gray'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
          <div className="mt-6 text-center">
            <h1 className="text-lg font-medium text-gray-600">
              Step {currentStepIndex + 1} of {steps.length}: {currentStep.title}
            </h1>
            <p className="text-gray-500">{currentStep.subtitle}</p>
          </div>
        </div>

        {/* Step Content */}
        <Card className="min-h-[600px] shadow-xl">
          <CardContent className="p-12">
            {renderStepContent()}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        {!isFirstStep && currentStep.id !== 'insights' && !isAnalyzing && (
          <div className="flex justify-center mt-8">
            <Button
              variant="outline"
              onClick={prevStep}
              className="px-8 py-3"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous Step
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}