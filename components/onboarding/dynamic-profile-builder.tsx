'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Brain, 
  Globe, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  CheckCircle, 
  Clock,
  Lightbulb,
  Award,
  Building2
} from 'lucide-react'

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

interface DynamicProfileBuilderProps {
  profile: BusinessProfile
  isAnalyzing?: boolean
  currentStep?: string
}

export default function DynamicProfileBuilder({ profile, isAnalyzing = false, currentStep = 'welcome' }: DynamicProfileBuilderProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0)
  const [visibleSections, setVisibleSections] = useState<string[]>([])

  // Calculate completion percentage
  const getCompletionPercentage = () => {
    const fields = ['website', 'industry', 'revenue', 'employees', 'growthRate']
    const completed = fields.filter(field => profile[field as keyof BusinessProfile]).length
    return (completed / fields.length) * 100
  }

  useEffect(() => {
    const targetProgress = getCompletionPercentage()
    const timer = setInterval(() => {
      setAnimatedProgress(prev => {
        if (prev < targetProgress) {
          return Math.min(prev + 2, targetProgress)
        }
        return prev
      })
    }, 50)

    return () => clearInterval(timer)
  }, [profile])

  useEffect(() => {
    // Animate section visibility based on profile completion
    const sections = []
    if (profile.website) sections.push('basic_info')
    if (profile.industry) sections.push('business_analysis')
    if (profile.revenue) sections.push('financial_metrics')
    if (profile.valuationRange) sections.push('valuation_analysis')
    if (profile.aiInsights && profile.aiInsights.length > 0) sections.push('ai_insights')
    
    setVisibleSections(sections)
  }, [profile])

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`
    }
    return `$${(amount / 1000).toFixed(0)}K`
  }

  const getProgressColor = () => {
    if (animatedProgress < 30) return 'bg-red-500'
    if (animatedProgress < 60) return 'bg-yellow-500'
    if (animatedProgress < 90) return 'bg-blue-500'
    return 'bg-green-500'
  }

  const getStepStatus = (step: string) => {
    const stepOrder = ['welcome', 'website_input', 'website_analysis', 'financial_metrics', 'revenue_collection', 'growth_collection', 'team_collection', 'comprehensive_analysis']
    const currentIndex = stepOrder.indexOf(currentStep)
    const stepIndex = stepOrder.indexOf(step)
    
    if (stepIndex < currentIndex) return 'completed'
    if (stepIndex === currentIndex) return 'current'
    return 'pending'
  }

  return (
    <Card className="h-[700px] overflow-y-auto">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          AI Profile Builder
          {isAnalyzing && (
            <div className="ml-auto flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500 animate-pulse" />
              <span className="text-xs text-gray-500">Analyzing...</span>
            </div>
          )}
        </CardTitle>
        
        {/* Progress Bar */}
        <div className="mt-3">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Profile Completion</span>
            <span>{Math.round(animatedProgress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ease-out ${getProgressColor()}`}
              style={{ width: `${animatedProgress}%` }}
            />
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Analysis Steps */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900 flex items-center gap-2">
            <Target className="w-4 h-4" />
            AI Analysis Pipeline
          </h3>
          
          <div className="space-y-2">
            {[
              { id: 'website_analysis', label: 'Website Intelligence', icon: Globe },
              { id: 'financial_metrics', label: 'Financial Analysis', icon: DollarSign },
              { id: 'growth_collection', label: 'Growth Assessment', icon: TrendingUp },
              { id: 'team_collection', label: 'Team Analysis', icon: Users },
              { id: 'comprehensive_analysis', label: 'AI Insights', icon: Lightbulb }
            ].map((step) => {
              const status = getStepStatus(step.id)
              const Icon = step.icon
              
              return (
                <div key={step.id} className={`flex items-center gap-3 p-2 rounded ${
                  status === 'completed' ? 'bg-green-50 text-green-700' :
                  status === 'current' ? 'bg-blue-50 text-blue-700' :
                  'bg-gray-50 text-gray-500'
                }`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    status === 'completed' ? 'bg-green-600 text-white' :
                    status === 'current' ? 'bg-blue-600 text-white animate-pulse' :
                    'bg-gray-300 text-gray-500'
                  }`}>
                    {status === 'completed' ? <CheckCircle className="w-3 h-3" /> :
                     status === 'current' ? <Clock className="w-3 h-3" /> :
                     <Icon className="w-3 h-3" />}
                  </div>
                  <span className="text-sm font-medium">{step.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Basic Information */}
        {visibleSections.includes('basic_info') && (
          <div className="animate-in slide-in-from-left duration-500">
            <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
              <Building2 className="w-4 h-4" />
              Business Information
            </h3>
            <div className="space-y-2 bg-blue-50 p-3 rounded-lg border border-blue-200">
              {profile.website && (
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">
                    <strong>Website:</strong> {profile.website}
                  </span>
                </div>
              )}
              {profile.businessModel && (
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">
                    <strong>Model:</strong> {profile.businessModel}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Business Analysis */}
        {visibleSections.includes('business_analysis') && (
          <div className="animate-in slide-in-from-left duration-500">
            <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4" />
              AI Business Analysis
            </h3>
            <div className="space-y-2">
              {profile.industry && (
                <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                  {profile.industry}
                </Badge>
              )}
              {profile.competitiveAdvantages && profile.competitiveAdvantages.length > 0 && (
                <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                  <h4 className="text-sm font-medium text-purple-800 mb-2">Competitive Advantages:</h4>
                  <div className="flex flex-wrap gap-1">
                    {profile.competitiveAdvantages.map((advantage, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-purple-300 text-purple-700">
                        {advantage}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Financial Metrics */}
        {visibleSections.includes('financial_metrics') && (
          <div className="animate-in slide-in-from-left duration-500">
            <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
              <DollarSign className="w-4 h-4" />
              Financial Profile
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {profile.revenue && (
                <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                  <div className="text-2xl font-bold text-green-700">
                    {formatCurrency(profile.revenue)}
                  </div>
                  <div className="text-xs text-green-600">Annual Revenue</div>
                </div>
              )}
              {profile.employees && (
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                  <div className="text-2xl font-bold text-blue-700">
                    {profile.employees}
                  </div>
                  <div className="text-xs text-blue-600">Employees</div>
                </div>
              )}
              {profile.growthRate !== undefined && (
                <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                  <div className="text-2xl font-bold text-orange-700">
                    {profile.growthRate > 0 ? '+' : ''}{profile.growthRate}%
                  </div>
                  <div className="text-xs text-orange-600">Growth Rate</div>
                </div>
              )}
              {profile.revenue && profile.employees && (
                <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                  <div className="text-2xl font-bold text-purple-700">
                    {formatCurrency(profile.revenue / profile.employees)}
                  </div>
                  <div className="text-xs text-purple-600">Revenue/Employee</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Valuation Analysis */}
        {visibleSections.includes('valuation_analysis') && profile.valuationRange && (
          <div className="animate-in slide-in-from-left duration-500">
            <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
              <Award className="w-4 h-4" />
              AI Valuation Model
            </h3>
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-200">
              <div className="text-center mb-3">
                <div className="text-3xl font-bold text-orange-700">
                  {formatCurrency(profile.valuationRange.min)} - {formatCurrency(profile.valuationRange.max)}
                </div>
                <div className="text-sm text-orange-600">Estimated Valuation Range</div>
              </div>
              
              {profile.buyerTypes && profile.buyerTypes.length > 0 && (
                <div className="mt-3">
                  <h4 className="text-sm font-medium text-orange-800 mb-2">Target Buyers:</h4>
                  <div className="flex flex-wrap gap-1">
                    {profile.buyerTypes.map((buyer, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-orange-300 text-orange-700">
                        {buyer}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* AI Insights */}
        {visibleSections.includes('ai_insights') && profile.aiInsights && profile.aiInsights.length > 0 && (
          <div className="animate-in slide-in-from-left duration-500">
            <h3 className="font-medium text-gray-900 flex items-center gap-2 mb-3">
              <Brain className="w-4 h-4" />
              AI Strategic Insights
            </h3>
            <div className="space-y-2">
              {profile.aiInsights.map((insight, index) => (
                <div key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-lg border border-blue-200">
                  <div className="text-sm text-gray-700">{insight}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {visibleSections.length === 0 && (
          <div className="text-center py-8">
            <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4 animate-pulse" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">AI Profile Builder Ready</h3>
            <p className="text-gray-600 text-sm">
              Start the conversation with ARIA to begin building your intelligent business profile
            </p>
          </div>
        )}

        {/* Analysis Status */}
        {isAnalyzing && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center animate-pulse">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">AI Analysis in Progress</h4>
                <p className="text-sm text-gray-600">
                  Advanced algorithms are processing your data to generate personalized insights...
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
