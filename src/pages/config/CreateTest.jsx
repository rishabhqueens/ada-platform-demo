import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, X } from 'lucide-react'

const triggerAttributes = {
  'Customer Profile': [
    'Customer type (new / returning)',
    'Loyalty status (VIP / standard / inactive)',
    'Subscription tier',
    'Account age',
    'Order frequency',
    'Return history',
    'Business vs individual',
    'Fraud risk flag',
  ],
  'Conversation Context': [
    'Sentiment (calm / confused / frustrated / aggressive)',
    'Intent type',
    'Urgency level',
    'Repeated contact in last 7 days',
    'Previously escalated',
    'Channel',
  ],
  'Operational': [
    'Business hours vs after hours',
    'Human queue wait time',
    'API availability',
    'Existing open ticket',
    'Peak support period',
  ],
  'Commerce / Order': [
    'Order value range',
    'Product category',
    'Final sale item',
    'Discounted item',
    'Delayed shipment',
    'Near delivery',
    'Return window (active / expired)',
    'Inventory status (in stock / out / backordered)',
  ],
}

const operators = ['is', 'is not', 'contains', 'greater than', 'less than', 'is any of']

const savedPlaybooks = [
  'Refund Eligibility Check',
  'Exchange — Size Swap Flow',
  'Delayed Shipment Response',
  'Order Tracking & WISMO',
  'Cancellation Window Check',
  'VIP Guest Escalation Path',
  'Gift Card Redemption Guide',
  'Final Sale — No Return Policy',
]

const defaultAttr = 'Customer type (new / returning)'

function TriggerPanel({ label, color, bg, triggers, onAdd, onRemove, onUpdate }) {
  return (
    <div className="border border-gray-100 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full" style={{ background: color }} />
        <span className="text-xs font-bold uppercase tracking-wide" style={{ color }}>{label}</span>
      </div>
      <div className="space-y-2 mb-3">
        {triggers.map((trigger, idx) => (
          <div key={trigger.id} className="flex items-center gap-2">
            {idx === 0 ? (
              <span
                className="text-[10px] font-bold px-1.5 py-0.5 rounded flex-shrink-0"
                style={{ background: bg, color }}
              >
                IF
              </span>
            ) : (
              <select
                value={trigger.group}
                onChange={e => onUpdate(trigger.id, 'group', e.target.value)}
                className="border border-gray-200 rounded-lg px-1.5 py-1.5 text-xs text-gray-600 bg-white w-14 flex-shrink-0"
              >
                <option>AND</option>
                <option>OR</option>
              </select>
            )}
            <select
              value={trigger.attr}
              onChange={e => onUpdate(trigger.id, 'attr', e.target.value)}
              className="flex-1 border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-700 bg-white focus:outline-none focus:border-violet-400 min-w-0"
            >
              {Object.entries(triggerAttributes).map(([group, attrs]) => (
                <optgroup key={group} label={group}>
                  {attrs.map(a => <option key={a}>{a}</option>)}
                </optgroup>
              ))}
            </select>
            <select
              value={trigger.op}
              onChange={e => onUpdate(trigger.id, 'op', e.target.value)}
              className="border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-600 bg-white flex-shrink-0"
            >
              {operators.map(o => <option key={o}>{o}</option>)}
            </select>
            <input
              value={trigger.val}
              onChange={e => onUpdate(trigger.id, 'val', e.target.value)}
              placeholder="value"
              className="w-20 border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:border-violet-400 flex-shrink-0"
            />
            <button onClick={() => onRemove(trigger.id)} className="text-gray-300 hover:text-gray-500 flex-shrink-0">
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={onAdd}
        className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-dashed border-gray-300 text-gray-500 hover:border-violet-400 hover:text-violet-600 transition-colors"
      >
        <Plus size={12} />
        Add condition
      </button>
    </div>
  )
}

export default function CreateTest() {
  const navigate = useNavigate()
  const [triggersA, setTriggersA] = useState([
    { id: 1, attr: 'Customer type (new / returning)', op: 'is', val: 'Returning', group: 'IF' },
    { id: 2, attr: 'Loyalty status (VIP / standard / inactive)', op: 'is', val: 'VIP', group: 'OR' },
  ])
  const [triggersB, setTriggersB] = useState([
    { id: 3, attr: 'Order value range', op: 'greater than', val: '$75', group: 'IF' },
    { id: 4, attr: 'Return window (active / expired)', op: 'is', val: 'Active', group: 'AND' },
  ])
  const [defaultWorkflow, setDefaultWorkflow] = useState('Workflow A')
  const [guardrails, setGuardrails] = useState({ csat: 70, escalation: 25, sample: 200, notify: true })

  const makeAdd = (setter) => () =>
    setter(prev => [...prev, { id: Date.now(), attr: defaultAttr, op: 'is', val: '', group: 'AND' }])

  const makeRemove = (setter) => (id) =>
    setter(prev => prev.filter(t => t.id !== id))

  const makeUpdate = (setter) => (id, key, val) =>
    setter(prev => prev.map(t => t.id === id ? { ...t, [key]: val } : t))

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
        <h1 className="text-base font-bold text-gray-900">Create Playbook Test</h1>
      </div>

      <div className="px-7 py-6 max-w-4xl space-y-6">
        {/* Section A — Test basics */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold">A</span>
            Test Basics
          </h2>
          <div className="grid grid-cols-2 gap-5">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Test name</label>
              <input
                className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-violet-400"
                placeholder="e.g. 5-Step Refund vs 7-Step Exchange-First Flow"
                defaultValue="5-Step Refund vs 7-Step Exchange-First Flow"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Channel</label>
              <select className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:border-violet-400">
                <option>Chat</option>
                <option>Email</option>
                <option>Voice</option>
                <option>Social</option>
                <option>All channels</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Start date</label>
              <input type="date" defaultValue="2026-03-25" className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-violet-400" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">End date</label>
              <input type="date" defaultValue="2026-04-25" className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-violet-400" />
            </div>
          </div>
        </div>

        {/* Section B — Workflow variants */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-1 flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold">B</span>
            Workflow Variants
          </h2>
          <p className="text-xs text-gray-500 mb-4">Select a saved workflow for each variant, or configure manually below.</p>
          <div className="grid grid-cols-2 gap-5">
            {[
              {
                label: 'Workflow A',
                color: '#22c55e',
                bg: '#dcfce7',
                badge: '5 steps',
                name: 'Empathy-First Refund',
                desc: 'Lead with empathy, collect order ID, check eligibility, issue refund.',
                steps: ['Empathy acknowledgement', 'Collect order ID', 'Check refund eligibility', 'Issue refund', 'Confirm resolution'],
                defaultPlaybook: 'Refund Eligibility Check',
              },
              {
                label: 'Workflow B',
                color: '#6B45FF',
                bg: '#EDE9FF',
                badge: '7 steps',
                name: 'Exchange-First Refund',
                desc: 'Verify by email, look up order, offer exchange, confirm eligibility, process, fallback to refund if declined.',
                steps: ['Verify guest by email', 'Look up order history', 'Offer exchange option', 'Confirm exchange eligibility', 'Process exchange / fallback', 'Issue refund if declined', 'Confirm resolution'],
                defaultPlaybook: 'Exchange — Size Swap Flow',
              },
            ].map(wf => (
              <div key={wf.label} className="border border-gray-100 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full" style={{ background: wf.color }} />
                  <span className="text-xs font-bold uppercase tracking-wide" style={{ color: wf.color }}>{wf.label}</span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full" style={{ background: wf.bg, color: wf.color }}>{wf.badge}</span>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-500">Select saved workflow</label>
                    <select
                      className="mt-1 w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-gray-700 bg-white focus:outline-none focus:border-violet-400"
                      defaultValue={wf.defaultPlaybook}
                      onChange={e => {
                        if (e.target.value === '__new__') navigate('/config/playbooks')
                      }}
                    >
                      <option value="">— Select a saved workflow —</option>
                      {savedPlaybooks.map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                      <option value="__new__" style={{ color: '#6B45FF', fontWeight: 600 }}>＋ Add new workflow →</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500">Name</label>
                    <input defaultValue={wf.name} className="mt-1 w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-gray-700 focus:outline-none focus:border-violet-400" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500">Description</label>
                    <textarea defaultValue={wf.desc} rows={2} className="mt-1 w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-gray-600 resize-none focus:outline-none focus:border-violet-400" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Steps</label>
                    <div className="space-y-1.5">
                      {wf.steps.map((step, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: wf.bg + '66' }}>
                          <span className="w-5 h-5 rounded-full text-[9px] font-bold flex items-center justify-center flex-shrink-0 text-white" style={{ background: wf.color }}>{i + 1}</span>
                          <span className="text-xs text-gray-700">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section C — Trigger conditions */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-1 flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold">C</span>
            Trigger Conditions
          </h2>
          <p className="text-xs text-gray-500 mb-4">
            Define the conditions that route a customer to each workflow. Each panel operates independently — a customer matching <strong>Workflow A</strong> conditions is routed there; matching <strong>Workflow B</strong> conditions routes there. If a customer matches neither, the default fallback in Section D applies.
          </p>
          <div className="space-y-4">
            <TriggerPanel
              label="Workflow A"
              color="#22c55e"
              bg="#dcfce7"
              triggers={triggersA}
              onAdd={makeAdd(setTriggersA)}
              onRemove={makeRemove(setTriggersA)}
              onUpdate={makeUpdate(setTriggersA)}
            />
            <div className="h-px bg-gray-100" />
            <TriggerPanel
              label="Workflow B"
              color="#6B45FF"
              bg="#EDE9FF"
              triggers={triggersB}
              onAdd={makeAdd(setTriggersB)}
              onRemove={makeRemove(setTriggersB)}
              onUpdate={makeUpdate(setTriggersB)}
            />
          </div>
        </div>

        {/* Section D — Default fallback workflow */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-1 flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold">D</span>
            Default Fallback Workflow
          </h2>
          <p className="text-xs text-gray-500 mb-4">
            If a customer's conversation doesn't match any trigger condition above, they will be routed to the following workflow by default.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Route unmatched customers to</span>
            <select
              value={defaultWorkflow}
              onChange={e => setDefaultWorkflow(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium bg-white focus:outline-none focus:border-violet-400"
              style={{
                color: defaultWorkflow === 'Workflow A' ? '#166534' : '#5b21b6',
                borderColor: defaultWorkflow === 'Workflow A' ? '#86efac' : '#c4b5fd',
                background: defaultWorkflow === 'Workflow A' ? '#f0fdf4' : '#faf5ff',
              }}
            >
              <option value="Workflow A">Workflow A</option>
              <option value="Workflow B">Workflow B</option>
            </select>
          </div>
        </div>

        {/* Section E — Guardrails */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-1 flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold">E</span>
            Guardrails
          </h2>
          <p className="text-xs text-gray-500 mb-5">Auto-stop or alert conditions to protect the customer experience during the test.</p>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-semibold text-gray-500">Stop test if CSAT drops below</label>
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="number"
                  value={guardrails.csat}
                  onChange={e => setGuardrails(g => ({ ...g, csat: e.target.value }))}
                  className="w-20 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-violet-400"
                />
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500">Stop test if escalation rate rises above</label>
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="number"
                  value={guardrails.escalation}
                  onChange={e => setGuardrails(g => ({ ...g, escalation: e.target.value }))}
                  className="w-20 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-violet-400"
                />
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500">Minimum sample size before declaring winner</label>
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="number"
                  value={guardrails.sample}
                  onChange={e => setGuardrails(g => ({ ...g, sample: e.target.value }))}
                  className="w-24 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-violet-400"
                />
                <span className="text-sm text-gray-500">conversations</span>
              </div>
            </div>
            <div className="flex items-start gap-3 pt-5">
              <input
                type="checkbox"
                checked={guardrails.notify}
                onChange={e => setGuardrails(g => ({ ...g, notify: e.target.checked }))}
                className="mt-1 accent-violet-600"
              />
              <label className="text-xs text-gray-600">
                Notify admin if a workflow underperforms for 3 consecutive days
              </label>
            </div>
          </div>
        </div>

        {/* Section F — Launch */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold">F</span>
            Launch Test
          </h2>
          <div className="bg-violet-50 rounded-lg p-4 mb-5 text-xs text-violet-700 border border-violet-100">
            <strong>Ready to launch?</strong> Customers matching Workflow A conditions will be routed to Workflow A; those matching Workflow B conditions to Workflow B. Customers matching neither will fall back to <strong>{defaultWorkflow}</strong>. Results will be visible in the Playbook Test Lab.
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/config/playbooks')}
              className="px-5 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Save Draft
            </button>
            <button
              onClick={() => navigate('/config/playbooks')}
              className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors"
              style={{ background: '#6B45FF' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
              onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
            >
              Start Test
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
