'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Circle, Clock, TrendingUp, FileText, Users, Search, Handshake, Award, Target } from 'lucide-react'

interface ProcessStep {
  id: string
  title: string
  description: string
  status: 'completed' | 'current' | 'pending'
  timeframe: string
  keyOutcomes: string[]
}

interface CustomerProcessTrackerProps {
  currentStep?: string
}

export default function CustomerProcessTracker({ currentStep = 'assessment' }: CustomerProcessTrackerProps) {
  const steps: ProcessStep[] = [
    {
      id: 'assessment',
      title: 'Business Assessment',
      description: 'We analyze your business to identify key value drivers and optimal positioning',
      status: currentStep === 'assessment' ? 'current' : 'completed',
      timeframe: '1-2 weeks',
      keyOutcomes: ['Business valuation range', 'Key value drivers identified', 'Market positioning strategy']
    },
    {
      id: 'preparation',
      title: 'Market Preparation',
      description: 'Develop compelling marketing materials and prepare your business for market',
      status: currentStep === 'preparation' ? 'current' : currentStep === 'assessment' ? 'pending' : 'completed',
      timeframe: '2-3 weeks',
      keyOutcomes: ['Professional marketing materials', 'Financial model optimization', 'Due diligence preparation']
    },
    {
      id: 'marketing',
      title: 'Buyer Outreach',
      description: 'Connect with qualified strategic and financial buyers in your industry',
      status: currentStep === 'marketing' ? 'current' : ['assessment', 'preparation'].includes(currentStep) ? 'pending' : 'completed',
      timeframe: '4-6 weeks',
      keyOutcomes: ['Qualified buyer interest', 'Initial offers received', 'Competitive process established']
    },
    {
      id: 'diligence',
      title: 'Due Diligence',
      description: 'Manage buyer review process while maintaining business operations',
      status: currentStep === 'diligence' ? 'current' : ['assessment', 'preparation', 'marketing'].includes(currentStep) ? 'pending' : 'completed',
      timeframe: '4-6 weeks',
      keyOutcomes: ['Buyer questions answered', 'Business verification completed', 'Final offers prepared']
    },
    {
      id: 'negotiation',
      title: 'Negotiation & Closing',
      description: 'Negotiate optimal terms and complete the transaction',
      status: currentStep === 'negotiation' ? 'current' : 'pending',
      timeframe: '2-4 weeks',
      keyOutcomes: ['Final purchase agreement', 'Optimal terms secured', 'Successful transaction close']
    }
  ]

  const getStatusIcon = (status: ProcessStep['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-600" />
      case 'current':
        return <Clock className="w-6 h-6 text-blue-600 animate-pulse" />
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
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const getPhaseIcon = (stepId: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'assessment': <Search className="w-5 h-5" />,
      'preparation': <FileText className="w-5 h-5" />,
      'marketing': <Target className="w-5 h-5" />,
      'diligence': <Users className="w-5 h-5" />,
      'negotiation': <Handshake className="w-5 h-5" />
    }
    return iconMap[stepId] || <Circle className="w-5 h-5" />
  }

  const completedSteps = steps.filter(step => step.status === 'completed').length
  const totalSteps = steps.length
  const progressPercentage = (completedSteps / totalSteps) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span>Your M&A Journey</span>
          </div>
          <span className="text-sm font-normal text-gray-600">
            Step {completedSteps + 1} of {totalSteps}
          </span>
        </CardTitle>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        
        <div className="flex justify-between text-xs text-gray-600">
          <span>Typical Timeline: 4-6 months</span>
          <span>40% faster than traditional process</span>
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
                <div className="flex items-center gap-2 mb-2">
                  <div className="text-gray-600">
                    {getPhaseIcon(step.id)}
                  </div>
                  <h3 className="font-medium text-gray-900">
                    {step.title}
                  </h3>
                  <span className="text-xs bg-white px-2 py-1 rounded text-gray-600 border">
                    {step.timeframe}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{step.description}</p>
                
                {/* Key Outcomes */}
                <div className="space-y-1">
                  <h4 className="text-xs font-medium text-gray-700">Key Outcomes:</h4>
                  {step.keyOutcomes.map((outcome, outcomeIndex) => (
                    <div key={outcomeIndex} className="flex items-center gap-2 text-xs text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
                
                {step.status === 'current' && (
                  <div className="mt-3">
                    <div className="flex items-center gap-2 text-sm text-blue-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                      <span className="font-medium">Currently In Progress</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Phase Number */}
              <div className="flex-shrink-0 text-sm text-gray-500 font-medium">
                {index + 1}
              </div>
            </div>
          </div>
        ))}
        
        {/* Success Metrics */}
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Award className="w-4 h-4 text-white" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Why Our Process Works</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-blue-700">Success Rate:</span>
                  <div className="text-gray-600">95%+ transactions completed</div>
                </div>
                <div>
                  <span className="font-medium text-blue-700">Timeline:</span>
                  <div className="text-gray-600">40% faster than traditional</div>
                </div>
                <div>
                  <span className="font-medium text-blue-700">Valuation:</span>
                  <div className="text-gray-600">Optimal pricing achieved</div>
                </div>
                <div>
                  <span className="font-medium text-blue-700">Experience:</span>
                  <div className="text-gray-600">Hundreds of successful deals</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Our proven methodology combines expert guidance with efficient processes to deliver superior outcomes for business owners.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
