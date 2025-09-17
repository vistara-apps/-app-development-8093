import React, { createContext, useContext, useState, useEffect } from 'react'

const MonitoringContext = createContext()

export function useMonitoring() {
  const context = useContext(MonitoringContext)
  if (!context) {
    throw new Error('useMonitoring must be used within a MonitoringProvider')
  }
  return context
}

// Mock data generators
function generateUptimeData() {
  const data = []
  const now = new Date()
  
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000)
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      uptime: Math.random() > 0.05 ? 100 : Math.random() * 30 + 70,
      responseTime: Math.random() * 200 + 100,
    })
  }
  
  return data
}

function generateWebsites() {
  return [
    {
      id: 1,
      name: 'Main Website',
      url: 'https://example.com',
      status: 'online',
      uptime: '99.98%',
      responseTime: '145ms',
      lastCheck: '2 min ago',
    },
    {
      id: 2,
      name: 'API Server',
      url: 'https://api.example.com',
      status: 'online',
      uptime: '99.95%',
      responseTime: '89ms',
      lastCheck: '1 min ago',
    },
    {
      id: 3,
      name: 'Blog',
      url: 'https://blog.example.com',
      status: 'degraded',
      uptime: '98.76%',
      responseTime: '2.1s',
      lastCheck: '3 min ago',
    },
  ]
}

function generateAlerts() {
  return [
    {
      id: 1,
      type: 'slowdown',
      website: 'Blog',
      message: 'Response time increased to 2.1s (threshold: 1s)',
      timestamp: '2 minutes ago',
      severity: 'warning',
    },
    {
      id: 2,
      type: 'anomaly',
      website: 'Main Website',
      message: 'Traffic spike detected: 300% above baseline',
      timestamp: '15 minutes ago',
      severity: 'info',
    },
  ]
}

function generateRemediations() {
  return [
    {
      id: 1,
      issue: 'High Response Time on Blog',
      priority: 'High',
      steps: [
        'Check server resource usage (CPU, Memory)',
        'Analyze database query performance',
        'Review recent code deployments',
        'Consider enabling CDN caching',
      ],
      estimatedTime: '30 minutes',
    },
  ]
}

export function MonitoringProvider({ children }) {
  const [websites, setWebsites] = useState(generateWebsites())
  const [alerts, setAlerts] = useState(generateAlerts())
  const [remediations, setRemediations] = useState(generateRemediations())
  const [uptimeData, setUptimeData] = useState(generateUptimeData())
  const [stats, setStats] = useState({
    totalWebsites: 3,
    avgUptime: '99.56%',
    activeAlerts: 2,
    avgResponseTime: '445ms',
  })

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update response times randomly
      setWebsites(prev => prev.map(site => ({
        ...site,
        responseTime: site.status === 'degraded' 
          ? `${(Math.random() * 1000 + 1500).toFixed(0)}ms`
          : `${(Math.random() * 100 + 80).toFixed(0)}ms`,
        lastCheck: 'Just now',
      })))

      // Update uptime data
      setUptimeData(prev => {
        const newData = [...prev.slice(1)]
        const now = new Date()
        newData.push({
          time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          uptime: Math.random() > 0.05 ? 100 : Math.random() * 30 + 70,
          responseTime: Math.random() * 200 + 100,
        })
        return newData
      })
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const value = {
    websites,
    alerts,
    remediations,
    uptimeData,
    stats,
    setWebsites,
    setAlerts,
  }

  return (
    <MonitoringContext.Provider value={value}>
      {children}
    </MonitoringContext.Provider>
  )
}