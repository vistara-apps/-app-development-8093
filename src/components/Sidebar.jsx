import React from 'react'
import { 
  Monitor, 
  AlertTriangle, 
  TrendingUp, 
  Settings, 
  Globe,
  Activity,
  Users,
  BarChart3
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', icon: Monitor, current: true },
  { name: 'Websites', icon: Globe, current: false },
  { name: 'Alerts', icon: AlertTriangle, current: false },
  { name: 'Analytics', icon: BarChart3, current: false },
  { name: 'Performance', icon: Activity, current: false },
  { name: 'Conversions', icon: TrendingUp, current: false },
  { name: 'Team', icon: Users, current: false },
  { name: 'Settings', icon: Settings, current: false },
]

export function Sidebar() {
  return (
    <div className="w-64 bg-surface shadow-lg border-r border-gray-200">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center px-6 py-6 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Monitor className="w-5 h-5 text-white" />
            </div>
            <div className="ml-3">
              <h1 className="text-xl font-bold text-text-primary">StreamSecure</h1>
              <p className="text-sm text-text-secondary">Monitoring</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.name}
                href="#"
                className={`
                  flex items-center px-3 py-2 rounded-md text-sm font-medium transition-base
                  ${item.current 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                  }
                `}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
              </a>
            )
          })}
        </nav>

        {/* User Profile */}
        <div className="px-4 py-4 border-t border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-white">JD</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-text-primary">John Doe</p>
              <p className="text-xs text-text-secondary">Pro Plan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}