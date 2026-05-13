import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { MessageSquare } from 'lucide-react'

const aiAgentItems = [
  { label: 'Knowledge', path: '/config/knowledge' },
  { label: 'Playbooks', path: '/config/playbooks', isNew: true },
  { label: 'Greeting', path: '/config/greeting' },
  { label: 'Actions', path: '/config/actions' },
  { label: 'Processes', path: '/config/processes' },
  { label: 'Handoffs', path: '/config/handoffs' },
  { label: 'CSAT', path: '/config/csat' },
  { label: 'Coaching', path: '/config/coaching' },
  { label: 'Settings', path: '/config/settings' },
  { label: 'Brand Intelligence', path: '/config/brand-intelligence', isNew: true },
]

const channelItems = [
  { label: 'Chat', path: '/config/chat' },
  { label: 'Email', path: '/config/email' },
  { label: 'Social', path: '/config/social' },
  { label: 'Voice', path: '/config/voice' },
]

const platformItems = [
  { label: 'API Keys', path: '/config/api-keys' },
  { label: 'Apps', path: '/config/apps' },
  { label: 'Webhooks', path: '/config/webhooks' },
]

function NavGroup({ title, items }) {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="mb-4">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-1">{title}</p>
      {items.map(item => {
        const active = location.pathname.startsWith(item.path)
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex items-center justify-between w-full text-left px-3 py-2 rounded-lg text-sm transition-colors"
            style={{
              background: active ? '#EDE9FF' : 'transparent',
              color: active ? '#6B45FF' : '#374151',
              fontWeight: active ? 600 : 400,
            }}
            onMouseEnter={e => {
              if (!active) e.currentTarget.style.background = '#f9fafb'
            }}
            onMouseLeave={e => {
              if (!active) e.currentTarget.style.background = 'transparent'
            }}
          >
            <span>{item.label}</span>
            {item.isNew && (
              <span className="text-[10px] font-bold bg-violet-100 text-violet-600 px-1.5 py-0.5 rounded-full">New</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export default function ConfigLayout() {
  return (
    <div className="flex flex-1 h-full overflow-hidden">
      {/* Config secondary sidebar */}
      <div
        className="flex flex-col h-full flex-shrink-0 border-r border-gray-100 py-4 overflow-y-auto"
        style={{ width: 208, background: '#ffffff' }}
      >
        <div className="px-3 mb-4">
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-widest">Configuration</h2>
        </div>
        <NavGroup title="AI Agent" items={aiAgentItems} />
        <NavGroup title="Channels" items={channelItems} />
        <NavGroup title="Platform" items={platformItems} />

        {/* Test AI Agent button at bottom */}
        <div className="mt-auto px-3 pb-2 pt-4">
          <button
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors"
            style={{ background: '#6B45FF' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
            onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
          >
            <MessageSquare size={14} />
            Test AI Agent
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <Outlet />
      </div>
    </div>
  )
}
