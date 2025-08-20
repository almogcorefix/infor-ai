export interface Business {
  id: string
  name: string
  industry: string
  revenue: number
  employees: number
  location: string
  founded: string
  description: string
}

export interface BankAccount {
  id: string
  businessId: string
  accountNumber: string
  accountType: 'checking' | 'savings' | 'credit_line'
  balance: number
  currency: string
  status: 'active' | 'pending' | 'suspended'
  openedDate: string
}

export interface Application {
  id: string
  businessId: string
  type: 'loan' | 'credit_line' | 'investment' | 'advisory'
  amount: number
  status: 'pending' | 'under_review' | 'approved' | 'rejected'
  submittedDate: string
  description: string
  documents: string[]
}

export interface Communication {
  id: string
  businessId: string
  bankerId?: string
  type: 'message' | 'document' | 'meeting'
  subject: string
  content: string
  timestamp: string
  isRead: boolean
  sender: 'client' | 'banker' | 'system'
}

export interface Banker {
  id: string
  name: string
  email: string
  department: string
  specialization: string[]
  clientsCount: number
  avatar?: string
}

export interface User {
  id: string
  email: string
  name: string
  role: 'client' | 'banker' | 'admin'
  businessId?: string
  bankerId?: string
}
