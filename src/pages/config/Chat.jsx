import { useState } from 'react'
import Toggle from '../../components/Toggle'

const tabs = ['Appearance', 'Installation', 'Launch', 'Data & privacy', 'Proactives']

export default function Chat() {
  const [activeTab, setActiveTab] = useState('Appearance')
  const [agentName, setAgentName] = useState('Lief')
  const [description, setDescription] = useState('Your virtual shopping guide from Lululemon')
  const [showPrivacy, setShowPrivacy] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [fileUploads, setFileUploads] = useState(true)
  const [emailTranscript, setEmailTranscript] = useState(true)
  const [downloadTranscript, setDownloadTranscript] = useState(true)

  return (
    <div className="p-7">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-gray-900">Chat</h1>
        <p className="text-sm text-gray-500 mt-1">
          Let your AI agent respond to messaging inquiries from your guests.
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="flex gap-6 border-b border-gray-200 mb-6">
        {tabs.map(t => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className="pb-3 text-sm font-medium border-b-2 transition-colors"
            style={{
              borderColor: activeTab === t ? '#6B45FF' : 'transparent',
              color: activeTab === t ? '#6B45FF' : '#6b7280',
              marginBottom: -1,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'Appearance' && (
        <div className="flex gap-8">
          {/* Left: form */}
          <div className="flex-1 space-y-5 max-w-md">
            {/* Basic information */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-800">Basic information</h3>
                <button className="text-xs text-violet-600 border border-violet-200 px-2.5 py-1 rounded-lg hover:bg-violet-50 transition-colors">
                  English
                  <svg className="inline w-3 h-3 ml-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Agent name</label>
                  <input
                    value={agentName}
                    onChange={e => setAgentName(e.target.value)}
                    className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-violet-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Description</label>
                  <textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    rows={2}
                    className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 resize-none focus:outline-none focus:border-violet-400"
                  />
                </div>
              </div>
            </div>

            {/* Functionality */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Functionality</h3>
              <div className="space-y-3">
                {[
                  { label: 'Show privacy policy link', sub: 'https://lululemon.com/privacy', val: showPrivacy, set: setShowPrivacy },
                  { label: 'Enable sound by default', sub: null, val: soundEnabled, set: setSoundEnabled },
                  { label: 'Enable file uploads to human agents', sub: null, val: fileUploads, set: setFileUploads },
                ].map(item => (
                  <div key={item.label} className="flex items-start justify-between gap-4 py-1">
                    <div>
                      <p className="text-sm text-gray-700">{item.label}</p>
                      {item.sub && <p className="text-xs text-violet-500 mt-0.5">{item.sub}</p>}
                    </div>
                    <Toggle checked={item.val} onChange={item.set} />
                  </div>
                ))}
              </div>
            </div>

            {/* Chat transcript */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Chat transcript</h3>
              <div className="space-y-3">
                {[
                  { label: 'Allow guests to email transcript', val: emailTranscript, set: setEmailTranscript },
                  { label: 'Allow guests to download transcript', val: downloadTranscript, set: setDownloadTranscript },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between py-1">
                    <p className="text-sm text-gray-700">{item.label}</p>
                    <Toggle checked={item.val} onChange={item.set} />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
              <button
                className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
                style={{ background: '#6B45FF' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
                onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
              >
                Save changes
              </button>
            </div>
          </div>

          {/* Right: Chat preview */}
          <div className="flex-shrink-0 w-72">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Preview</p>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden" style={{ height: 420 }}>
              {/* Chat header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: '#6B45FF' }}>
                    {agentName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{agentName}</p>
                    <p className="text-xs text-gray-400 leading-tight">{description}</p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>
              </div>

              {/* Messages */}
              <div className="px-4 py-4 space-y-3 flex flex-col" style={{ height: 'calc(100% - 120px)', overflowY: 'auto' }}>
                <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-3 py-2 text-sm text-gray-700 max-w-xs self-start">
                  Perfect, have a great day.
                </div>
                <div
                  className="rounded-2xl rounded-tr-sm px-3 py-2 text-sm text-white max-w-xs self-end"
                  style={{ background: '#6B45FF' }}
                >
                  Thank you! 👋
                </div>
                <div className="text-xs text-gray-400 text-center">Agent has left the chat</div>
                <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-3 py-2 text-sm text-gray-700 max-w-xs self-start">
                  Can I help you with anything else?
                </div>
              </div>

              {/* Input */}
              <div className="px-4 py-3 border-t border-gray-100">
                <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
                  <input className="flex-1 text-xs text-gray-400 bg-transparent outline-none" placeholder="Message..." readOnly />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab !== 'Appearance' && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-10 flex flex-col items-center text-center">
          <p className="text-sm text-gray-500">
            <strong className="text-gray-700">{activeTab}</strong> settings are available in the full platform.
          </p>
        </div>
      )}
    </div>
  )
}
