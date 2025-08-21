'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Circle, Clock, AlertCircle, FileText, Brain, Users, TrendingUp, Building2, Search, Gavel } from 'lucide-react'

interface MAProcessStep {
  id: string
  title: string
  description: string
  status: 'completed' | 'current' | 'pending' | 'blocked'
  icon: React.ReactNode
  timeframe: string
  tools: string[]
  deliverables: string[]
  aiEnhancement?: string
}

interface INFORMAProcessTrackerProps {
  currentStep?: string
}

export default function INFORMAProcessTracker({ currentStep = 'prep' }: INFORMAProcessTrackerProps) {
  // AI-Enhanced INFOR M&A timeline - dramatically shortened with AI automation
  const steps: MAProcessStep[] = [
    {
      id: 'prep',
      title: 'AI-Powered Preparation',
      description: 'Automated business analysis, financial modeling, and CIM generation',
      status: currentStep === 'prep' ? 'current' : 'completed',
      icon: <Brain className="w-5 h-5" />,
      timeframe: '3-5 Days',
      tools: ['ARIA AI', 'Shortcut.ai', 'Hebbia', 'ChatGPT Team'],
      deliverables: ['AI-Generated Financial Model', 'Auto-Created CIM', 'Market Analysis Report'],
      aiEnhancement: 'AI reduces 8-week preparation to 3-5 days with automated modeling and document generation'
    },
    {
      id: 'data_room',
      title: 'Smart Data Room Setup',
      description: 'AI-organized document repository with automated legal review',
      status: currentStep === 'data_room' ? 'current' : currentStep === 'prep' ? 'pending' : 'completed',
      icon: <Building2 className="w-5 h-5" />,
      timeframe: '1-2 Days',
      tools: ['FIRMEX', 'Robin AI', 'ARIA Document AI'],
      deliverables: ['Auto-Organized VDR', 'AI-Reviewed Documents', 'Smart Access Controls'],
      aiEnhancement: 'Robin AI + document automation reduces 8-week process to 1-2 days'
    },
    {
      id: 'marketing',
      title: 'AI Buyer Matching',
      description: 'Intelligent buyer identification and automated outreach campaigns',
      status: currentStep === 'marketing' ? 'current' : ['prep', 'data_room'].includes(currentStep) ? 'pending' : 'completed',
      icon: <Search className="w-5 h-5" />,
      timeframe: '2-3 Days',
      tools: ['ARIA Buyer AI', 'Apollo.io', 'Hunter.io', 'PitchBook API'],
      deliverables: ['AI-Curated Buyer List', 'Personalized Outreach', 'Auto-Generated NDAs'],
      aiEnhancement: 'AI identifies optimal buyers and generates personalized outreach in days, not weeks'
    },
    {
      id: 'due_diligence_1',
      title: 'Accelerated Phase 1 DD',
      description: 'AI-assisted due diligence responses and virtual management meetings',
      status: currentStep === 'due_diligence_1' ? 'current' : ['prep', 'data_room', 'marketing'].includes(currentStep) ? 'pending' : 'completed',
      icon: <TrendingUp className="w-5 h-5" />,
      timeframe: '1-2 Weeks',
      tools: ['ARIA DD AI', 'ChatGPT Team', 'FIRMEX Analytics'],
      deliverables: ['AI-Enhanced Presentations', 'Automated DD Responses', 'Buyer Interest Scoring'],
      aiEnhancement: 'AI-powered DD response generation and buyer analysis cuts timeline in half'
    },
    {
      id: 'phase_2_selection',
      title: 'AI Buyer Evaluation',
      description: 'Intelligent buyer scoring and strategic fit analysis',
      status: currentStep === 'phase_2_selection' ? 'current' : 'pending',
      icon: <Users className="w-5 h-5" />,
      timeframe: '2-3 Days',
      tools: ['ARIA Analytics', 'Capital IQ Pro API', 'Rogo.ai'],
      deliverables: ['AI Buyer Rankings', 'Strategic Fit Analysis', 'Optimized Shortlist'],
      aiEnhancement: 'AI evaluates all buyers simultaneously, reducing selection time from weeks to days'
    },
    {
      id: 'due_diligence_2',
      title: 'Smart Phase 2 DD',
      description: 'AI-streamlined detailed due diligence with automated responses',
      status: currentStep === 'due_diligence_2' ? 'current' : 'pending',
      icon: <Building2 className="w-5 h-5" />,
      timeframe: '2-3 Weeks',
      tools: ['ARIA DD Suite', 'Robin AI', 'Hebbia Analysis'],
      deliverables: ['Virtual Site Tours', 'AI-Generated DD Responses', 'Real-time Analytics'],
      aiEnhancement: 'AI handles 80% of DD requests automatically, focusing human time on strategic discussions'
    },
    {
      id: 'closing',
      title: 'AI-Assisted Closing',
      description: 'Automated LOI analysis and AI-supported contract negotiation',
      status: currentStep === 'closing' ? 'current' : 'pending',
      icon: <Gavel className="w-5 h-5" />,
      timeframe: '1-2 Weeks',
      tools: ['ARIA Legal AI', 'Robin AI', 'Contract Analytics'],
      deliverables: ['LOI Comparison Matrix', 'AI Contract Review', 'Optimized Terms'],
      aiEnhancement: 'AI contract analysis and term optimization accelerates closing process significantly'
    }
  ]

  const getStatusIcon = (status: MAProcessStep['status']) => {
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

  const getStatusColor = (status: MAProcessStep['status']) => {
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
          <span className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-infor-blue" />
            INFOR M&A Process Timeline
          </span>
          <span className="text-sm font-normal text-gray-600">
            {completedSteps} of {totalSteps} phases completed
          </span>
        </CardTitle>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-infor-blue to-infor-gold h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <div className="text-xs text-gray-500 mt-1">
          Traditional M&A Timeline: 6 months (24 weeks) • <span className="text-infor-gold font-medium">AI-Enhanced: 8-12 weeks (70% faster)</span>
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
                    {step.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900">{step.title}</h3>
                  <span className="text-xs bg-white px-2 py-1 rounded text-gray-600 border">
                    {step.timeframe}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{step.description}</p>
                
                {/* Tools Used */}
                <div className="mb-3">
                  <p className="text-xs font-medium text-gray-500 mb-1">INFOR Tools:</p>
                  <div className="flex flex-wrap gap-1">
                    {step.tools.map((tool, toolIndex) => (
                      <span key={toolIndex} className="inline-flex items-center gap-1 px-2 py-1 bg-white rounded text-xs text-gray-600 border">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Deliverables */}
                <div className="mb-3">
                  <p className="text-xs font-medium text-gray-500 mb-1">Key Deliverables:</p>
                  <div className="text-xs text-gray-600">
                    {step.deliverables.join(' • ')}
                  </div>
                </div>
                
                {/* AI Enhancement */}
                {step.aiEnhancement && (
                  <div className="flex items-start gap-2 text-xs text-blue-700 bg-blue-100 rounded p-2">
                    <Brain className="w-3 h-3 mt-0.5 flex-shrink-0" />
                    <span>{step.aiEnhancement}</span>
                  </div>
                )}
                
                {step.status === 'current' && (
                  <div className="mt-3">
                    <div className="flex items-center gap-2 text-sm text-blue-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                      <span>Currently Active Phase</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Phase Number */}
              <div className="flex-shrink-0 text-sm text-gray-500 font-medium">
                Phase {index + 1}
              </div>
            </div>
          </div>
        ))}
        
        {/* INFOR Methodology Summary */}
        <div className="mt-6 p-4 bg-gradient-to-r from-infor-light-blue/20 to-infor-light-gold/20 rounded-lg border border-infor-light-blue">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-infor-blue rounded-full flex items-center justify-center flex-shrink-0">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <h4 className="font-medium text-infor-navy mb-1">ARIA's Revolutionary AI-First M&A Process</h4>
              <p className="text-sm text-infor-gray">
                Our AI-first approach transforms traditional 6-month M&A processes into 8-12 week accelerated transactions. 
                ARIA automates document creation, buyer identification, due diligence responses, and contract analysis - 
                delivering 70% faster outcomes while maintaining the highest quality standards. Human expertise focuses 
                on strategy and relationship management where it matters most.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
