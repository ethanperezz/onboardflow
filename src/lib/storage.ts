import { Client, Communication, Task } from '@/types'

const CLIENTS_KEY = 'onboardflow_clients'
const COMMS_KEY = 'onboardflow_communications'
const TASKS_KEY = 'onboardflow_tasks'

// Clients
export function getClients(): Client[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(CLIENTS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveClients(clients: Client[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients))
}

export function addClient(client: Omit<Client, 'id' | 'createdAt' | 'onboardingStep'>): Client {
  const clients = getClients()
  const newClient: Client = {
    ...client,
    id: crypto.randomUUID(),
    createdAt: new Date(),
    onboardingStep: 1,
  }
  saveClients([...clients, newClient])
  return newClient
}

export function updateClient(id: string, updates: Partial<Client>): void {
  const clients = getClients()
  const index = clients.findIndex(c => c.id === id)
  if (index !== -1) {
    clients[index] = { ...clients[index], ...updates }
    saveClients(clients)
  }
}

export function deleteClient(id: string): void {
  const clients = getClients().filter(c => c.id !== id)
  saveClients(clients)
}

// Communications
export function getCommunications(): Communication[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(COMMS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveCommunications(comms: Communication[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(COMMS_KEY, JSON.stringify(comms))
}

export function addCommunication(comm: Omit<Communication, 'id'>): Communication {
  const comms = getCommunications()
  const newComm: Communication = {
    ...comm,
    id: crypto.randomUUID(),
  }
  saveCommunications([...comms, newComm])
  return newComm
}

// Tasks
export function getTasks(): Task[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(TASKS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

export function addTask(task: Omit<Task, 'id'>): Task {
  const tasks = getTasks()
  const newTask: Task = {
    ...task,
    id: crypto.randomUUID(),
  }
  saveTasks([...tasks, newTask])
  return newTask
}

export function updateTask(id: string, updates: Partial<Task>): void {
  const tasks = getTasks()
  const index = tasks.findIndex(t => t.id === id)
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updates }
    saveTasks(tasks)
  }
}

// Initialize with sample data
export function initializeSampleData(): void {
  const clients = getClients()
  if (clients.length === 0) {
    const sampleClients: Client[] = [
      {
        id: '1',
        name: 'Sarah Johnson',
        email: 'sarah@techstartup.com',
        company: 'TechStartup Inc',
        phone: '+1 555-0123',
        status: 'onboarding',
        createdAt: new Date('2024-01-15'),
        onboardingStep: 3,
        notes: 'Interested in premium package',
      },
      {
        id: '2',
        name: 'Michael Chen',
        email: 'mchen@enterprise.co',
        company: 'Enterprise Solutions',
        phone: '+1 555-0456',
        status: 'active',
        createdAt: new Date('2024-01-10'),
        onboardingStep: 5,
        notes: 'VIP client, priority support',
      },
      {
        id: '3',
        name: 'Emily Rodriguez',
        email: 'emily.r@agency.io',
        company: 'Creative Agency',
        status: 'lead',
        createdAt: new Date('2024-01-18'),
        onboardingStep: 1,
      },
    ]
    saveClients(sampleClients)

    const sampleTasks: Task[] = [
      {
        id: 't1',
        clientId: '1',
        title: 'Send welcome kit',
        description: 'Prepare and send physical welcome package',
        dueDate: new Date('2024-01-20'),
        completed: false,
        priority: 'high',
      },
      {
        id: 't2',
        clientId: '1',
        title: 'Schedule kick-off call',
        description: 'Book initial consultation meeting',
        dueDate: new Date('2024-01-22'),
        completed: false,
        priority: 'high',
      },
    ]
    saveTasks(sampleTasks)

    const sampleComms: Communication[] = [
      {
        id: 'c1',
        clientId: '1',
        type: 'email',
        subject: 'Welcome to Our Platform!',
        content: 'Automated welcome email sent',
        date: new Date('2024-01-15'),
        automated: true,
      },
    ]
    saveCommunications(sampleComms)
  }
}