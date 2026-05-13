import { FlaskConical } from 'lucide-react'

export default function Testing() {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-8">
      <h1 className="text-2xl font-bold text-gray-900">Testing</h1>
      <p className="text-sm text-gray-500 mt-1">Simulate and validate AI agent responses before going live.</p>
      <div className="mt-8 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-20">
        <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center mb-4">
          <FlaskConical size={28} className="text-gray-300" />
        </div>
        <h3 className="text-base font-semibold text-gray-700">Conversation simulator</h3>
        <p className="text-sm text-gray-400 mt-1 max-w-xs text-center">
          Test your AI agent against scripted scenarios and edge cases before deploying to production.
        </p>
        <button
          className="mt-5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
          style={{ background: '#6B45FF' }}
        >
          Start simulation
        </button>
      </div>
    </div>
  )
}
