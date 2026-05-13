import { useNavigate } from 'react-router-dom'
import { FlaskConical, Plus, TrendingUp, Star, ArrowDown } from 'lucide-react'
import StatusPill from '../../components/StatusPill'

const tests = [
  {
    id: 'wt-001',
    name: 'Refund vs Exchange-First Flow',
    trial: 'Mar 1 – Mar 31, 2026',
    audience: 'Returning guests, order value > $75',
    status: 'Running',
    winner: 'Workflow B',
    updated: 'Mar 24, 2026',
  },
  {
    id: 'wt-002',
    name: 'Delayed Shipment — Empathy vs Action-First',
    trial: 'Feb 10 – Mar 10, 2026',
    audience: 'All guests, delayed by 3+ days',
    status: 'Completed',
    winner: 'Workflow A',
    updated: 'Mar 10, 2026',
  },
  {
    id: 'wt-003',
    name: 'Order Tracking — Self-Serve vs Agent Assist',
    trial: 'Mar 15 – Apr 15, 2026',
    audience: 'New guests only',
    status: 'Running',
    winner: 'No winner yet',
    updated: 'Mar 23, 2026',
  },
  {
    id: 'wt-004',
    name: 'VIP Cancellation — Retention Offer Flow',
    trial: 'Jan 15 – Feb 15, 2026',
    audience: 'VIP / loyalty tier guests',
    status: 'Completed',
    winner: 'Workflow B',
    updated: 'Feb 15, 2026',
  },
]

export default function WorkflowTestLab() {
  const navigate = useNavigate()

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#EDE9FF' }}>
              <FlaskConical size={16} style={{ color: '#6B45FF' }} />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Playbook Test Lab</h2>
            <span className="text-[10px] font-bold bg-violet-100 text-violet-600 px-1.5 py-0.5 rounded-full">New</span>
          </div>
          <p className="text-sm text-gray-500 mt-1.5 max-w-xl">
            Experiment with two playbook variants for the same customer scenario. Each test uses if/else trigger conditions to route users — priority rules resolve conflicts when a user matches both workflows.
          </p>
        </div>
        <button
          onClick={() => navigate('/config/playbooks/create-test')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors flex-shrink-0"
          style={{ background: '#6B45FF' }}
          onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
          onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
        >
          <Plus size={14} />
          Create Test
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-5">
        {['Date range', 'Status', 'Channel'].map(f => (
          <button key={f} className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:border-gray-300 shadow-sm">
            {f}
            <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Active tests', value: '2', icon: FlaskConical, color: '#6B45FF', bg: '#EDE9FF' },
          { label: 'Avg resolution lift', value: '+11.4%', icon: TrendingUp, color: '#22c55e', bg: '#dcfce7' },
          { label: 'CSAT delta', value: '+6.2 pts', icon: Star, color: '#f59e0b', bg: '#fef3c7' },
          { label: 'Escalation reduction', value: '-18%', icon: ArrowDown, color: '#3b82f6', bg: '#dbeafe' },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-500 font-medium">{card.label}</span>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: card.bg }}>
                <card.icon size={13} style={{ color: card.color }} />
              </div>
            </div>
            <p className="text-2xl font-bold" style={{ color: card.color }}>{card.value}</p>
          </div>
        ))}
      </div>

      {/* Tests table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Test name</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Trial period</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Trigger audience</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Status</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Winning workflow</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Updated</th>
            </tr>
          </thead>
          <tbody>
            {tests.map((test, i) => (
              <tr
                key={test.id}
                className={`border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${i === tests.length - 1 ? 'border-0' : ''}`}
                onClick={() => navigate(`/config/playbooks/test/${test.id}`)}
              >
                <td className="px-5 py-3.5 font-medium text-gray-800">{test.name}</td>
                <td className="px-5 py-3.5 text-gray-400 text-xs whitespace-nowrap">{test.trial}</td>
                <td className="px-5 py-3.5 text-gray-500 text-xs max-w-xs">{test.audience}</td>
                <td className="px-5 py-3.5">
                  <StatusPill status={test.status} size="xs" />
                </td>
                <td className="px-5 py-3.5">
                  <StatusPill status={test.winner} size="xs" />
                </td>
                <td className="px-5 py-3.5 text-gray-400 text-xs">{test.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
