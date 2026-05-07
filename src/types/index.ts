export interface Client {
  id: string
  name: string
  email: string
  company?: string
  phone?: string
  status: 'lead' | 'active' | 'onboarding' | 'churned'
  createdAt: Date
  onboardingStep: number
  notes?: string
}

export interface OnboardingStep {
  id: number
  title: string
  description: string
  automated: boolean
  completed: boolean
}

export interface Communication {
  id: string
  clientId: string
  type: 'email' | 'call' | 'meeting' | 'note'
  subject: string
  content: string
  date: Date
  automated: boolean
}

export interface Task {
  id: string
  clientId: string
  title: string
  description: string
  dueDate: Date
  completed: boolean
  priority: 'low' | 'medium' | 'high'
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  { id: 1, title: 'Welcome Email', description: 'Send automated welcome message', automated: true, completed: false },
  { id: 2, title: 'Contract & NDA', description: 'Send documents for e-signature', automated: true, completed: false },
  { id: 3, title: 'Onboarding Questionnaire', description: 'Collect client requirements', automated: true, completed: false },
  { id: 4, title: 'Kick-off Meeting', description: 'Schedule initial consultation', automated: false, completed: false },
  { id: 5, title: 'Account Setup', description: 'Create client accounts and access', automated: true, completed: false },
]