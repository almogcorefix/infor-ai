'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Circle, Clock, AlertCircle, TrendingUp, FileText, Users, Database, Brain, Zap } from 'lucide-react'
import { inforMAWorkflow } from '@/lib/infor-workflow-data'

interface ProcessStep {
  id: string
  title: string
  description: string
  status: 'completed' | 'current' | 'pending' | 'blocked'
  timeframe: string
  tools: string[]
  deliverables: string[]
  aiEnhancements: string[]
}

interface INFORProcessTrackerProps {
  currentStep?: string
}

export default function INFORProcessTracker({ currentStep = 'initial_assessment' }: INFORProcessTrackerProps) {
  const getStepStatus = (stepId: string): 'completed' | 'current' | 'pending' | 'blocked' => {
    const currentIndex = inforMAWorkflow.findIndex(step => step.id === currentStep)
    const stepIndex = inforMAWorkflow.findIndex(step => step.id === stepId)
    
    if (stepIndex < currentIndex) return 'completed'
    if (stepIndex === currentIndex) return 'current'
    return 'pending'
  }

  const steps: ProcessStep[] = inforMAWorkflow.map(step => ({
    ...step,
    status: getStepStatus(step.id)
  }))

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

  const getPhaseIcon = (stepId: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'initial_assessment': <TrendingUp className="w-5 h-5" />,
      'market_research': <Database className="w-5 h-5" />,
      'financial_analysis': <FileText className="w-5 h-5" />,
      'cim_creation': <FileText className="w-5 h-5" />,
      'buyer_identification': <Users className="w-5 h-5" />,
      'data_room_setup': <Database className="w-5 h-5" />,
      'process_management': <Users className="w-5 h-5" />
    }
    return iconMap[stepId] || <Circle className="w-5 h-5" />
  }

  const completedSteps = steps.filter(step => step.status === 'completed').length
  const totalSteps = steps.length
  const progressPercentage = (completedSteps / totalSteps) * 100

  const currentStepData = steps.find(step => step.status === 'current')
  const estimatedTotalTime = "4-8 months"

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-blue-600" />
            <span>INFOR M&A Process</span>
          </div>
          <span className="text-sm font-normal text-gray-600">
            Phase {completedSteps + 1} of {totalSteps}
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
          <span>Estimated Timeline: {estimatedTotalTime}</span>
          <span>AI-Enhanced Process</span>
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
                    Phase {index + 1}: {step.title}
                  </h3>
                  <span className="text-xs bg-white px-2 py-1 rounded text-gray-600 border">
                    {step.timeframe}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{step.description}</p>
                
                {/* Tools Used */}
                <div className="mb-3">
                  <h4 className="text-xs font-medium text-gray-700 mb-1">INFOR Tech Stack:</h4>
                  <div className="flex flex-wrap gap-1">
                    {step.tools.map((tool, toolIndex) => (
                      <span key={toolIndex} className="inline-flex items-center gap-1 px-2 py-1 bg-white rounded text-xs text-blue-700 border border-blue-200">
                        <Database className="w-3 h-3" />
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Deliverables */}
                <div className="mb-3">
                  <h4 className="text-xs font-medium text-gray-700 mb-1">Key Deliverables:</h4>
                  <div className="text-xs text-gray-600">
                    {step.deliverables.join(' • ')}
                  </div>
                </div>
                
                {/* AI Enhancements */}
                <div className="p-2 bg-blue-50 rounded border-l-4 border-blue-400">
                  <div className="flex items-start gap-2">
                    <Zap className="w-3 h-3 mt-0.5 flex-shrink-0 text-blue-600" />
                    <div>
                      <h4 className="text-xs font-medium text-blue-800 mb-1">AI Enhancements:</h4>
                      <ul className="text-xs text-blue-700 space-y-1">
                        {step.aiEnhancements.map((enhancement, enhIndex) => (
                          <li key={enhIndex} className="flex items-start gap-1">
                            <span className="text-blue-400 mt-1">•</span>
                            <span>{enhancement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                {step.status === 'current' && (
                  <div className="mt-3">
                    <div className="flex items-center gap-2 text-sm text-blue-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                      <span className="font-medium">Currently In Progress</span>
                    </div>
                    <div className="mt-1 text-xs text-blue-600">
                      Leveraging {step.tools.length} integrated tools for optimal results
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
        
        {/* INFOR Process Summary */}
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">INFOR's AI-Enhanced M&A Process</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-blue-700">Time Reduction:</span>
                  <div className="text-gray-600">30-40% faster than traditional M&A</div>
                </div>
                <div>
                  <span className="font-medium text-blue-700">Success Rate:</span>
                  <div className="text-gray-600">95%+ transaction completion</div>
                </div>
                <div>
                  <span className="font-medium text-blue-700">Data Sources:</span>
                  <div className="text-gray-600">12+ integrated platforms</div>
                </div>
                <div>
                  <span className="font-medium text-blue-700">AI Tools:</span>
                  <div className="text-gray-600">ChatGPT Team, Robin AI, UpSlide</div>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Our proven methodology combines traditional investment banking expertise with cutting-edge AI automation, 
                delivering superior outcomes while reducing timeline and costs.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
