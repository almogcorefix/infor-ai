// Real INFOR workflow data based on their tech memo

export interface INFORWorkflowStep {
  id: string
  title: string
  description: string
  tools: string[]
  deliverables: string[]
  timeframe: string
  aiEnhancements: string[]
}

export const inforMAWorkflow: INFORWorkflowStep[] = [
  {
    id: 'initial_assessment',
    title: 'Initial Business Assessment',
    description: 'AI-powered analysis of company profile and M&A readiness',
    tools: ['Capital IQ Pro', 'PitchBook', 'Bloomberg', 'ChatGPT Team'],
    deliverables: ['Business Profile Summary', 'Industry Analysis', 'Preliminary Valuation Range'],
    timeframe: '1-2 days',
    aiEnhancements: [
      'Automated industry research using IBISWorld data',
      'Comparable company identification via Capital IQ',
      'Market positioning analysis with Gartner/Forrester insights'
    ]
  },
  {
    id: 'market_research',
    title: 'Market Research & Positioning',
    description: 'Comprehensive market analysis and competitive positioning',
    tools: ['IBISWorld', 'Gartner', 'Forrester', 'Merger Market', 'ChatGPT Team'],
    deliverables: ['Industry Report', 'Competitive Analysis', 'Market Positioning Study'],
    timeframe: '3-5 days',
    aiEnhancements: [
      'AI-generated industry deep-dives',
      'Automated precedent transaction screening',
      'Magic Quadrant positioning analysis'
    ]
  },
  {
    id: 'financial_analysis',
    title: 'Financial Analysis & Modeling',
    description: 'Detailed financial review and valuation modeling',
    tools: ['Excel', 'Macabacus', 'Capital IQ Pro', 'Bloomberg'],
    deliverables: ['Financial Model', 'Valuation Analysis', 'Quality of Earnings Review'],
    timeframe: '5-7 days',
    aiEnhancements: [
      'AI-assisted model building with Shortcut.ai capabilities',
      'Automated data pulls from Capital IQ',
      'Enhanced Excel functionality with AI validation'
    ]
  },
  {
    id: 'cim_creation',
    title: 'CIM Development',
    description: 'Creation of Confidential Information Memorandum',
    tools: ['PowerPoint', 'Macabacus', 'UpSlide', 'ChatGPT Team'],
    deliverables: ['Confidential Information Memorandum', 'Executive Summary', 'Management Presentation'],
    timeframe: '7-10 days',
    aiEnhancements: [
      'AI-powered deck wireframing and content generation',
      'Automated chart creation with Excel-PowerPoint integration',
      'Language refinement and professional formatting'
    ]
  },
  {
    id: 'buyer_identification',
    title: 'Strategic Buyer Identification',
    description: 'Identification and outreach to potential acquirers',
    tools: ['Apollo.io', 'Hunter.io', 'Capital IQ Pro', 'PitchBook'],
    deliverables: ['Buyer Universe List', 'Contact Database', 'Outreach Strategy'],
    timeframe: '3-5 days',
    aiEnhancements: [
      'AI-driven buyer screening and prioritization',
      'Automated contact information sourcing',
      'Personalized outreach email generation'
    ]
  },
  {
    id: 'data_room_setup',
    title: 'Virtual Data Room Setup',
    description: 'Secure document repository for due diligence',
    tools: ['FIRMEX', 'SYSCOMM', 'Robin AI'],
    deliverables: ['Virtual Data Room', 'Document Index', 'Access Controls'],
    timeframe: '2-3 days',
    aiEnhancements: [
      'AI-powered document organization and indexing',
      'Automated legal document review',
      'Smart access permission management'
    ]
  },
  {
    id: 'process_management',
    title: 'Transaction Process Management',
    description: 'Managing buyer interest and due diligence process',
    tools: ['Outlook', 'Teams', 'FIRMEX', 'Excel'],
    deliverables: ['Process Timeline', 'Buyer Updates', 'DD Management'],
    timeframe: '4-8 weeks',
    aiEnhancements: [
      'AI-powered process tracking and milestone management',
      'Automated buyer communication and updates',
      'Intelligent due diligence request handling'
    ]
  }
]

export const inforDataSources = [
  { name: 'Bloomberg Terminal', usage: 'Market data, commodities, league tables', access: 'Single terminal' },
  { name: 'Capital IQ Pro', usage: 'Core financial data, equity research, transaction screening', access: 'All team members' },
  { name: 'PitchBook', usage: 'Private company data, funding history', access: 'Team access' },
  { name: 'Merger Market', usage: 'Precedent transaction screening', access: 'Team access' },
  { name: 'Apollo.io', usage: 'Contact sourcing for outreach', access: 'Business development' },
  { name: 'ChatGPT Team', usage: 'Research, language refinement, due diligence', access: 'All team members' }
]

export const inforAICapabilities = [
  {
    category: 'Research & Analysis',
    tools: ['ChatGPT Team', 'Robin AI'],
    capabilities: [
      'Industry deep-dives and market research',
      'Precedent transaction analysis',
      'Legal document review and analysis',
      'Due diligence support and documentation'
    ]
  },
  {
    category: 'Document Creation',
    tools: ['Macabacus', 'UpSlide', 'ChatGPT Team'],
    capabilities: [
      'PowerPoint deck wireframing and content generation',
      'Excel-PowerPoint chart integration',
      'Professional formatting and language refinement',
      'Automated financial model creation'
    ]
  },
  {
    category: 'Client Development',
    tools: ['Apollo.io', 'Hunter.io', 'ChatGPT Team'],
    capabilities: [
      'Target company identification and screening',
      'Contact information sourcing and verification',
      'Personalized outreach email generation',
      'Client communication and follow-up automation'
    ]
  }
]

// Mock client data reflecting INFOR's typical SMB M&A clients
export const inforClientProfiles = [
  {
    id: 'tech_saas',
    name: 'TechFlow Solutions',
    industry: 'Software Development',
    revenue: 2500000,
    employees: 25,
    stage: 'Growth',
    maReadiness: 'High',
    keyTools: ['Capital IQ Pro', 'PitchBook', 'ChatGPT Team'],
    timeline: '4-6 months',
    challenges: ['Valuation complexity', 'Buyer identification', 'Due diligence preparation']
  },
  {
    id: 'manufacturing',
    name: 'GreenLeaf Manufacturing',
    industry: 'Sustainable Manufacturing',
    revenue: 5200000,
    employees: 45,
    stage: 'Mature',
    maReadiness: 'Medium',
    keyTools: ['Bloomberg', 'Merger Market', 'IBISWorld'],
    timeline: '6-8 months',
    challenges: ['Market positioning', 'ESG documentation', 'Operational optimization']
  }
]
