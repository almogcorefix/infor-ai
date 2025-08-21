'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Brain, 
  ArrowLeft, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  MessageSquare, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Upload,
  Calendar,
  Building2
} from 'lucide-react'
import { mockBusinesses, mockAccounts, mockApplications, mockCommunications, getBusinessById, getAccountsByBusinessId, getApplicationsByBusinessId, getCommunicationsByBusinessId } from '@/lib/mock-data'
import INFORMAProcessTracker from '@/components/onboarding/infor-ma-process-tracker'

export default function Dashboard() {
  // Mock current user business (in real app, this would come from auth)
  const currentBusiness = mockBusinesses[0] // TechFlow Solutions
  const accounts = getAccountsByBusinessId(currentBusiness.id)
  const applications = getApplicationsByBusinessId(currentBusiness.id)
  const communications = getCommunicationsByBusinessId(currentBusiness.id)

  // AI-Enhanced M&A focused metrics
  const currentValuation = 12500000 // $12.5M estimated valuation
  const processStage = "Smart Data Room Setup" // Current M&A stage
  const daysInProcess = 6 // Days since starting AI-enhanced M&A process
  const unreadMessages = communications.filter(comm => !comm.isRead).length

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-infor-gold bg-infor-light-gold/20'
      case 'pending': return 'text-infor-dark-blue bg-infor-light-blue/20'
      case 'under_review': return 'text-infor-blue bg-infor-light-blue/20'
      case 'rejected': return 'text-red-600 bg-red-50'
      default: return 'text-infor-gray bg-infor-light-gray/20'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />
      case 'pending': return <Clock className="h-4 w-4" />
      case 'under_review': return <AlertCircle className="h-4 w-4" />
      case 'rejected': return <AlertCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-infor-white via-infor-light-gray/10 to-infor-white">
      {/* Navigation */}
      <nav className="bg-infor-white border-b border-infor-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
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
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-infor-gray font-infor">Welcome, {currentBusiness.name}</span>
              <Link href="/back-office">
                <Button variant="outline" size="sm">Banker View</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-infor-navy mb-2 font-infor">M&A Dashboard</h1>
          <p className="text-infor-gray font-infor">Track your M&A process progress and stay updated on key milestones.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Estimated Valuation</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${(currentValuation / 1000000).toFixed(1)}M</div>
              <p className="text-xs text-muted-foreground">Preliminary range: $10M - $15M</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Stage</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{processStage}</div>
              <p className="text-xs text-muted-foreground">Phase 2 of 7 • AI-Accelerated</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Days in Process</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{daysInProcess}</div>
              <p className="text-xs text-muted-foreground">Est. 56-84 days total (AI-Enhanced)</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Updates</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{unreadMessages}</div>
              <p className="text-xs text-muted-foreground">New messages</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* M&A Process Tracker */}
            <INFORMAProcessTracker currentStep="data_room" />

            {/* Business Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2" />
                  Business Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Company Name</p>
                    <p className="text-lg">{currentBusiness.name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Industry</p>
                    <p className="text-lg">{currentBusiness.industry}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Annual Revenue</p>
                    <p className="text-lg">${currentBusiness.revenue.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Employees</p>
                    <p className="text-lg">{currentBusiness.employees}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Location</p>
                    <p className="text-lg">{currentBusiness.location}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Founded</p>
                    <p className="text-lg">{currentBusiness.founded}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-500">Description</p>
                  <p className="text-gray-700">{currentBusiness.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Accounts */}
            <Card>
              <CardHeader>
                <CardTitle>Your Accounts</CardTitle>
                <CardDescription>Overview of your business banking accounts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {accounts.map((account) => (
                    <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{account.accountType.replace('_', ' ').toUpperCase()}</p>
                        <p className="text-sm text-gray-500">Account {account.accountNumber}</p>
                        <p className="text-xs text-gray-400">Opened {new Date(account.openedDate).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">${account.balance.toLocaleString()}</p>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          account.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {account.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Applications */}
            <Card>
              <CardHeader>
                <CardTitle>Application Status</CardTitle>
                <CardDescription>Track your loan and service applications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {applications.map((application) => (
                    <div key={application.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{application.type.replace('_', ' ').toUpperCase()}</h4>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                          {getStatusIcon(application.status)}
                          <span className="ml-1">{application.status.replace('_', ' ')}</span>
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{application.description}</p>
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-medium">${application.amount.toLocaleString()}</span>
                        <span className="text-gray-500">Submitted {new Date(application.submittedDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <Button className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    New Application
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Documents
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Contact Banker
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  View Reports
                </Button>
              </CardContent>
            </Card>

            {/* Recent Communications */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Messages</CardTitle>
                <CardDescription>Latest communications from your banking team</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {communications.slice(0, 3).map((comm) => (
                    <div key={comm.id} className={`p-3 rounded-lg border ${!comm.isRead ? 'bg-blue-50 border-blue-200' : 'bg-gray-50'}`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">{comm.subject}</span>
                        {!comm.isRead && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                      </div>
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">{comm.content}</p>
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>{comm.sender === 'banker' ? 'Your Banker' : comm.sender}</span>
                        <span>{new Date(comm.timestamp).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Messages
                </Button>
              </CardContent>
            </Card>

            {/* INFOR AI M&A Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="h-5 w-5 mr-2 text-infor-blue" />
                  ARIA M&A Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-infor-gold/20 rounded-lg border border-infor-gold/30">
                    <p className="text-sm font-medium text-infor-navy">Valuation Opportunity</p>
                    <p className="text-xs text-infor-gray">SaaS multiples at 6-12x revenue - optimal exit window detected via Capital IQ Pro analysis</p>
                  </div>
                  <div className="p-3 bg-infor-light-blue/20 rounded-lg border border-infor-blue/30">
                    <p className="text-sm font-medium text-infor-navy">Strategic Buyers Identified</p>
                    <p className="text-xs text-infor-gray">PitchBook analysis shows 47 potential acquirers in your sector - outreach ready</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="text-sm font-medium text-purple-800">AI Process Acceleration</p>
                    <p className="text-xs text-purple-600">ARIA's AI reduces total M&A timeline from 6 months to 8-12 weeks (70% faster)</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm font-medium text-green-800">Phase 2 In Progress</p>
                    <p className="text-xs text-green-600">Robin AI organizing 847 documents - Data Room 85% complete, ready for Phase 3</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
