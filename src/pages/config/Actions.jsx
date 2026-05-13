import { useState } from 'react'
import { Plus } from 'lucide-react'
import Toggle from '../../components/Toggle'

const actions = [
  { id: 1, name: "Get guest's order information", desc: 'Retrieve and share information on the guest\'s order status including the tracking url.', availability: 'Everyone', api: 'lululemon.myshopify.com', usedIn: 'Order Tracking, Refund', active: true },
  { id: 2, name: 'Find guest by email', desc: 'Use the guest\'s email address to search for their profile.', availability: 'Everyone', api: 'run.mocky.io', usedIn: 'Refund Flow, Exchange', active: true },
  { id: 3, name: 'Update guest address', desc: 'Retrieve the guest\'s customer_id and update their address.', availability: 'Everyone', api: 'your-store.myshopify.com', usedIn: '—', active: false },
  { id: 4, name: 'Issue refund for guest', desc: 'When a guest asks for a refund, use the order_id they provide to process the refund.', availability: 'Everyone', api: 'run.mocky.io', usedIn: 'Refund Flow', active: true },
  { id: 5, name: 'Process exchange request', desc: 'Initiate an exchange for an item in the guest\'s order.', availability: 'Everyone', api: 'lululemon.myshopify.com', usedIn: 'Exchange Flow', active: true },
  { id: 6, name: "List guest's orders", desc: 'Ask for the guest\'s email address and retrieve their order list.', availability: 'Everyone', api: 'run.mocky.io', usedIn: 'Order Tracking', active: true },
]

export default function Actions() {
  const [actionStates, setActionStates] = useState(
    Object.fromEntries(actions.map(a => [a.id, a.active]))
  )
  const activeCount = Object.values(actionStates).filter(Boolean).length

  return (
    <div className="p-7">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Actions</h1>
          <p className="text-sm text-gray-500 mt-1 max-w-xl">
            Let your AI agent interact with other systems. Actions may include: getting guest info, order lookup, submitting cases, etc.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">Active Actions: <strong className="text-gray-800">{activeCount}/{actions.length}</strong></span>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
            style={{ background: '#6B45FF' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
            onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
          >
            <Plus size={14} />
            New Action
          </button>
        </div>
      </div>

      <div className="mt-5 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="w-8 px-5 py-3"><input type="checkbox" className="accent-violet-600" /></th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Action</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Availability</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">API</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Used in</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Active</th>
            </tr>
          </thead>
          <tbody>
            {actions.map((action, i) => (
              <tr key={action.id} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${i === actions.length - 1 ? 'border-0' : ''}`}>
                <td className="px-5 py-3"><input type="checkbox" className="accent-violet-600" /></td>
                <td className="px-4 py-3.5">
                  <p className="font-medium text-gray-800">{action.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5 max-w-xs">{action.desc}</p>
                </td>
                <td className="px-4 py-3.5 text-gray-500 text-xs">{action.availability}</td>
                <td className="px-4 py-3.5 text-gray-400 text-xs font-mono">{action.api}</td>
                <td className="px-4 py-3.5 text-gray-500 text-xs">{action.usedIn}</td>
                <td className="px-4 py-3.5">
                  <Toggle
                    checked={actionStates[action.id]}
                    onChange={() => setActionStates(prev => ({ ...prev, [action.id]: !prev[action.id] }))}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
