'use client'

import { useState } from 'react'
import { ChevronDown, ChevronRight, EyeOff, Lock, Monitor } from 'lucide-react'

interface PrivacyCardProps {
  title: string
  desc: string
  risk: string
  safe: string
  icon: 'eye-off' | 'lock' | 'monitor'
  color: 'red' | 'purple' | 'cyan'
}

const iconMap = {
  'eye-off': EyeOff,
  'lock': Lock,
  'monitor': Monitor,
}

export default function PrivacyCard({ title, desc, risk, safe, icon, color }: PrivacyCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const Icon = iconMap[icon]
  
  const colorClasses = {
    red: 'from-red-600 to-red-500 border-red-500/30 bg-red-900/20',
    purple: 'from-purple-600 to-purple-500 border-purple-500/30 bg-purple-900/20',
    cyan: 'from-cyan-600 to-cyan-500 border-cyan-500/30 bg-cyan-900/20'
  }

  return (
    <div className={`${colorClasses[color].split(' ').slice(2).join(' ')} backdrop-blur-sm border rounded-xl p-6`}>
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color].split(' ').slice(0, 2).join(' ')} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
          <p className="text-gray-300 mb-4">{desc}</p>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
          >
            {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            <span className="font-medium">See Privacy Comparison</span>
          </button>
          
          {isExpanded && (
            <div className="mt-4 space-y-3 animate-in slide-in-from-top-2 duration-200">
              <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-4">
                <p className="text-red-200 text-sm">{risk}</p>
              </div>
              <div className="bg-emerald-900/30 border border-emerald-500/30 rounded-lg p-4">
                <p className="text-emerald-200 text-sm">{safe}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}