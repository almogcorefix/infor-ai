'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Circle, Clock, AlertCircle, FileText, Brain, Users, TrendingUp } from 'lucide-react'

interface ProcessStep {
  id: string
  title: string
  description: string
  status: 'completed' | 'current' | 'pending' | 'blocked'
  icon: React.ReactNode
  estimatedTime?: string
  aiInsight?: string
}

interface ProcessTrackerProps {
  currentStep?: string
}

export default function ProcessTracker({ currentStep = 'discovery' }: ProcessTrackerProps) {
  const steps: ProcessStep[] = [
    {
      id: 'discovery',
      title: 'Business Discovery',
      description: 'AI analysis of your business profile and needs',
      status: currentStep === 'discovery' ? 'current' : 'completed',
      icon: <Brain className="w-5 h-5" />,
      estimatedTime: '5-10 minutes',
      aiInsight: 'ARIA is analyzing your industry trends and business model'
    },
    {
      id: 'documentation',
      title: 'Document Collection',
      description: 'Smart document requests based on your profile',
      status: currentStep === 'documentation' ? 'current' : currentStep === 'discovery' ? 'pending' : 'completed',
      icon: <FileText className="w-5 h-5" />,
      estimatedTime: '15-30 minutes',
      aiInsight: 'AI will request only the documents relevant to your specific case'
    },
    {
      id: 'analysis',
      title: 'AI Risk Assessment',
      description: 'Comprehensive analysis of your financial profile',
      status: currentStep === 'analysis' ? 'current' : ['discovery', 'documentation'].includes(currentStep) ? 'pending' : 'completed',
      icon: <TrendingUp className="w-5 h-5" />,
      estimatedTime: '2-5 minutes',
      aiInsight: 'Advanced algorithms assess creditworthiness and risk factors'
    },
    {
      id: 'matching',
      title: 'Opportunity Matching',
      description: 'AI matches you with optimal financing options',
      status: currentStep === 'matching' ? 'current' : ['discovery', 'documentation', 'analysis'].includes(currentStep) ? 'pending' : 'completed',
      icon: <Users className="w-5 h-5" />,
      estimatedTime: '1-2 minutes',
      aiInsight: 'Matching with pre-qualified lenders and investment opportunities'
    },
    {
      id: 'review',
      title: 'Human Review',
      description: 'Expert banker reviews AI recommendations',
      status: currentStep === 'review' ? 'current' : 'pending',
      icon: <Users className="w-5 h-5" />,
      estimatedTime: '1-2 business days',
      aiInsight: 'Your dedicated banker will review and refine the AI analysis'
    }
  ]

  const getStatusIcon = (status: ProcessStep['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-600" />
      case 'current':
        return <Clock className="w-6 h-6 text-blue-600 animate-pulse" />
      case 'blocked':
        return <AlertCircle className="w-6 h-6 text-red-600" />
      default:
        return <Circle className="w-6 h-6 text-gray-400" />
    }
  }

  const getStatusColor = (status: ProcessStep['status']) => {
    switch (status) {
      case 'completed':
        return 'border-green-200 bg-green-50'
      case 'current':
        return 'border-blue-200 bg-blue-50'
      case 'blocked':
        return 'border-red-200 bg-red-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const completedSteps = steps.filter(step => step.status === 'completed').length
  const totalSteps = steps.length
  const progressPercentage = (completedSteps / totalSteps) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Your Application Journey</span>
          <span className="text-sm font-normal text-gray-600">
            {completedSteps} of {totalSteps} completed
          </span>
        </CardTitle>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className={`border rounded-lg p-4 ${getStatusColor(step.status)}`}>
            <div className="flex items-start gap-4">
              {/* Status Icon */}
              <div className="flex-shrink-0">
                {getStatusIcon(step.status)}
              </div>
              
              {/* Step Content */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="text-gray-600">
                    {step.icon}
                  </div>
                  <h3 className="font-medium text-gray-900">{step.title}</h3>
                  {step.estimatedTime && (
                    <span className="text-xs bg-white px-2 py-1 rounded text-gray-600">
                      {step.estimatedTime}
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                
                {step.aiInsight && (
                  <div className="flex items-start gap-2 text-xs text-blue-700 bg-blue-100 rounded p-2">
                    <Brain className="w-3 h-3 mt-0.5 flex-shrink-0" />
                    <span>{step.aiInsight}</span>
                  </div>
                )}
                
                {step.status === 'current' && (
                  <div className="mt-3">
                    <div className="flex items-center gap-2 text-sm text-blue-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                      <span>In Progress</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Step Number */}
              <div className="flex-shrink-0 text-sm text-gray-500 font-medium">
                {index + 1}
              </div>
            </div>
          </div>
        ))}
        
        {/* AI Insights Summary */}
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Brain className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900 mb-1">AI Process Optimization</h4>
              <p className="text-sm text-blue-700">
                Our AI continuously optimizes your application process, reducing typical processing time 
                from 2-3 weeks to 3-5 business days while maintaining accuracy and compliance.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
