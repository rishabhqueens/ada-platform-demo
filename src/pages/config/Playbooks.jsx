import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Plus, Upload, ChevronRight, Shield, RefreshCw, X } from 'lucide-react'
import Toggle from '../../components/Toggle'
import WorkflowTestLab from './WorkflowTestLab'

const templates = [
  {
    icon: Shield,
    color: '#6B45FF',
    bg: '#EDE9FF',
    title: 'Refund & Return Flow',
    desc: 'Guide guests through refund eligibility checks and initiate returns seamlessly.',
  },
  {
    icon: RefreshCw,
    color: '#3b82f6',
    bg: '#dbeafe',
    title: 'Exchange Resolution',
    desc: 'Handle size or style exchanges with automated eligibility and fulfillment steps.',
  },
  {
    icon: FileText,
    color: '#f97316',
    bg: '#ffedd5',
    title: 'Delayed Shipment Handler',
    desc: 'Proactively manage delayed shipment inquiries with empathy-first messaging.',
  },
]

const playbooks = [
  { id: 1, name: 'Refund Eligibility Check', availability: 'Everyone', edited: 'Mar 22, 2026', by: 'Rishabh U.', active: true },
  { id: 2, name: 'Exchange — Size Swap Flow', availability: 'Everyone', edited: 'Mar 19, 2026', by: 'Rishabh U.', active: true },
  { id: 3, name: 'Delayed Shipment Response', availability: 'Everyone', edited: 'Mar 17, 2026', by: 'Rishabh U.', active: true },
  { id: 4, name: 'Order Tracking & WISMO', availability: 'Everyone', edited: 'Mar 14, 2026', by: 'Rishabh U.', active: true },
  { id: 5, name: 'Cancellation Window Check', availability: 'Everyone', edited: 'Mar 10, 2026', by: 'Rishabh U.', active: false },
  { id: 6, name: 'VIP Guest Escalation Path', availability: 'VIP Members', edited: 'Mar 6, 2026', by: 'Rishabh U.', active: true },
  { id: 7, name: 'Gift Card Redemption Guide', availability: 'Everyone', edited: 'Feb 28, 2026', by: 'Rishabh U.', active: true },
  { id: 8, name: 'Final Sale — No Return Policy', availability: 'Everyone', edited: 'Feb 22, 2026', by: 'Rishabh U.', active: true },
]

function NewPlaybookModal({ onClose }) {
  const [step, setStep] = useState('choose')
  const [genText, setGenText] = useState('')

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-gray-900">
            {step === 'choose' && 'Create your first Playbook'}
            {step === 'generate' && 'Generate a Playbook'}
            {step === 'upload' && 'Upload a PDF'}
            {step === 'scratch' && 'New Playbook'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>

        {step === 'choose' && (
          <div className="space-y-3">
            <button onClick={() => setStep('generate')} className="w-full flex items-start gap-4 p-4 border border-gray-200 rounded-xl hover:border-violet-300 hover:bg-violet-50 transition-colors text-left">
              <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <FileText size={18} className="text-violet-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">Generate a Playbook</p>
                <p className="text-xs text-gray-500 mt-0.5">Describe a procedure and generate the instructions automatically.</p>
              </div>
            </button>
            <button onClick={() => setStep('upload')} className="w-full flex items-start gap-4 p-4 border border-gray-200 rounded-xl hover:border-violet-300 hover:bg-violet-50 transition-colors text-left">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Upload size={18} className="text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">Import an existing procedure</p>
                <p className="text-xs text-gray-500 mt-0.5">Turn an existing PDF into a Playbook.</p>
              </div>
            </button>
            <button onClick={() => setStep('scratch')} className="w-full flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-violet-300 hover:bg-violet-50 transition-colors text-left">
              <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Plus size={18} className="text-gray-500" />
              </div>
              <p className="font-semibold text-gray-800 text-sm">Start from scratch</p>
            </button>
          </div>
        )}

        {step === 'generate' && (
          <div>
            <p className="text-sm text-gray-500 mb-3">Describe your procedure in a few sentences</p>
            <textarea
              value={genText}
              onChange={e => setGenText(e.target.value)}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-700 resize-none focus:outline-none focus:border-violet-400"
              rows={4}
              placeholder="e.g. Help guests refund their order if it was placed within 30 days..."
            />
            <div className="flex justify-end mt-4">
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white transition-colors"
                style={{ background: genText ? '#6B45FF' : '#d1d5db', color: genText ? 'white' : '#9ca3af' }}
              >
                Generate
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {step === 'upload' && (
          <div>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 flex flex-col items-center text-center hover:border-violet-300 transition-colors">
              <div className="w-14 h-14 rounded-full border-2 border-green-400 flex items-center justify-center mb-3">
                <svg className="w-7 h-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-sm text-gray-500">Choose a file or drag & drop it here</p>
              <button className="mt-4 px-5 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">Browse</button>
            </div>
          </div>
        )}

        {step === 'scratch' && (
          <div>
            <div className="mb-4">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</label>
              <input
                className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-violet-400"
                placeholder="e.g. Order refund"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Instructions</label>
              <div className="mt-2 bg-gray-50 rounded-xl p-4 border border-gray-100 text-sm text-gray-600 space-y-2">
                <p>1. Ask the guest for their order ID</p>
                <p>2. Look up the order using <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs font-medium">⚡ get_order_info</span></p>
                <p>3. Confirm the item they want to return</p>
                <p>4. Process the refund using <span className="bg-pink-100 text-pink-700 px-2 py-0.5 rounded text-xs font-medium">⚡ issue_refund</span></p>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={onClose} className="flex-1 border border-gray-200 rounded-lg py-2 text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={onClose} className="flex-1 rounded-lg py-2 text-sm font-semibold text-white" style={{ background: '#6B45FF' }}>Save Playbook</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Playbooks() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('playbooks')
  const [showModal, setShowModal] = useState(false)
  const [playbookStates, setPlaybookStates] = useState(
    Object.fromEntries(playbooks.map(p => [p.id, p.active]))
  )

  const togglePlaybook = id => setPlaybookStates(prev => ({ ...prev, [id]: !prev[id] }))

  return (
    <div className="p-7">
      {showModal && <NewPlaybookModal onClose={() => setShowModal(false)} />}

      <div className="flex items-start justify-between mb-2">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Playbooks</h1>
          <p className="text-sm text-gray-500 mt-1">
            Create and manage step-by-step procedures your AI agent follows to resolve guest issues.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <Upload size={14} />
            Import PDF
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
            style={{ background: '#6B45FF' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
            onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
          >
            <Plus size={14} />
            New Playbook
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200 mt-5 mb-5">
        {[
          { key: 'playbooks', label: 'Playbooks' },
          { key: 'test-lab', label: 'Playbook Test Lab', isNew: true },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className="pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2"
            style={{
              borderColor: tab === t.key ? '#6B45FF' : 'transparent',
              color: tab === t.key ? '#6B45FF' : '#6b7280',
              marginBottom: -1,
            }}
          >
            {t.label}
            {t.isNew && (
              <span className="badge-pulse text-[10px] font-bold bg-violet-600 text-white px-1.5 py-0.5 rounded-full">New</span>
            )}
          </button>
        ))}
      </div>

      {tab === 'playbooks' && (
        <>
          {/* Suggested templates */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700">Suggested templates</h3>
              <button className="text-sm text-violet-600 hover:underline">Show all</button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {templates.map((t) => (
                <div
                  key={t.title}
                  className="bg-white border border-gray-100 rounded-xl p-4 hover:border-violet-200 hover:shadow-sm transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: t.bg }}>
                      <t.icon size={15} style={{ color: t.color }} />
                    </div>
                    <p className="text-sm font-semibold text-gray-800">{t.title}</p>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Playbook</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Availability</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Last edited</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Edited by</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Active</th>
                </tr>
              </thead>
              <tbody>
                {playbooks.map((pb, i) => (
                  <tr
                    key={pb.id}
                    className={`border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${i === playbooks.length - 1 ? 'border-0' : ''}`}
                  >
                    <td className="px-5 py-3.5 font-medium text-gray-800">{pb.name}</td>
                    <td className="px-5 py-3.5 text-gray-500 text-xs">{pb.availability}</td>
                    <td className="px-5 py-3.5 text-gray-400 text-xs">{pb.edited}</td>
                    <td className="px-5 py-3.5 text-gray-500 text-xs">{pb.by}</td>
                    <td className="px-5 py-3.5">
                      <Toggle checked={playbookStates[pb.id]} onChange={() => togglePlaybook(pb.id)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'test-lab' && <WorkflowTestLab />}
    </div>
  )
}
