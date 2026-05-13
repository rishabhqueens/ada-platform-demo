import { useState } from 'react'
import { Search, Filter, Plus } from 'lucide-react'
import Toggle from '../../components/Toggle'

const articles = [
  { id: 1, name: 'Return & Exchange Policy', lang: 'en-US', availability: 'Everyone', source: 'Created in Ada', edited: 'Mar 20, 2026', active: true },
  { id: 2, name: 'Shipping & Delivery Guide', lang: 'en-US', availability: 'Everyone', source: 'd3v-lululemon.zendesk.com', edited: 'Mar 18, 2026', active: true },
  { id: 3, name: 'How to Start a Return', lang: 'en-US', availability: 'Everyone', source: 'Created in Ada', edited: 'Mar 15, 2026', active: true },
  { id: 4, name: 'Gift Card FAQ', lang: 'en', availability: 'Everyone', source: 'Created in Ada', edited: 'Mar 12, 2026', active: true },
  { id: 5, name: 'Membership & Sweat Collective', lang: 'en-US', availability: 'subscription is Premium', source: 'Created in Ada', edited: 'Mar 10, 2026', active: false },
  { id: 6, name: 'Check Your Order Status', lang: 'en-US', availability: 'Everyone', source: 'd3v-lululemon.zendesk.com', edited: 'Mar 8, 2026', active: true },
  { id: 7, name: 'Size & Fit Guide', lang: 'en-US', availability: 'Everyone', source: 'd3v-lululemon.zendesk.com', edited: 'Feb 28, 2026', active: true },
  { id: 8, name: 'Care Instructions for Gear', lang: 'en', availability: 'Everyone', source: 'Created in Ada', edited: 'Feb 22, 2026', active: true },
  { id: 9, name: 'Store Locator & Hours', lang: 'en-US', availability: 'Everyone', source: 'Created in Ada', edited: 'Feb 18, 2026', active: false },
  { id: 10, name: 'Educator Discount Program', lang: 'en-US', availability: 'Employees Only', source: 'Created in Ada', edited: 'Feb 14, 2026', active: true },
  { id: 11, name: 'Workout Gear Recommendations', lang: 'en-US', availability: 'Everyone', source: 'd3v-lululemon.zendesk.com', edited: 'Feb 10, 2026', active: true },
  { id: 12, name: 'Holiday Shipping Deadlines', lang: 'en', availability: 'Everyone', source: 'Created in Ada', edited: 'Jan 30, 2026', active: false },
]

export default function Knowledge() {
  const [tab, setTab] = useState('articles')
  const [search, setSearch] = useState('')
  const [articleStates, setArticleStates] = useState(
    Object.fromEntries(articles.map(a => [a.id, a.active]))
  )

  const filtered = articles.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase())
  )

  const toggleArticle = (id) => setArticleStates(prev => ({ ...prev, [id]: !prev[id] }))

  return (
    <div className="p-7">
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-gray-900">Knowledge</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1 max-w-xl">
            Provide your AI agent with your brand's knowledge so it can automatically answer guests with accurate and relevant information.{' '}
            <span className="text-violet-600 cursor-pointer hover:underline">Learn more</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            Add source
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
            style={{ background: '#6B45FF' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
            onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
          >
            <Plus size={15} />
            New Article
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200 mt-5 mb-5">
        {['articles', 'sources'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="pb-3 text-sm font-medium capitalize border-b-2 transition-colors"
            style={{
              borderColor: tab === t ? '#6B45FF' : 'transparent',
              color: tab === t ? '#6B45FF' : '#6b7280',
              marginBottom: -1,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'articles' && (
        <>
          {/* Search + filter */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 w-64 shadow-sm">
              <Search size={14} className="text-gray-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="text-sm outline-none text-gray-600 flex-1 placeholder:text-gray-400"
                placeholder="Search by article name"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 shadow-sm">
              <Filter size={14} className="text-gray-400" />
              Filter
            </button>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="w-8 px-4 py-3"><input type="checkbox" className="accent-violet-600" /></th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Article name</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Language</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Availability</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Source</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Last edited</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">Active</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((article, i) => (
                  <tr key={article.id} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${i === filtered.length - 1 ? 'border-0' : ''}`}>
                    <td className="px-4 py-3"><input type="checkbox" className="accent-violet-600" /></td>
                    <td className="px-4 py-3 font-medium text-gray-800">{article.name}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs font-mono">{article.lang}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{article.availability}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{article.source}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{article.edited}</td>
                    <td className="px-4 py-3">
                      <Toggle checked={articleStates[article.id]} onChange={() => toggleArticle(article.id)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'sources' && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-10 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-3">
            <Plus size={22} className="text-gray-300" />
          </div>
          <h3 className="text-sm font-semibold text-gray-700">No sources connected</h3>
          <p className="text-xs text-gray-400 mt-1 max-w-xs">
            Connect a Zendesk help center, website, or file source to automatically sync knowledge.
          </p>
          <button
            className="mt-4 px-4 py-2 rounded-lg text-sm font-semibold text-white"
            style={{ background: '#6B45FF' }}
          >
            Add source
          </button>
        </div>
      )}
    </div>
  )
}
