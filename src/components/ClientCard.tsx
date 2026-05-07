'use client'

import { Client } from '@/types'
import { User, Mail, Building, Phone, Calendar } from 'lucide-react'

interface ClientCardProps {
  client: Client
  onClick: (client: Client) => void
}

const statusColors = {
  lead: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  active: 'bg-green-100 text-green-800 border-green-200',
  onboarding: 'bg-blue-100 text-blue-800 border-blue-200',
  churned: 'bg-gray-100 text-gray-800 border-gray-200',
}

export function ClientCard({ client, onClick }: ClientCardProps) {
  return (
    <div
      onClick={() => onClick(client)}
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
            {client.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{client.name}</h3>
            {client.company && (
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <Building className="w-3 h-3" />
                {client.company}
              </p>
            )}
          </div>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${statusColors[client.status]}`}>
          {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
        </span>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600">
        <p className="flex items-center gap-2">
          <Mail className="w-4 h-4" />
          {client.email}
        </p>
        {client.phone && (
          <p className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            {client.phone}
          </p>
        )}
        <p className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Added {new Date(client.createdAt).toLocaleDateString()}
        </p>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Onboarding Progress</span>
          <span className="font-medium text-blue-600">{client.onboardingStep}/5</span>
        </div>
        <div className="mt-1 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all"
            style={{ width: `${(client.onboardingStep / 5) * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}