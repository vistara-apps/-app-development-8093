import React from 'react'
import { 
  Globe, 
  Activity, 
  AlertTriangle, 
  TrendingUp,
  Clock,
  Users,
  Zap
} from 'lucide-react'
import { StatCard } from '../components/ui/StatCard'
import { Chart } from '../components/ui/Chart'
import { DataTable } from '../components/ui/DataTable'
import { AlertNotification } from '../components/ui/AlertNotification'
import { Button } from '../components/ui/Button'
import { useMonitoring } from '../context/MonitoringContext'

export function Dashboard() {
  const { websites, alerts, remediations, uptimeData, stats } = useMonitoring()

  const websiteColumns = [
    {
      header: 'Website',
      render: (row) => (
        <div>
          <div className="font-medium text-text-primary">{row.name}</div>
          <div className="text-sm text-text-secondary">{row.url}</div>
        </div>
      ),
    },
    {
      header: 'Status',
      render: (row) => (
        <span className={`
          inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
          ${row.status === 'online' ? 'bg-green-100 text-green-800' : ''}
          ${row.status === 'degraded' ? 'bg-yellow-100 text-yellow-800' : ''}
          ${row.status === 'offline' ? 'bg-red-100 text-red-800' : ''}
        `}>
          <div className={`
            w-2 h-2 rounded-full mr-1.5
            ${row.status === 'online' ? 'bg-green-400' : ''}
            ${row.status === 'degraded' ? 'bg-yellow-400 animate-pulse-slow' : ''}
            ${row.status === 'offline' ? 'bg-red-400' : ''}
          `} />
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>
      ),
    },
    {
      header: 'Uptime',
      accessor: 'uptime',
    },
    {
      header: 'Response Time',
      accessor: 'responseTime',
    },
    {
      header: 'Last Check',
      accessor: 'lastCheck',
    },
  ]

  const performanceData = uptimeData.map(item => ({
    time: item.time,
    value: item.responseTime,
  }))

  const conversionData = [
    { time: '00:00', value: 2.3 },
    { time: '04:00', value: 2.8 },
    { time: '08:00', value: 3.1 },
    { time: '12:00', value: 2.9 },
    { time: '16:00', value: 3.4 },
    { time: '20:00', value: 3.7 },
    { time: '24:00', value: 3.2 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-2">
            Monitor your websites' performance and uptime in real-time
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button>Add Website</Button>
        </div>
      </div>

      {/* Active Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary">Active Alerts</h2>
          {alerts.map((alert) => (
            <AlertNotification
              key={alert.id}
              variant={alert.severity === 'warning' ? 'warning' : 'info'}
              title={`${alert.type.charAt(0).toUpperCase() + alert.type.slice(1)} - ${alert.website}`}
              message={`${alert.message} • ${alert.timestamp}`}
            />
          ))}
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Websites"
          value={stats.totalWebsites}
          icon={Globe}
          description="Monitored sites"
        />
        <StatCard
          title="Average Uptime"
          value={stats.avgUptime}
          change="+0.12% vs last week"
          changeType="positive"
          icon={Activity}
          description="Last 30 days"
        />
        <StatCard
          title="Active Alerts"
          value={stats.activeAlerts}
          change="2 new in last hour"
          changeType="negative"
          icon={AlertTriangle}
          description="Requires attention"
        />
        <StatCard
          title="Avg Response Time"
          value={stats.avgResponseTime}
          change="+23ms vs yesterday"
          changeType="negative"
          icon={Clock}
          description="Global average"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Response Time Trends
          </h2>
          <Chart
            data={performanceData}
            variant="line"
            height={300}
            xKey="time"
            yKey="value"
            color="#3B82F6"
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Conversion Rate Impact
          </h2>
          <Chart
            data={conversionData}
            variant="area"
            height={300}
            xKey="time"
            yKey="value"
            color="#10B981"
          />
        </div>
      </div>

      {/* Websites Table */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">
            Monitored Websites
          </h2>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
        <DataTable columns={websiteColumns} data={websites} />
      </div>

      {/* Remediation Suggestions */}
      {remediations.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Remediation Suggestions
          </h2>
          <div className="space-y-4">
            {remediations.map((item) => (
              <div
                key={item.id}
                className="bg-surface rounded-lg shadow-md p-6 border border-gray-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-text-primary">
                      {item.issue}
                    </h3>
                    <p className="text-sm text-text-secondary mt-1">
                      Estimated time: {item.estimatedTime} • Priority: {item.priority}
                    </p>
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-text-primary mb-2">
                        Recommended Steps:
                      </h4>
                      <ol className="list-decimal list-inside space-y-1 text-sm text-text-secondary">
                        {item.steps.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                  <div className="ml-4 flex flex-col space-y-2">
                    <Button size="sm">Start Fix</Button>
                    <Button variant="outline" size="sm">Dismiss</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-surface rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-text-primary mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="justify-start">
            <Globe className="w-4 h-4 mr-2" />
            Add Website
          </Button>
          <Button variant="outline" className="justify-start">
            <Zap className="w-4 h-4 mr-2" />
            Run Speed Test
          </Button>
          <Button variant="outline" className="justify-start">
            <TrendingUp className="w-4 h-4 mr-2" />
            View Analytics
          </Button>
          <Button variant="outline" className="justify-start">
            <Users className="w-4 h-4 mr-2" />
            Team Settings
          </Button>
        </div>
      </div>
    </div>
  )
}