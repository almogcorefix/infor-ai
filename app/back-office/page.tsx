'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Brain, 
  ArrowLeft, 
  Users, 
  FileText, 
  TrendingUp, 
  MessageSquare, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  DollarSign,
  Building2,
  Calendar,
  Search,
  Filter,
  MoreHorizontal
} from 'lucide-react'
import { mockBusinesses, mockAccounts, mockApplications, mockCommunications, mockBankers } from '@/lib/mock-data'

export default function BackOffice() {
  // Mock current banker (in real app, this would come from auth)
  const currentBanker = mockBankers[0] // Sarah Chen

  const totalClients = mockBusinesses.length
  const pendingApplications = mockApplications.filter(app => app.status === 'pending' || app.status === 'under_review').length
  const totalPortfolioValue = mockAccounts.reduce((sum, acc) => sum + acc.balance, 0)
  const unreadMessages = mockCommunications.filter(comm => !comm.isRead && comm.sender === 'client').length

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

  const getPriorityColor = (amount: number) => {
    if (amount >= 1000000) return 'border-infor-gold bg-infor-light-gold/10'
    if (amount >= 500000) return 'border-infor-blue bg-infor-light-blue/10'
    return 'border-infor-light-gray bg-infor-white'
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
              <div className="flex items-center space-x-3">
                <Image 
                  src="/logo.png" 
                  alt="INFOR-AI Logo" 
                  width={120} 
                  height={40} 
                  className="h-10 w-auto object-contain" 
                />
                <span className="text-sm bg-infor-gold/20 text-infor-navy px-3 py-1 rounded font-infor font-medium">Back Office</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-infor-gray font-infor">Welcome, {currentBanker.name}</span>
              <Link href="/dashboard">
                <Button variant="outline" size="sm">Client View</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-infor-navy mb-2 font-infor">Banker Dashboard</h1>
          <p className="text-infor-gray font-infor">Manage client relationships, review applications, and track portfolio performance.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-infor-navy font-infor">Total Clients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalClients}</div>
              <p className="text-xs text-muted-foreground">Active relationships</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-infor-navy font-infor">Pending Reviews</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingApplications}</div>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-infor-navy font-infor">Portfolio Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${(totalPortfolioValue / 1000000).toFixed(1)}M</div>
              <p className="text-xs text-muted-foreground">Total managed assets</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-infor-navy font-infor">New Messages</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{unreadMessages}</div>
              <p className="text-xs text-muted-foreground">From clients</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Application Queue */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-infor-navy font-infor">Application Review Queue</CardTitle>
                    <CardDescription className="text-infor-gray font-infor">Applications requiring your attention</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockApplications.map((application) => {
                    const business = mockBusinesses.find(b => b.id === application.businessId)
                    return (
                      <div key={application.id} className={`border rounded-lg p-4 ${getPriorityColor(application.amount)}`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Building2 className="h-5 w-5 text-gray-500" />
                            <div>
                              <h4 className="font-medium">{business?.name}</h4>
                              <p className="text-sm text-gray-500">{business?.industry}</p>
                            </div>
                          </div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                            {getStatusIcon(application.status)}
                            <span className="ml-1">{application.status.replace('_', ' ')}</span>
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <p className="text-sm font-medium text-gray-500">Application Type</p>
                            <p className="text-sm">{application.type.replace('_', ' ').toUpperCase()}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Amount Requested</p>
                            <p className="text-sm font-bold">${application.amount.toLocaleString()}</p>
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3">{application.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            Submitted {new Date(application.submittedDate).toLocaleDateString()}
                          </span>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">Review</Button>
                            <Button size="sm">Approve</Button>
                            <Button size="sm" variant="ghost">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Client Portfolio */}
            <Card>
              <CardHeader>
                <CardTitle className="text-infor-navy font-infor">Client Portfolio</CardTitle>
                <CardDescription className="text-infor-gray font-infor">Overview of your managed client relationships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockBusinesses.map((business) => {
                    const businessAccounts = mockAccounts.filter(acc => acc.businessId === business.id)
                    const totalBalance = businessAccounts.reduce((sum, acc) => sum + acc.balance, 0)
                    const activeApplications = mockApplications.filter(app => 
                      app.businessId === business.id && (app.status === 'pending' || app.status === 'under_review')
                    ).length
                    
                    return (
                      <div key={business.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <Building2 className="h-6 w-6 text-gray-500" />
                            <div>
                              <h4 className="font-medium">{business.name}</h4>
                              <p className="text-sm text-gray-500">{business.industry} • {business.location}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">${totalBalance.toLocaleString()}</p>
                            <p className="text-sm text-gray-500">{businessAccounts.length} accounts</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Revenue</p>
                            <p className="font-medium">${(business.revenue / 1000000).toFixed(1)}M</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Employees</p>
                            <p className="font-medium">{business.employees}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Active Apps</p>
                            <p className="font-medium">{activeApplications}</p>
                          </div>
                        </div>
                        
                        <div className="flex justify-end mt-3 space-x-2">
                          <Button size="sm" variant="outline">View Details</Button>
                          <Button size="sm" variant="outline">Message</Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Banker Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="text-infor-navy font-infor">Your Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-blue-600">
                      {currentBanker.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-medium">{currentBanker.name}</h3>
                  <p className="text-sm text-gray-500">{currentBanker.department}</p>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Clients</span>
                    <span className="font-medium">{currentBanker.clientsCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Specialization</span>
                    <span className="font-medium">{currentBanker.specialization.length} areas</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-500 mb-2">Specializations</p>
                  <div className="flex flex-wrap gap-1">
                    {currentBanker.specialization.map((spec) => (
                      <span key={spec} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-infor-navy font-infor">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Review Applications
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Meetings
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Client Messages
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Portfolio Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-infor-navy font-infor">Recent Activity</CardTitle>
                <CardDescription className="text-infor-gray font-infor">Latest client interactions and system updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                    <div className="text-sm">
                      <p className="font-medium">Approved credit line for GreenLeaf Manufacturing</p>
                      <p className="text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MessageSquare className="h-4 w-4 text-blue-600 mt-1" />
                    <div className="text-sm">
                      <p className="font-medium">New message from TechFlow Solutions</p>
                      <p className="text-gray-500">4 hours ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <FileText className="h-4 w-4 text-orange-600 mt-1" />
                    <div className="text-sm">
                      <p className="font-medium">Application submitted by Urban Eats Catering</p>
                      <p className="text-gray-500">1 day ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Calendar className="h-4 w-4 text-purple-600 mt-1" />
                    <div className="text-sm">
                      <p className="font-medium">Meeting scheduled with TechFlow Solutions</p>
                      <p className="text-gray-500">2 days ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* INFOR Tech Stack Integration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-infor-navy font-infor">
                  <Brain className="h-5 w-5 mr-2 text-infor-blue" />
                  INFOR Tech Stack
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-blue-900 font-infor">Capital IQ Pro</p>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Active</span>
                    </div>
                    <p className="text-xs text-blue-700 font-infor">Financial data & equity research - 3 active searches today</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-orange-900 font-infor">Bloomberg Terminal</p>
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">Limited</span>
                    </div>
                    <p className="text-xs text-orange-700 font-infor">Market data & commodities - Single terminal access</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-purple-900 font-infor">PitchBook & Crunchbase</p>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Active</span>
                    </div>
                    <p className="text-xs text-purple-700 font-infor">Private company intelligence - 2 client profiles updated</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-green-900 font-infor">ChatGPT Team</p>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Active</span>
                    </div>
                    <p className="text-xs text-green-700 font-infor">AI research & analysis - 12 queries processed today</p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>Tools Under Evaluation:</span>
                    <span className="font-medium">Hebbia, Rogo.ai, Shortcut.ai</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI-Enhanced M&A Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-infor-navy font-infor">
                  <Brain className="h-5 w-5 mr-2 text-infor-blue" />
                  AI M&A Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-infor-gold/20 rounded-lg">
                    <p className="text-sm font-medium text-infor-navy font-infor">Strategic Opportunity</p>
                    <p className="text-xs text-infor-gray font-infor">TechFlow Solutions: SaaS multiples at 6-12x revenue - optimal exit timing</p>
                  </div>
                  <div className="p-3 bg-infor-light-blue/20 rounded-lg">
                    <p className="text-sm font-medium text-infor-navy font-infor">Market Intelligence</p>
                    <p className="text-xs text-infor-gray font-infor">Manufacturing M&A up 23% YoY - GreenLeaf positioned for premium valuation</p>
                  </div>
                  <div className="p-3 bg-infor-light-gold/20 rounded-lg">
                    <p className="text-sm font-medium text-infor-navy font-infor">Process Optimization</p>
                    <p className="text-xs text-infor-gray font-infor">AI-enhanced CIM creation reduces timeline by 40% - 3 clients ready for Phase 4</p>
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
