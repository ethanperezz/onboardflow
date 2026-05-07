'use client'

import { Client, ONBOARDING_STEPS } from '@/types'
import { Check, ChevronRight } from 'lucide-react'

interface OnboardingTrackerProps {
  client: Client
  onStepComplete: (stepId: number) => void
}

export function OnboardingTracker({ client, onStepComplete }: OnboardingTrackerProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Onboarding Progress</h3>
      
      <div className="relative">
        {ONBOARDING_STEPS.map((step, index) => {
          const isCompleted = client.onboardingStep > step.id
          const isCurrent = client.onboardingStep === step.id
          const isLast = index === ONBOARDING_STEPS.length - 1

          return (
            <div key={step.id} className="relative">
              {!isLast && (
                <div
                  className={`absolute left-5 top-12 w-0.5 h-full ${
                    client.onboardingStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                  }`}
                  style={{ height: 'calc(100% - 2.5rem)' }}
                />
              )}
              
              <div className="flex items-start gap-4 mb-6">
                <button
                  onClick={() => (isCurrent || isCompleted) && onStepComplete(step.id)}
                  disabled={!isCurrent && !isCompleted}
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isCompleted
                      ? 'bg-green-500 text-white cursor-pointer hover:bg-green-600'
                      : isCurrent
                      ? 'bg-blue-500 text-white cursor-pointer hover:bg-blue-600'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-semibold">{step.id}</span>
                  )}
                </button>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className={`font-medium ${isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-400'}`}>
                      {step.title}
                    </h4>
                    {step.automated && (
                      <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                        Automated
                      </span>
                    )}
                  </div>
                  <p className={`text-sm mt-1 ${isCompleted || isCurrent ? 'text-gray-600' : 'text-gray-400'}`}>
                    {step.description}
                  </p>
                  
                  {isCurrent && (
                    <button
                      onClick={() => onStepComplete(step.id)}
                      className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                    >
                      Mark as complete
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}