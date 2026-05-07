'use client'

import { Client, Task, Communication, ONBOARDING_STEPS } from '@/types'
import { OnboardingTracker } from './OnboardingTracker'
import { ArrowLeft, Mail, Phone, Building, Calendar, FileText, Plus, Check, Trash2 } from 'lucide-react'

interface ClientDetailProps {
  client: Client
  tasks: Task[]
  communications: Communication[]
  onBack: () => void
  onUpdate: (id: string, updates: Partial<Client>) => void
  onAddTask: (task: Omit<Task, 'id'>) => void
  onCompleteTask: (taskId: string) => void
  onDeleteTask: (taskId: string) => void
}

const statusColors = {
  lead: 'bg-yellow-100 text-yellow-800',
  active: 'bg-green-100 text-green-800',
  onboarding: 'bg-blue-100 text-blue-800',
  churned: 'bg-gray-100 text-gray-800',
}

export function ClientDetail({
  client,
  tasks,
  communications,
  onBack,
  onUpdate,
  onAddTask,
  onCompleteTask,
  onDeleteTask,
}: ClientDetailProps) {
  const clientTasks = tasks.filter(t => t.clientId === client.id)
  const clientComms = communications.filter(c => c.clientId === client.id)

  const handleStepComplete = (stepId: number) => {
    if (client.onboardingStep === stepId && stepId < 5) {
      onUpdate(client.id, { onboardingStep: stepId + 1 })
    }
  }

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Clients
      </button>

      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
              {client.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{client.name}</h2>
              {client.company && (
                <p className="text-gray-600 flex items-center gap-2 mt-1">
                  <Building className="w-4 h-4" />
                  {client.company}
                </p>
              )}
            </div>
          </div>
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${statusColors[client.status]}`}>
            {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <Mail className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-gray-900 font-medium">{client.email}</p>
            </div>
          </div>
          {client.phone && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-gray-900 font-medium">{client.phone}</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <Calendar className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Added</p>
              <p className="text-gray-900 font-medium">{new Date(client.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <FileText className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Onboarding</p>
              <p className="text-gray-900 font-medium">Step {client.onboardingStep} of 5</p>
            </div>
          </div>
        </div>

        {client.notes && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm font-medium text-blue-900 mb-1">Notes</p>
            <p className="text-sm text-blue-700">{client.notes}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OnboardingTracker client={client} onStepComplete={handleStepComplete} />

        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Tasks</h3>
              <button
                onClick={() => {
                  const title = prompt('Task title:')
                  if (title) {
                    onAddTask({
                      clientId: client.id,
                      title,
                      description: '',
                      dueDate: new Date(),
                      completed: false,
                      priority: 'medium',
                    })
                  }
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </div>

            {clientTasks.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No tasks yet</p>
            ) : (
              <div className="space-y-2">
                {clientTasks.map(task => (
                  <div key={task.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg group">
                    <button
                      onClick={() => onCompleteTask(task.id)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        task.completed
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-300 hover:border-green-500'
                      }`}
                    >
                      {task.completed && <Check className="w-3 h-3" />}
                    </button>
                    <span className={`flex-1 ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                      {task.title}
                    </span>
                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Communication Log</h3>
            
            {clientComms.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No communications yet</p>
            ) : (
              <div className="space-y-3">
                {clientComms.map(comm => (
                  <div key={comm.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{comm.subject}</span>
                      {comm.automated && (
                        <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                          Automated
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{new Date(comm.date).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}