import { useNavigate, useLocation } from 'react-router-dom'
import { Home, BarChart2, MessageSquare, FlaskConical, Zap, Settings } from 'lucide-react'

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: BarChart2, label: 'Analytics', path: '/analytics' },
  { icon: MessageSquare, label: 'Convos', path: '/convos' },
  { icon: FlaskConical, label: 'Testing', path: '/testing' },
  { icon: Zap, label: 'Automations', path: '/customer-automations', isNew: true },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <div
      className="flex flex-col h-screen flex-shrink-0"
      style={{ width: 64, background: '#111111' }}
    >
      {/* Logo */}
      <div className="flex items-center justify-center pt-4 pb-3">
        <div className="w-9 h-9 rounded-lg overflow-hidden flex items-center justify-center bg-white/10">
          <img
            src="/ada_cx_logo.jpeg"
            alt="Ada"
            className="w-7 h-7 object-contain"
            style={{ filter: 'invert(1)' }}
          />
        </div>
      </div>

      {/* Main nav */}
      <nav className="flex-1 flex flex-col gap-0.5 px-2 pt-1">
        {navItems.map(({ icon: Icon, label, path, isNew }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            title={label}
            className="relative flex flex-col items-center gap-1 px-1 py-2.5 rounded-lg transition-all duration-150 group"
            style={{
              background: isActive(path) ? 'rgba(255,255,255,0.12)' : 'transparent',
              color: isActive(path) ? '#ffffff' : '#9ca3af',
            }}
            onMouseEnter={(e) => {
              if (!isActive(path)) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
              if (!isActive(path)) e.currentTarget.style.color = '#d1d5db'
            }}
            onMouseLeave={(e) => {
              if (!isActive(path)) e.currentTarget.style.background = 'transparent'
              if (!isActive(path)) e.currentTarget.style.color = '#9ca3af'
            }}
          >
            {isNew && (
              <span
                className="badge-pulse absolute -top-0.5 -right-0.5 text-white font-bold rounded-full leading-none"
                style={{ background: '#5B35EF', fontSize: 7, padding: '1.5px 4px' }}
              >
                NEW
              </span>
            )}
            <Icon size={18} strokeWidth={1.75} />
            <span
              className="text-center font-medium leading-tight"
              style={{ fontSize: 9 }}
            >
              {label}
            </span>
          </button>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="flex flex-col items-center gap-1 px-2 pb-3">
        {/* Config */}
        <button
          onClick={() => navigate('/config')}
          title="Config"
          className="relative flex flex-col items-center gap-1 px-1 py-2.5 rounded-lg w-full transition-all duration-150"
          style={{
            background: isActive('/config') ? 'rgba(255,255,255,0.12)' : 'transparent',
            color: isActive('/config') ? '#ffffff' : '#9ca3af',
          }}
          onMouseEnter={(e) => {
            if (!isActive('/config')) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
            if (!isActive('/config')) e.currentTarget.style.color = '#d1d5db'
          }}
          onMouseLeave={(e) => {
            if (!isActive('/config')) e.currentTarget.style.background = 'transparent'
            if (!isActive('/config')) e.currentTarget.style.color = '#9ca3af'
          }}
        >
          <span
            className="badge-pulse absolute -top-0.5 -right-0.5 text-white font-bold rounded-full leading-none"
            style={{ background: '#5B35EF', fontSize: 7, padding: '1.5px 4px' }}
          >
            NEW
          </span>
          <Settings size={18} strokeWidth={1.75} />
          <span className="font-medium" style={{ fontSize: 9 }}>Config</span>
        </button>

        {/* Test AI Agent */}
        <button
          className="w-full mt-1 rounded-lg py-2 flex flex-col items-center leading-tight font-semibold text-white transition-all"
          style={{ background: '#6B45FF', fontSize: 9 }}
          onMouseEnter={(e) => (e.currentTarget.style.background = '#5B35EF')}
          onMouseLeave={(e) => (e.currentTarget.style.background = '#6B45FF')}
        >
          <span>Test AI</span>
          <span>Agent</span>
        </button>

        {/* User avatar */}
        <div
          className="w-8 h-8 mt-1 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
          style={{ background: '#f97316' }}
        >
          R
        </div>

        {/* Ada wordmark */}
        <span className="text-gray-600 font-bold tracking-widest mt-0.5" style={{ fontSize: 10 }}>
          ada
        </span>
      </div>
    </div>
  )
}
