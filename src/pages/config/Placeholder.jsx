import { Settings } from 'lucide-react'

export default function Placeholder({ title, description }) {
  return (
    <div className="p-7">
      <h1 className="text-xl font-bold text-gray-900">{title}</h1>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
      <div className="mt-8 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-16">
        <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-3">
          <Settings size={22} className="text-gray-300" />
        </div>
        <h3 className="text-sm font-semibold text-gray-600">{title} settings</h3>
        <p className="text-xs text-gray-400 mt-1 text-center max-w-xs">{description}</p>
        <button
          className="mt-5 px-4 py-2 rounded-lg text-sm font-semibold text-white"
          style={{ background: '#6B45FF' }}
        >
          Configure {title}
        </button>
      </div>
    </div>
  )
}
