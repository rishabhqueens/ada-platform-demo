import { BarChart2 } from 'lucide-react'

export default function Analytics() {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-8">
      <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
      <p className="text-sm text-gray-500 mt-1">Deep-dive reporting on your AI agent's performance.</p>
      <div className="mt-8 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-20">
        <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center mb-4">
          <BarChart2 size={28} className="text-gray-300" />
        </div>
        <h3 className="text-base font-semibold text-gray-700">Advanced analytics coming soon</h3>
        <p className="text-sm text-gray-400 mt-1 max-w-xs text-center">
          Detailed conversation funnels, segment breakdowns, and custom report builder.
        </p>
      </div>
    </div>
  )
}
