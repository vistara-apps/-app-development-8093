import React from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { MonitoringProvider } from './context/MonitoringContext'

function App() {
  return (
    <MonitoringProvider>
      <div className="min-h-screen bg-bg">
        <AppShell>
          <Dashboard />
        </AppShell>
      </div>
    </MonitoringProvider>
  )
}

export default App