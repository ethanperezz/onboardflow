'use client'

import { useState, useEffect } from 'react'
import { Client, Task, Communication } from '@/types'
import { ClientCard } from '@/components/ClientCard'
import { ClientModal } from '@/components/ClientModal'
import { ClientDetail } from '@/components/ClientDetail'
import { Dashboard } from '@/components/Dashboard'
import { Plus, Search, Filter, LayoutGrid, List, BarChart2 } from 'lucide-react'
import {
  getClients,
  saveClients,
  addClient,
  updateClient,
  deleteClient,
  getTasks,
  saveTasks,
  addTask,
  updateTask,
  getCommunications,
  saveCommunications,
  addCommunication,
  initializeSampleData,
} from '@/lib/storage'

type View = 'dashboard' | 'clients' | 'detail'
type ViewMode = 'grid' | 'list'

export default function Home() {
  const [view, setView] = useState<View>('dashboard')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [clients, setClients] = useState<Client[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [communications, setCommunications] = useState<Communication[]>([])
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingClient, setEditingClient] = useState<Client | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    initializeSampleData()
    setClients(getClients())
    setTasks(getTasks())
    setCommunications(getCommunications())
  }, [])

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (client.company?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
    
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const handleAddClient = (clientData: Partial<Client>) => {
    const newClient = addClient(clientData as any)
    setClients([...clients, newClient])
    setIsModalOpen(false)
    setEditingClient(null)
    
    // Auto-add welcome communication
    addCommunication({
      clientId: newClient.id,
      type: 'email',
      subject: 'Welcome Email Sent',
      content: 'Automated welcome email sent to new client',
      date: new Date(),
      automated: true,
    })
    setCommunications(getCommunications())
  }

  const handleUpdateClient = (id: string, updates: Partial<Client>) => {
    updateClient(id, updates)
    setClients(clients.map(c => c.id === id ? { ...c, ...updates } : c))
    if (selectedClient?.id === id) {
      setSelectedClient({ ...selectedClient, ...updates })
    }
  }

  const handleDeleteClient = (id: string) => {
    if (confirm('Are you sure you want to delete this client?')) {
      deleteClient(id)
      setClients(clients.filter(c => c.id !== id))
      setSelectedClient(null)
      setView('clients')
    }
  }

  const handleAddTask = (taskData: Omit<Task, 'id'>) => {
    addTask(taskData)
    setTasks(getTasks())
  }

  const handleCompleteTask = (taskId: string) => {
    updateTask(taskId, { completed: true })
    setTasks(getTasks())
  }

  const handleDeleteTask = (taskId: string) => {
    const updatedTasks = tasks.filter(t => t.id !== taskId)
    saveTasks(updatedTasks)
    setTasks(updatedTasks)
  }

  const renderContent = () => {
    if (view === 'dashboard') {
      return (
        <>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          </div>
          <Dashboard clients={clients} tasks={tasks} />
        </>
      )
    }

    if (view === 'detail' && selectedClient) {
      return (
        <ClientDetail
          client={selectedClient}
          tasks={tasks}
          communications={communications}
          onBack={() => {
            setView('clients')
            setSelectedClient(null)
          }}
          onUpdate={handleUpdateClient}
          onAddTask={handleAddTask}
          onCompleteTask={handleCompleteTask}
          onDeleteTask={handleDeleteTask}
        />
      )
    }

    return (
      <>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Clients</h2>
          <button
            onClick={() => {
              setEditingClient(null)
              setIsModalOpen(true)
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Client
          </button>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search clients..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="all">All Status</option>
            <option value="lead">Lead</option>
            <option value="onboarding">Onboarding</option>
            <option value="active">Active</option>
            <option value="churned">Churned</option>
          </select>
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {filteredClients.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No clients found</p>
            <button
              onClick={() => {
                setEditingClient(null)
                setIsModalOpen(true)
              }}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Add your first client
            </button>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
            : 'space-y-3'
          }>
            {filteredClients.map(client => (
              <ClientCard
                key={client.id}
                client={client}
                onClick={(client) => {
                  setSelectedClient(client)
                  setView('detail')
                }}
              />
            ))}
          </div>
        )}
      </>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-xl font-bold">O</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">OnboardFlow</h1>
            </div>
            
            <nav className="flex items-center gap-6">
              <button
                onClick={() => setView('dashboard')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  view === 'dashboard' 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <BarChart2 className="w-4 h-4" />
                Dashboard
              </button>
              <button
                onClick={() => setView('clients')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  view === 'clients' || view === 'detail'
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Filter className="w-4 h-4" />
                Clients
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {isModalOpen && (
        <ClientModal
          client={editingClient}
          onClose={() => {
            setIsModalOpen(false)
            setEditingClient(null)
          }}
          onSave={handleAddClient}
        />
      )}
    </div>
  )
}