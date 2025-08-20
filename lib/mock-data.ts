import { Business, BankAccount, Application, Communication, Banker, User } from '@/types'

export const mockBusinesses: Business[] = [
  {
    id: '1',
    name: 'TechFlow Solutions',
    industry: 'Software Development',
    revenue: 2500000,
    employees: 25,
    location: 'Austin, TX',
    founded: '2019',
    description: 'B2B SaaS platform for workflow automation'
  },
  {
    id: '2',
    name: 'GreenLeaf Manufacturing',
    industry: 'Manufacturing',
    revenue: 5200000,
    employees: 45,
    location: 'Portland, OR',
    founded: '2015',
    description: 'Sustainable packaging solutions for e-commerce'
  },
  {
    id: '3',
    name: 'Urban Eats Catering',
    industry: 'Food Service',
    revenue: 1800000,
    employees: 18,
    location: 'Denver, CO',
    founded: '2020',
    description: 'Premium corporate catering and event services'
  }
]

export const mockAccounts: BankAccount[] = [
  {
    id: 'acc1',
    businessId: '1',
    accountNumber: '****-1234',
    accountType: 'checking',
    balance: 485000,
    currency: 'USD',
    status: 'active',
    openedDate: '2023-03-15'
  },
  {
    id: 'acc2',
    businessId: '1',
    accountNumber: '****-5678',
    accountType: 'credit_line',
    balance: 250000,
    currency: 'USD',
    status: 'active',
    openedDate: '2023-06-20'
  },
  {
    id: 'acc3',
    businessId: '2',
    accountNumber: '****-9012',
    accountType: 'checking',
    balance: 720000,
    currency: 'USD',
    status: 'active',
    openedDate: '2022-11-10'
  }
]

export const mockApplications: Application[] = [
  {
    id: 'app1',
    businessId: '1',
    type: 'loan',
    amount: 500000,
    status: 'under_review',
    submittedDate: '2024-01-15',
    description: 'Equipment financing for new development servers',
    documents: ['financial_statements.pdf', 'business_plan.pdf']
  },
  {
    id: 'app2',
    businessId: '2',
    type: 'credit_line',
    amount: 1000000,
    status: 'approved',
    submittedDate: '2024-01-08',
    description: 'Working capital line of credit for seasonal inventory',
    documents: ['tax_returns.pdf', 'inventory_report.pdf']
  },
  {
    id: 'app3',
    businessId: '3',
    type: 'investment',
    amount: 300000,
    status: 'pending',
    submittedDate: '2024-01-20',
    description: 'Growth capital for kitchen expansion',
    documents: ['expansion_plan.pdf']
  }
]

export const mockCommunications: Communication[] = [
  {
    id: 'comm1',
    businessId: '1',
    bankerId: 'banker1',
    type: 'message',
    subject: 'Loan Application Update',
    content: 'Your loan application is progressing well. We need additional documentation regarding your Q4 financials.',
    timestamp: '2024-01-18T10:30:00Z',
    isRead: false,
    sender: 'banker'
  },
  {
    id: 'comm2',
    businessId: '1',
    type: 'document',
    subject: 'Q4 Financial Statements Uploaded',
    content: 'Thank you for uploading the requested Q4 financial statements. Our team will review them within 2 business days.',
    timestamp: '2024-01-17T14:22:00Z',
    isRead: true,
    sender: 'system'
  },
  {
    id: 'comm3',
    businessId: '2',
    bankerId: 'banker2',
    type: 'meeting',
    subject: 'Credit Line Approval Meeting',
    content: 'Congratulations! Your credit line has been approved. Let\'s schedule a call to discuss the terms.',
    timestamp: '2024-01-16T09:15:00Z',
    isRead: true,
    sender: 'banker'
  }
]

export const mockBankers: Banker[] = [
  {
    id: 'banker1',
    name: 'Sarah Chen',
    email: 'sarah.chen@infor-ai.com',
    department: 'Commercial Lending',
    specialization: ['Technology', 'SaaS', 'Startups'],
    clientsCount: 24
  },
  {
    id: 'banker2',
    name: 'Michael Rodriguez',
    email: 'michael.rodriguez@infor-ai.com',
    department: 'Trade Finance',
    specialization: ['Manufacturing', 'Import/Export', 'Supply Chain'],
    clientsCount: 18
  },
  {
    id: 'banker3',
    name: 'Emily Johnson',
    email: 'emily.johnson@infor-ai.com',
    department: 'Investment Advisory',
    specialization: ['Growth Capital', 'M&A', 'Strategic Planning'],
    clientsCount: 15
  }
]

export const mockUsers: User[] = [
  {
    id: 'user1',
    email: 'john@techflow.com',
    name: 'John Smith',
    role: 'client',
    businessId: '1',
    bankerId: 'banker1'
  },
  {
    id: 'user2',
    email: 'sarah.chen@infor-ai.com',
    name: 'Sarah Chen',
    role: 'banker'
  }
]

// Helper functions to get related data
export const getBusinessById = (id: string) => mockBusinesses.find(b => b.id === id)
export const getAccountsByBusinessId = (businessId: string) => mockAccounts.filter(a => a.businessId === businessId)
export const getApplicationsByBusinessId = (businessId: string) => mockApplications.filter(a => a.businessId === businessId)
export const getCommunicationsByBusinessId = (businessId: string) => mockCommunications.filter(c => c.businessId === businessId)
export const getBankerById = (id: string) => mockBankers.find(b => b.id === id)
