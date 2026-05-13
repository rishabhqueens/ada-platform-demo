import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { Zap, TrendingUp, MessageSquare, ShoppingBag, X, Plus, Trash2 } from 'lucide-react'

// ─── CHART DATA (darker palette) ─────────────────────────────────────────────
const intentData = [
  { name: 'Back in stock', value: 342 },
  { name: 'Near delivery', value: 289 },
  { name: 'Delayed shipment', value: 241 },
  { name: 'Refund status', value: 198 },
  { name: 'Exchange status', value: 156 },
  { name: 'Price drop', value: 134 },
  { name: 'Wishlist on sale', value: 98 },
]

const channelData = [
  { name: 'Email', value: 52, color: '#3730a3' },
  { name: 'SMS', value: 31, color: '#166534' },
  { name: 'Push', value: 17, color: '#9a3412' },
]

const productsData = [
  { name: 'Align Leggings', value: 187 },
  { name: 'Define Jacket', value: 143 },
  { name: "Men's Training Top", value: 118 },
  { name: 'Swiftly Tech Tee', value: 96 },
  { name: 'Accessories', value: 74 },
]

const journeyData = [
  { stage: 'Pre-purchase', count: 189, color: '#3730a3' },
  { stage: 'Post-purchase', count: 312, color: '#166534' },
  { stage: 'Shipping', count: 441, color: '#1e40af' },
  { stage: 'Returns / Refunds', count: 267, color: '#9a3412' },
  { stage: 'Loyalty', count: 98, color: '#831843' },
]

const insightPanels = {
  'Back in stock': {
    products: ['Align Leggings (28)', 'Define Jacket (19)', 'Swiftly Tee (14)'],
    channels: 'Email 61%, SMS 29%, Push 10%',
    reduced: '184 repeat support contacts avoided',
    utterances: [
      '"Email me when this comes back in size 6."',
      '"Let me know when the black Align leggings are available."',
      '"Notify me if this jacket is restocked in medium."',
    ],
  },
  'Near delivery': {
    products: ['All active orders', 'Leggings category (42)', 'Jackets (31)'],
    channels: 'Email 55%, SMS 38%, Push 7%',
    reduced: '212 WISMO contacts avoided',
    utterances: [
      '"Let me know when my package is close."',
      '"Text me when my order is nearby."',
      '"Send me an alert when the delivery is almost here."',
    ],
  },
}

// ─── ADMIN CONTROLS DATA (industry-neutral) ───────────────────────────────────
const initialApproved = [
  { id: 1, name: 'Status update reminders', desc: 'Allow users to request notifications when a case, order, or request status changes.' },
  { id: 2, name: 'Follow-up notifications', desc: 'Let users schedule a follow-up reminder if an issue hasn\'t been resolved by a specific date.' },
  { id: 3, name: 'Availability alerts', desc: 'Notify users when a resource, product, slot, or service becomes available.' },
  { id: 4, name: 'Deadline reminders', desc: 'Send reminders for time-sensitive events like return windows, renewal dates, or appointment slots.' },
]

const initialDisapproved = [
  { id: 1, name: 'Promotional upsell messages', reason: 'Agent should not send marketing content on behalf of users without explicit consent.' },
  { id: 2, name: 'Third-party service alerts', reason: 'Automation scope limited to first-party interactions only.' },
]

// ─── ADD TYPE MODAL ───────────────────────────────────────────────────────────
function AddTypeModal({ listType, onSave, onClose }) {
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const isApproved = listType === 'approved'

  const handleSave = () => {
    if (!name.trim()) return
    onSave({ id: Date.now(), name: name.trim(), [isApproved ? 'desc' : 'reason']: desc.trim() })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold text-gray-900">
            {isApproved ? 'Add Approved Automation Type' : 'Add Disapproved Automation Type'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Automation type name <span className="text-red-400">*</span>
            </label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder={isApproved ? 'e.g. Appointment reminder notifications' : 'e.g. Bulk marketing blasts'}
              className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-violet-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              {isApproved ? 'Description' : 'Reason for disapproval'}{' '}
              <span className="text-gray-300">(optional)</span>
            </label>
            <textarea
              value={desc}
              onChange={e => setDesc(e.target.value)}
              rows={3}
              placeholder={isApproved
                ? 'Describe what this automation type allows users to set up...'
                : 'Explain why this request type should be blocked or redirected...'}
              className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 resize-none focus:outline-none focus:border-violet-400"
            />
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 border border-gray-200 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
          <button
            onClick={handleSave}
            className="flex-1 rounded-lg py-2 text-sm font-semibold text-white transition-colors"
            style={{ background: !name.trim() ? '#d1d5db' : '#6B45FF' }}
            onMouseEnter={e => { if (name.trim()) e.currentTarget.style.background = '#5B35EF' }}
            onMouseLeave={e => { if (name.trim()) e.currentTarget.style.background = '#6B45FF' }}
          >
            Save type
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── INSIGHT PANEL ────────────────────────────────────────────────────────────
function InsightPanel({ intent, onClose }) {
  const data = insightPanels[intent] || insightPanels['Back in stock']
  return (
    <div className="fixed inset-0 bg-black/30 flex items-end sm:items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 m-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-gray-900">{intent} — Insight Detail</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>
        <div className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-indigo-50 rounded-lg p-3">
              <p className="text-xs text-indigo-600 font-semibold">Support Contacts Avoided</p>
              <p className="text-sm font-semibold text-gray-800 mt-1">{data.reduced}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <p className="text-xs text-green-700 font-semibold">Preferred Channels</p>
              <p className="text-sm font-semibold text-gray-800 mt-1">{data.channels}</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Top products involved</p>
            {data.products.map(p => (
              <div key={p} className="flex items-center gap-2 py-1.5 border-b border-gray-50 last:border-0">
                <ShoppingBag size={13} className="text-gray-300" />
                <span className="text-gray-700">{p}</span>
              </div>
            ))}
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Example guest utterances</p>
            {data.utterances.map((u, i) => (
              <div key={i} className="bg-gray-50 rounded-lg px-3 py-2 mb-2 text-gray-600 italic text-xs">{u}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function CustomerAutomations() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [insightModal, setInsightModal] = useState(null)
  const [addModal, setAddModal] = useState(null) // 'approved' | 'disapproved'
  const [approvedTypes, setApprovedTypes] = useState(initialApproved)
  const [disapprovedTypes, setDisapprovedTypes] = useState(initialDisapproved)

  const handleAddType = (item) => {
    if (addModal === 'approved') setApprovedTypes(prev => [...prev, item])
    else setDisapprovedTypes(prev => [...prev, item])
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50">
      {addModal && <AddTypeModal listType={addModal} onSave={handleAddType} onClose={() => setAddModal(null)} />}
      {insightModal && <InsightPanel intent={insightModal} onClose={() => setInsightModal(null)} />}

      {/* Header */}
      <div className="px-8 pt-7 pb-4 border-b border-gray-100 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#EDE9FF' }}>
                <Zap size={14} style={{ color: '#6B45FF' }} />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Customer Automations</h1>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-violet-100 text-violet-700">New</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Understand what automation types users request through your AI agent, and control which are supported.
            </p>
          </div>
          <div className="flex gap-2">
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white shadow-sm">
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>Last 90 days</option>
            </select>
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white shadow-sm">
              <option>All channels</option>
              <option>Chat</option>
              <option>Email</option>
            </select>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 mt-4">
          {['dashboard', 'admin-controls'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="pb-3 text-sm font-medium border-b-2 transition-colors capitalize"
              style={{
                borderColor: activeTab === tab ? '#6B45FF' : 'transparent',
                color: activeTab === tab ? '#6B45FF' : '#6b7280',
              }}
            >
              {tab === 'admin-controls' ? 'Admin Controls' : 'Dashboard'}
            </button>
          ))}
        </div>
      </div>

      {/* ── DASHBOARD TAB ── */}
      {activeTab === 'dashboard' && (
        <div className="p-8 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Automations this week', sub: 'Total automation requests created by users', value: '1,247', icon: Zap, trend: '+23%', color: '#3730a3', bg: '#e0e7ff' },
              { label: 'Repeat contacts avoided', sub: 'Support contacts prevented by proactive notifications', value: '584', icon: MessageSquare, trend: '-18%', color: '#166534', bg: '#dcfce7' },
              { label: 'Top category', sub: 'Most requested automation type this period', value: 'Back in stock', icon: TrendingUp, color: '#1e40af', bg: '#dbeafe' },
              { label: 'Automation-triggered conversions', sub: 'Purchases or actions completed after an automation fires', value: '312', icon: ShoppingBag, trend: '+31%', color: '#9a3412', bg: '#ffedd5' },
            ].map((card) => (
              <div key={card.label} className="bg-gray-50 rounded-xl border border-gray-200 p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-600">{card.label}</span>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: card.bg }}>
                    <card.icon size={14} style={{ color: card.color }} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                {card.trend && (
                  <p className="text-xs mt-0.5 font-medium" style={{ color: card.trend.startsWith('+') ? '#166534' : '#9a3412' }}>
                    {card.trend} vs last period
                  </p>
                )}
                <p className="text-xs text-gray-400 mt-1.5 leading-tight">{card.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Top automation intents */}
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800">Top Automation Intents</h3>
              <p className="text-xs text-gray-400 mt-0.5 mb-4">Most frequently requested automation types by users this period</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={intentData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} axisLine={false} width={110} />
                  <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
                  <Bar dataKey="value" fill="#3730a3" radius={[0, 4, 4, 0]}
                    onClick={(d) => setInsightModal(d.name)}
                    className="cursor-pointer"
                  />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-400 mt-2">Click a bar to view insight detail</p>
            </div>

            {/* Preferred channels */}
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800">Preferred Notification Channels</h3>
              <p className="text-xs text-gray-400 mt-0.5 mb-2">Which channels users prefer for receiving automated notifications</p>
              <div style={{ height: 180 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={channelData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                      {channelData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 space-y-2">
                {channelData.map(ch => (
                  <div key={ch.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: ch.color }} />
                      <span className="text-gray-600">{ch.name}</span>
                    </div>
                    <span className="font-semibold text-gray-800">{ch.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Journey stage */}
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800">Automations by Journey Stage</h3>
              <p className="text-xs text-gray-400 mt-0.5 mb-4">Where in the customer journey automation requests are most concentrated</p>
              <div className="space-y-3">
                {journeyData.map(item => {
                  const max = Math.max(...journeyData.map(d => d.count))
                  const pct = Math.round((item.count / max) * 100)
                  return (
                    <div key={item.stage}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">{item.stage}</span>
                        <span className="font-semibold text-gray-800">{item.count}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: item.color }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Hotspots + outcomes */}
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-800">User Anxiety Hotspots</h3>
                <p className="text-xs text-gray-400 mt-0.5 mb-3">Situations where users most frequently request proactive notifications</p>
                <div className="space-y-2">
                  {[
                    { label: 'Delayed shipment', pct: 89, color: '#991b1b' },
                    { label: 'Refund status', pct: 76, color: '#9a3412' },
                    { label: 'Restock wait', pct: 68, color: '#854d0e' },
                    { label: 'Exchange confirmation', pct: 54, color: '#3730a3' },
                  ].map(item => (
                    <div key={item.label} className="flex items-center gap-3 text-sm">
                      <span className="text-gray-600 w-40 flex-shrink-0">{item.label}</span>
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${item.pct}%`, background: item.color }} />
                      </div>
                      <span className="text-xs font-medium text-gray-500 w-8 text-right">{item.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-800">Conversion & Retention Outcomes</h3>
                <p className="text-xs text-gray-400 mt-0.5 mb-3">Measurable results driven by automated notifications</p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <p className="text-lg font-bold text-indigo-700">34%</p>
                    <p className="text-xs text-gray-500 mt-0.5">Restock reminder conversion</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <p className="text-lg font-bold text-green-800">41%</p>
                    <p className="text-xs text-gray-500 mt-0.5">Price drop click-through</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <p className="text-lg font-bold text-blue-800">-22%</p>
                    <p className="text-xs text-gray-500 mt-0.5">WISMO contacts reduced</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Top products */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800">Top Products Generating Automations</h3>
            <p className="text-xs text-gray-400 mt-0.5 mb-4">Products most frequently cited in user automation requests this period</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={productsData} margin={{ top: 0, right: 20, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
                <Bar dataKey="value" fill="#166534" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── ADMIN CONTROLS TAB ── */}
      {activeTab === 'admin-controls' && (
        <div className="p-8">
          <div className="max-w-3xl space-y-6">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Automation Controls</h2>
              <p className="text-sm text-gray-500 mt-1">
                Define which automation request types your AI agent is allowed to set up on behalf of users, and which it should decline or redirect.
              </p>
            </div>

            {/* Approved types */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">Approved Automation Request Types</h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Automation types the AI agent is permitted to create on a user's behalf.
                  </p>
                </div>
                <button
                  onClick={() => setAddModal('approved')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white flex-shrink-0 transition-colors"
                  style={{ background: '#6B45FF' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
                >
                  <Plus size={12} />
                  Add approved type
                </button>
              </div>
              {approvedTypes.length === 0 && (
                <div className="px-5 py-8 text-center text-sm text-gray-400">
                  No approved automation types yet. Add one to let users create automations through the AI agent.
                </div>
              )}
              {approvedTypes.map((type, i) => (
                <div key={type.id} className={`px-5 py-4 flex items-start justify-between gap-4 group ${i < approvedTypes.length - 1 ? 'border-b border-gray-50' : ''}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <span className="text-green-700 text-[9px] font-bold">✓</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{type.name}</p>
                      {type.desc && <p className="text-xs text-gray-500 mt-0.5">{type.desc}</p>}
                    </div>
                  </div>
                  <button
                    onClick={() => setApprovedTypes(prev => prev.filter(t => t.id !== type.id))}
                    className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all mt-0.5 flex-shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            {/* Disapproved types */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">Disapproved Automation Request Types</h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Request types the AI agent should decline or redirect. Users asking for these will receive a fallback response.
                  </p>
                </div>
                <button
                  onClick={() => setAddModal('disapproved')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 flex-shrink-0 hover:border-gray-300 transition-colors"
                >
                  <Plus size={12} />
                  Add disapproved type
                </button>
              </div>
              {disapprovedTypes.length === 0 && (
                <div className="px-5 py-8 text-center text-sm text-gray-400">
                  No disapproved types defined. The agent will attempt all requests not explicitly blocked.
                </div>
              )}
              {disapprovedTypes.map((type, i) => (
                <div key={type.id} className={`px-5 py-4 flex items-start justify-between gap-4 group ${i < disapprovedTypes.length - 1 ? 'border-b border-gray-50' : ''}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <span className="text-red-600 text-[9px] font-bold">✕</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{type.name}</p>
                      {type.reason && <p className="text-xs text-gray-500 mt-0.5">{type.reason}</p>}
                    </div>
                  </div>
                  <button
                    onClick={() => setDisapprovedTypes(prev => prev.filter(t => t.id !== type.id))}
                    className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all mt-0.5 flex-shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            {/* Global settings */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Global Delivery Settings</h3>
              <div className="space-y-3">
                {[
                  { label: 'Allowed delivery channels', value: 'Email, SMS, Push' },
                  { label: 'Frequency cap', value: 'Max 3 notifications / week per user' },
                  { label: 'Opt-out policy', value: 'One-click unsubscribe required' },
                  { label: 'Unsupported request fallback', value: 'Offer to notify when available, or escalate' },
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0 text-sm">
                    <span className="text-gray-600">{item.label}</span>
                    <span className="text-gray-800 font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
