import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Calendar, Filter, TrendingUp, TrendingDown, BarChart2 } from 'lucide-react'

const chartData = [
  { date: 'Mar 1', conversations: 142, containment: 91, resolution: 84 },
  { date: 'Mar 3', conversations: 158, containment: 92, resolution: 85 },
  { date: 'Mar 5', conversations: 171, containment: 90, resolution: 83 },
  { date: 'Mar 7', conversations: 164, containment: 93, resolution: 86 },
  { date: 'Mar 9', conversations: 189, containment: 94, resolution: 87 },
  { date: 'Mar 11', conversations: 202, containment: 93, resolution: 88 },
  { date: 'Mar 13', conversations: 195, containment: 95, resolution: 89 },
  { date: 'Mar 15', conversations: 218, containment: 94, resolution: 88 },
  { date: 'Mar 17', conversations: 234, containment: 96, resolution: 90 },
  { date: 'Mar 19', conversations: 221, containment: 95, resolution: 89 },
  { date: 'Mar 21', conversations: 247, containment: 94, resolution: 88 },
  { date: 'Mar 24', conversations: 259, containment: 97, resolution: 91 },
]

function KPICard({ label, value, trend, trendLabel, positive = true, prefix = '', suffix = '' }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex-1">
      <div className="flex items-start justify-between">
        <span className="text-sm text-gray-500 font-medium">{label}</span>
        <BarChart2 size={16} className="text-gray-300 mt-0.5" />
      </div>
      <div className="mt-3 flex items-end gap-3">
        <span className="text-3xl font-bold text-gray-900 tracking-tight">
          {prefix}{value}{suffix}
        </span>
        {trend !== undefined && (
          <span
            className="flex items-center gap-0.5 text-sm font-medium pb-0.5"
            style={{ color: positive ? '#16a34a' : '#dc2626' }}
          >
            {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {trend}
          </span>
        )}
      </div>
      {trendLabel && (
        <p className="mt-1 text-xs text-gray-400">{trendLabel}</p>
      )}
    </div>
  )
}

export default function Home() {
  const [dateRange] = useState('Mar 01, 2026 – Mar 24, 2026')

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-8">
      {/* Header */}
      <div className="mb-1">
        <h1 className="text-2xl font-bold text-gray-900">Welcome, Rishabh</h1>
        <p className="text-sm text-gray-500 mt-1">
          Your AI Agent's performance from Mar 01, 2026 – Mar 24, 2026
        </p>
        <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
          <span className="inline-block w-1.5 h-1.5 bg-green-400 rounded-full" />
          Last updated 2 min ago
        </p>
      </div>

      {/* Filters row */}
      <div className="flex items-center gap-3 mt-5 mb-6">
        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition-colors shadow-sm">
          <Calendar size={14} className="text-gray-400" />
          {dateRange}
          <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition-colors shadow-sm">
          <Filter size={14} className="text-gray-400" />
          Add filter
          <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <KPICard
          label="Engaged conversations"
          value="2,847"
          trend="+18%"
          trendLabel="vs previous period"
          positive={true}
        />
        <KPICard
          label="Containment rate"
          value="94.3"
          suffix="%"
          trend="+2.1%"
          trendLabel="vs previous period"
          positive={true}
        />
        <KPICard
          label="Automated resolution rate"
          value="87.6"
          suffix="%"
          trend="-0.8%"
          trendLabel="vs previous period"
          positive={false}
        />
        <KPICard
          label="Cost savings"
          value="$18,450"
          trend="+12%"
          trendLabel="Based on $10 USD per contact · Edit"
          positive={true}
        />
      </div>

      {/* Trend Chart */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
        <div className="flex items-start justify-between mb-1">
          <div>
            <h3 className="text-sm font-semibold text-gray-800">Conversation volume and quality over time</h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Trends in engagement, containment, and resolution to identify improvement opportunities
            </p>
          </div>
          <BarChart2 size={16} className="text-gray-300 mt-0.5" />
        </div>
        <div className="mt-4" style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradConversations" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6B45FF" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6B45FF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradContainment" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
              />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              <Area
                type="monotone"
                dataKey="conversations"
                name="Conversations"
                stroke="#6B45FF"
                strokeWidth={2}
                fill="url(#gradConversations)"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="containment"
                name="Containment %"
                stroke="#22c55e"
                strokeWidth={2}
                fill="url(#gradContainment)"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
