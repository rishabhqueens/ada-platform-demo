import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle, AlertTriangle, Trophy } from 'lucide-react'
import StatusPill from '../../components/StatusPill'

const metrics = [
  { label: 'Resolution rate', a: '78%', b: '86%', better: 'b' },
  { label: 'CSAT score', a: '74', b: '80', better: 'b' },
  { label: 'Containment rate', a: '82%', b: '88%', better: 'b' },
  { label: 'Escalation rate', a: '18%', b: '9%', better: 'b' },
  { label: 'Repeat contact rate', a: '22%', b: '14%', better: 'b' },
  { label: 'Avg handling time', a: '4m 12s', b: '3m 38s', better: 'b' },
  { label: 'Sample size', a: '421', b: '419', better: null },
]

const stepsA = [
  { name: 'Empathy acknowledgement', pct: 100, drop: 0 },
  { name: 'Collect order ID', pct: 87, drop: 13 },
  { name: 'Check refund eligibility', pct: 74, drop: 13 },
  { name: 'Issue refund', pct: 69, drop: 5 },
  { name: 'Confirm resolution', pct: 65, drop: 4 },
]

const stepsB = [
  { name: 'Verify guest by email', pct: 100, drop: 0 },
  { name: 'Look up order history', pct: 93, drop: 7 },
  { name: 'Offer exchange option', pct: 85, drop: 8 },
  { name: 'Confirm exchange eligibility', pct: 79, drop: 6 },
  { name: 'Process exchange / fallback', pct: 74, drop: 5 },
  { name: 'Issue refund if declined', pct: 70, drop: 4 },
  { name: 'Confirm resolution', pct: 67, drop: 3 },
]

const insights = [
  { emoji: '✅', text: 'Workflow B performs better for returning guests with VIP status (+9 CSAT pts)' },
  { emoji: '📉', text: 'Workflow B reduces escalations for frustrated sentiment guests by 14%' },
  { emoji: '⚠️', text: 'New guests drop off more during email verification in Workflow B' },
  { emoji: '💡', text: 'High-value orders (>$150) show stronger resolution lift with Workflow B' },
]

function StepFunnel({ steps, color, label }) {
  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full" style={{ background: color }} />
        <span className="text-xs font-bold uppercase tracking-wide" style={{ color }}>{label}</span>
      </div>
      <div className="space-y-2">
        {steps.map((step, i) => (
          <div key={i}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-600">{step.name}</span>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-800">{step.pct}%</span>
                {step.drop > 0 && (
                  <span className="text-red-400">-{step.drop}%</span>
                )}
              </div>
            </div>
            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${step.pct}%`, background: color, opacity: 0.85 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TestDetail() {
  const navigate = useNavigate()

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-7 py-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/config/playbooks')}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Playbook Test Lab
        </button>
        <span className="text-gray-300">/</span>
        <h1 className="text-base font-bold text-gray-900">5-Step Refund vs 7-Step Exchange-First Flow</h1>
      </div>

      <div className="px-7 py-6 space-y-6">
        {/* Top summary */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <StatusPill status="Running" />
                <span className="text-xs text-gray-400">Trial: Mar 1 – Mar 31, 2026</span>
                <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Chat</span>
              </div>
              <div className="flex gap-3 flex-wrap">
                <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">Returning guests</span>
                <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">Order value &gt; $75</span>
                <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-full text-xs">✓ Guardrails active</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0 ml-4">
              <p className="text-xs text-gray-400 mb-1">Trial progress</p>
              <div className="w-40 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: '77%', background: '#6B45FF' }} />
              </div>
              <p className="text-xs text-gray-500 mt-1">24 of 31 days (77%)</p>
            </div>
          </div>
        </div>

        {/* Metric comparison */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-900">Workflow A vs Workflow B — Performance Metrics</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Metric</th>
                <th className="text-center text-xs font-semibold px-5 py-3" style={{ color: '#22c55e' }}>Workflow A (5-Step Refund)</th>
                <th className="text-center text-xs font-semibold px-5 py-3" style={{ color: '#6B45FF' }}>Workflow B (7-Step Exchange-First)</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map((m, i) => (
                <tr key={m.label} className={`border-b border-gray-50 ${i === metrics.length - 1 ? 'border-0' : ''}`}>
                  <td className="px-5 py-3 text-gray-600">{m.label}</td>
                  <td
                    className="px-5 py-3 text-center font-semibold"
                    style={{ color: m.better === 'a' ? '#22c55e' : '#374151' }}
                  >
                    {m.a}
                    {m.better === 'a' && <span className="ml-1.5 text-xs">✓</span>}
                  </td>
                  <td
                    className="px-5 py-3 text-center font-semibold"
                    style={{ color: m.better === 'b' ? '#6B45FF' : '#374151', background: m.better === 'b' ? '#faf8ff' : undefined }}
                  >
                    {m.b}
                    {m.better === 'b' && <span className="ml-1.5 text-xs">✓</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Step-level breakdown */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Step-Level Funnel Breakdown</h2>
          <div className="flex gap-8">
            <StepFunnel steps={stepsA} color="#22c55e" label="Workflow A" />
            <div className="w-px bg-gray-100" />
            <StepFunnel steps={stepsB} color="#6B45FF" label="Workflow B" />
          </div>
        </div>

        {/* Trigger segment insights */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">Trigger Segment Insights</h2>
          <div className="space-y-2.5">
            {insights.map((ins, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 text-sm text-gray-700">
                <span className="text-base flex-shrink-0">{ins.emoji}</span>
                <span>{ins.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Winner card */}
        <div className="bg-white rounded-xl border-2 border-violet-200 p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: '#EDE9FF' }}>
              <Trophy size={20} style={{ color: '#6B45FF' }} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-sm font-bold text-gray-900">Recommended: Workflow B</h2>
                <StatusPill status="Workflow B" size="xs" />
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong>Workflow B (Exchange-First)</strong> is recommended for broader rollout for refund and return issues among returning guests because it improves CSAT by <strong>6 points</strong>, reduces escalations by <strong>9%</strong>, and achieves an 8% higher resolution rate while cutting average handling time by 34 seconds.
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
                  style={{ background: '#6B45FF' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
                >
                  Roll out Workflow B
                </button>
                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                  Continue test
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
