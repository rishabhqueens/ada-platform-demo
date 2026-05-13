import { MessageSquare, Search } from 'lucide-react'
import StatusPill from '../components/StatusPill'

const convos = [
  { id: 'C-9821', guest: 'Sarah M.', issue: 'Order tracking inquiry', channel: 'Chat', status: 'Resolved', time: '2 min ago' },
  { id: 'C-9820', guest: 'James K.', issue: 'Return request for Align leggings', channel: 'Chat', status: 'Active', time: '5 min ago' },
  { id: 'C-9819', guest: 'Priya T.', issue: 'Delayed shipment follow-up', channel: 'Email', status: 'Escalated', time: '12 min ago' },
  { id: 'C-9818', guest: 'Carlos B.', issue: 'Exchange size inquiry', channel: 'Chat', status: 'Resolved', time: '18 min ago' },
  { id: 'C-9817', guest: 'Emma L.', issue: 'Refund status check', channel: 'Chat', status: 'Resolved', time: '24 min ago' },
  { id: 'C-9816', guest: 'Noah W.', issue: 'Back in stock notification setup', channel: 'Chat', status: 'Resolved', time: '31 min ago' },
  { id: 'C-9815', guest: 'Aisha P.', issue: 'Membership tier question', channel: 'Social', status: 'Active', time: '45 min ago' },
]

const statusMap = { Resolved: 'active', Active: 'running', Escalated: 'paused' }

export default function Convos() {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Conversations</h1>
          <p className="text-sm text-gray-500 mt-1">Browse and review all customer conversations handled by your AI agent.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm">
          <Search size={14} className="text-gray-400" />
          <input className="text-sm outline-none text-gray-600 w-48 placeholder:text-gray-400" placeholder="Search conversations..." />
        </div>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">ID</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Guest</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Issue</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Channel</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Status</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {convos.map((c) => (
              <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer">
                <td className="px-5 py-3.5 text-gray-400 font-mono text-xs">{c.id}</td>
                <td className="px-5 py-3.5 font-medium text-gray-800">{c.guest}</td>
                <td className="px-5 py-3.5 text-gray-600">{c.issue}</td>
                <td className="px-5 py-3.5 text-gray-500">{c.channel}</td>
                <td className="px-5 py-3.5">
                  <StatusPill status={c.status} size="xs" />
                </td>
                <td className="px-5 py-3.5 text-gray-400 text-xs">{c.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
