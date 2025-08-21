'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import AgenticOnboardingAI from '@/components/ai-agent/agentic-onboarding-ai'
import DynamicProfileBuilder from '@/components/onboarding/dynamic-profile-builder'
import { 
  Brain, 
  ArrowLeft, 
  Zap, 
  Shield, 
  Clock, 
  TrendingUp,
  FileText,
  Upload,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState('welcome')
  const [showChat, setShowChat] = useState(true)
  const [businessProfile, setBusinessProfile] = useState({})
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAIAction = (action: string) => {
    console.log('AI Action:', action)
    
    // Handle agentic AI actions
    switch (action) {
      case 'start_website_analysis':
        setCurrentStep('website_analysis')
        setIsAnalyzing(true)
        break
      case 'analyze_website_url':
        setIsAnalyzing(true)
        break
      case 'collect_financial_metrics':
        setCurrentStep('financial_metrics')
        break
      case 'generate_comprehensive_analysis':
        setCurrentStep('comprehensive_analysis')
        setIsAnalyzing(true)
        break
      case 'begin_ma_process':
        // Redirect to main M&A process
        break
      default:
        console.log('Unknown action:', action)
    }
  }

  const handleProfileUpdate = (profile: any) => {
    setBusinessProfile(profile)
    setIsAnalyzing(false)
  }

  const mockDocuments = [
    { name: 'Business License', status: 'uploaded', required: true },
    { name: 'Tax Returns (2 years)', status: 'pending', required: true },
    { name: 'Bank Statements (6 months)', status: 'pending', required: true },
    { name: 'Financial Statements', status: 'uploaded', required: true },
    { name: 'Business Plan', status: 'optional', required: false },
  ]

  const aiInsights = [
    {
      type: 'positive',
      title: 'Strong Industry Growth',
      description: 'Your industry shows 15% YoY growth, which is favorable for lending decisions.',
      icon: <TrendingUp className="w-4 h-4 text-green-600" />
    },
    {
      type: 'neutral',
      title: 'Document Analysis',
      description: 'AI has identified 3 key documents that will strengthen your application.',
      icon: <FileText className="w-4 h-4 text-blue-600" />
    },
    {
      type: 'action',
      title: 'Optimization Opportunity',
      description: 'Consider applying for a line of credit alongside your term loan for better rates.',
      icon: <Brain className="w-4 h-4 text-purple-600" />
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
              <div className="flex items-center space-x-2">
                <Brain className="h-8 w-8 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">Infor-AI</span>
                <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">AI Onboarding</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowChat(!showChat)}
              >
                {showChat ? 'Hide' : 'Show'} AI Assistant
              </Button>
              <Link href="/dashboard">
                <Button variant="outline" size="sm">Skip to Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🚀 Agentic AI M&A Onboarding</h1>
          <p className="text-gray-600">
            Experience truly intelligent M&A advisory! ARIA will analyze your website, assess your financials, 
            and build a comprehensive business profile using advanced AI techniques. Watch as your profile 
            builds dynamically with personalized insights and recommendations.
          </p>
        </div>

        {/* Key Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Brain className="w-8 h-8 text-purple-600 mx-auto mb-2 animate-pulse" />
              <h3 className="font-medium mb-1">Website Intelligence</h3>
              <p className="text-sm text-gray-600">AI analyzes your website to understand your business model</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Zap className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
              <h3 className="font-medium mb-1">Dynamic Profiling</h3>
              <p className="text-sm text-gray-600">Watch your business profile build in real-time</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-medium mb-1">Smart Valuation</h3>
              <p className="text-sm text-gray-600">AI-powered valuation models and buyer matching</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <CheckCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-medium mb-1">Instant Insights</h3>
              <p className="text-sm text-gray-600">Get personalized M&A insights immediately</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Dynamic Profile Builder */}
          <div className="lg:col-span-1">
            <DynamicProfileBuilder 
              profile={businessProfile}
              isAnalyzing={isAnalyzing}
              currentStep={currentStep}
            />
          </div>

          {/* Middle Column - Agentic AI Chat */}
          <div className="lg:col-span-1">
            {showChat ? (
              <AgenticOnboardingAI 
                onActionClick={handleAIAction}
                onProfileUpdate={handleProfileUpdate}
              />
            ) : (
              <Card className="h-[600px] flex items-center justify-center">
                <div className="text-center">
                  <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">AI Assistant Hidden</h3>
                  <p className="text-gray-600 mb-4">Click "Show AI Assistant" to continue your conversation with ARIA</p>
                  <Button onClick={() => setShowChat(true)}>
                    Show AI Assistant
                  </Button>
                </div>
              </Card>
            )}
          </div>

          {/* Right Column - Insights & Documents */}
          <div className="lg:col-span-1 space-y-6">
            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-600" />
                  AI Insights
                </CardTitle>
                <CardDescription>Real-time analysis of your application</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {aiInsights.map((insight, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                    <div className="flex-shrink-0">
                      {insight.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-gray-900">{insight.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">{insight.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Document Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-green-600" />
                  Document Status
                </CardTitle>
                <CardDescription>AI-optimized document requirements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockDocuments.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded border">
                    <div className="flex items-center gap-2">
                      {doc.status === 'uploaded' ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : doc.status === 'pending' ? (
                        <AlertCircle className="w-4 h-4 text-yellow-600" />
                      ) : (
                        <FileText className="w-4 h-4 text-gray-400" />
                      )}
                      <span className="text-sm font-medium">{doc.name}</span>
                      {doc.required && (
                        <span className="text-xs bg-red-100 text-red-800 px-1 rounded">Required</span>
                      )}
                    </div>
                    {doc.status === 'pending' && (
                      <Button size="sm" variant="outline">
                        <Upload className="w-3 h-3 mr-1" />
                        Upload
                      </Button>
                    )}
                  </div>
                ))}
                
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Brain className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">AI Optimization</p>
                      <p className="text-xs text-blue-700">
                        Based on your business profile, I've reduced required documents by 40% 
                        compared to traditional applications.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload All Documents
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  Download Document Checklist
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Brain className="w-4 h-4 mr-2" />
                  Get AI Recommendations
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
