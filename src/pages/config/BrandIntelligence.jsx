import { useState } from 'react'
import { Search, Plus, X, ChevronDown } from 'lucide-react'
import Toggle from '../../components/Toggle'

// ─── TERMINOLOGY DATA ───────────────────────────────────────────────────────
const initialTerms = [
  { id: 1, generic: 'customer', preferred: 'guest', category: 'Customer identity', context: 'Use in all contexts except loyalty members', audience: 'All', active: true },
  { id: 2, generic: 'member', preferred: 'guest', category: 'Customer identity', context: 'Use "guest" before purchase; "member" once loyalty account exists', audience: 'Pre-purchase', active: true },
  { id: 3, generic: 'product', preferred: 'gear', category: 'Product / Commerce', context: 'Use when referring to activewear and equipment', audience: 'All', active: true },
  { id: 4, generic: 'cart', preferred: 'bag', category: 'Product / Commerce', context: 'Always replace "cart" with "bag" in digital contexts', audience: 'All', active: true },
  { id: 5, generic: 'order', preferred: 'order', category: 'Product / Commerce', context: 'Keep as "order" — already brand aligned', audience: 'All', active: true },
  { id: 6, generic: 'employee', preferred: 'educator', category: 'Employee / Team', context: 'Use when referring to in-store staff', audience: 'In-store context', active: true },
  { id: 7, generic: 'store staff', preferred: 'educator', category: 'Employee / Team', context: 'Use "educator" for floor associates', audience: 'All', active: true },
  { id: 8, generic: 'refund', preferred: 'refund', category: 'Service terms', context: 'Keep as "refund" — already brand aligned', audience: 'All', active: true },
  { id: 9, generic: 'return', preferred: 'return', category: 'Service terms', context: 'Use "return" consistently across channels', audience: 'All', active: true },
  { id: 10, generic: 'exchange', preferred: 'exchange', category: 'Service terms', context: 'Keep as "exchange" — already brand aligned', audience: 'All', active: true },
  { id: 11, generic: 'points', preferred: 'points', category: 'Loyalty / Membership', context: 'Keep as "points" within the loyalty program context', audience: 'Loyalty members', active: true },
  { id: 12, generic: 'rewards', preferred: 'perks', category: 'Loyalty / Membership', context: 'Replace "rewards" with "perks" in loyalty communications', audience: 'Loyalty members', active: false },
]

const initialDiscouraged = [
  { term: 'cheap', replacement: 'great value' },
  { term: 'complaint', replacement: 'concern' },
  { term: 'problem', replacement: 'situation' },
  { term: 'broken', replacement: 'not working as expected' },
  { term: 'fault', replacement: 'issue' },
]

const categories = ['All', 'Customer identity', 'Product / Commerce', 'Service terms', 'Employee / Team', 'Loyalty / Membership']
const termCategories = ['Customer identity', 'Product / Commerce', 'Service terms', 'Employee / Team', 'Loyalty / Membership']

// ─── ADD TERM MODAL ───────────────────────────────────────────────────────────
function AddTermModal({ onSave, onClose }) {
  const [form, setForm] = useState({ generic: '', preferred: '', category: 'Customer identity', context: '', audience: '', active: true })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    if (!form.generic.trim() || !form.preferred.trim()) return
    onSave(form)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold text-gray-900">Add Term Rule</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>
        <div className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Generic term <span className="text-red-400">*</span></label>
              <input value={form.generic} onChange={e => set('generic', e.target.value)} placeholder="e.g. customer" className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-violet-400" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Preferred term <span className="text-red-400">*</span></label>
              <input value={form.preferred} onChange={e => set('preferred', e.target.value)} placeholder="e.g. guest" className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-violet-400" />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</label>
            <select value={form.category} onChange={e => set('category', e.target.value)} className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:border-violet-400">
              {termCategories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Context notes</label>
            <textarea value={form.context} onChange={e => set('context', e.target.value)} rows={2} placeholder="When and how should this term be used?" className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 resize-none focus:outline-none focus:border-violet-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Audience condition <span className="text-gray-300">(optional)</span></label>
            <input value={form.audience} onChange={e => set('audience', e.target.value)} placeholder="e.g. Loyalty members, Pre-purchase" className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-violet-400" />
          </div>
          <div className="flex items-center gap-3">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Active by default</label>
            <button
              onClick={() => set('active', !form.active)}
              className="relative inline-flex items-center rounded-full transition-colors duration-200 flex-shrink-0"
              style={{ width: 40, height: 22, background: form.active ? '#16a34a' : '#d1d5db' }}
            >
              <span className="inline-block rounded-full bg-white shadow transition-transform duration-200" style={{ width: 16, height: 16, transform: form.active ? 'translateX(20px)' : 'translateX(3px)' }} />
            </button>
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 border border-gray-200 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
          <button onClick={handleSave} className="flex-1 rounded-lg py-2 text-sm font-semibold text-white" style={{ background: !form.generic.trim() || !form.preferred.trim() ? '#d1d5db' : '#6B45FF' }}>
            Save term rule
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── ADD DISCOURAGED MODAL ────────────────────────────────────────────────────
function AddDiscouragedModal({ onSave, onClose }) {
  const [term, setTerm] = useState('')
  const [replacement, setReplacement] = useState('')

  const handleSave = () => {
    if (!term.trim() || !replacement.trim()) return
    onSave({ term: term.trim(), replacement: replacement.trim() })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold text-gray-900">Add Discouraged Term</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Discouraged term <span className="text-red-400">*</span></label>
            <input value={term} onChange={e => setTerm(e.target.value)} placeholder='e.g. "cheap"' className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-violet-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Replacement suggestion <span className="text-red-400">*</span></label>
            <input value={replacement} onChange={e => setReplacement(e.target.value)} placeholder='e.g. "great value"' className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-violet-400" />
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 border border-gray-200 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
          <button onClick={handleSave} className="flex-1 rounded-lg py-2 text-sm font-semibold text-white" style={{ background: !term.trim() || !replacement.trim() ? '#d1d5db' : '#6B45FF' }}>
            Save term
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── REGION DATA ─────────────────────────────────────────────────────────────
const regions = ['United States', 'Canada', 'United Kingdom', 'Australia']

const regionRules = {
  'United States': {
    vocabulary: [
      { concept: 'Postal code', usage: 'zip code' },
      { concept: 'Shopping bag', usage: 'cart or bag' },
      { concept: 'Athletic shoes', usage: 'sneakers' },
      { concept: 'Time off', usage: 'vacation' },
    ],
    measurements: [{ concept: 'Temperature', usage: 'Fahrenheit (°F)' }, { concept: 'Weight', usage: 'lbs' }, { concept: 'Height', usage: 'inches / feet' }],
    formats: [{ concept: 'Date format', usage: 'MM/DD/YYYY' }, { concept: 'Currency', usage: 'USD ($)' }],
    shipping: [{ concept: 'Shipment status', usage: 'shipped' }, { concept: 'Return shipping', usage: 'return shipping' }],
    note: 'Default locale. All base terminology applies without modifications.',
  },
  'Canada': {
    vocabulary: [
      { concept: 'Postal code', usage: 'postal code' },
      { concept: 'Shopping bag', usage: 'bag' },
      { concept: 'Athletic shoes', usage: 'sneakers' },
      { concept: 'Time off', usage: 'vacation' },
    ],
    measurements: [{ concept: 'Temperature', usage: 'Celsius (°C)' }, { concept: 'Weight', usage: 'kg' }, { concept: 'Height', usage: 'cm' }],
    formats: [{ concept: 'Date format', usage: 'DD/MM/YYYY' }, { concept: 'Currency', usage: 'CAD ($)' }],
    shipping: [{ concept: 'Shipment status', usage: 'shipped' }, { concept: 'Return shipping', usage: 'return shipping' }],
    note: 'Use bilingual support where possible. French-language versions of terms should be available for Québec guests.',
  },
  'United Kingdom': {
    vocabulary: [
      { concept: 'Postal code', usage: 'postcode' },
      { concept: 'Shopping bag', usage: 'basket' },
      { concept: 'Athletic shoes', usage: 'trainers' },
      { concept: 'Time off', usage: 'holiday' },
    ],
    measurements: [{ concept: 'Temperature', usage: 'Celsius (°C)' }, { concept: 'Weight', usage: 'kg' }, { concept: 'Height', usage: 'cm' }],
    formats: [{ concept: 'Date format', usage: 'DD/MM/YYYY' }, { concept: 'Currency', usage: 'GBP (£)' }],
    shipping: [{ concept: 'Shipment status', usage: 'dispatched' }, { concept: 'Return shipping', usage: 'return postage' }],
    note: 'Avoid American English spellings. Use -ise instead of -ize (e.g., "customise" not "customize"). "Final sale" should be phrased as "non-returnable".',
  },
  'Australia': {
    vocabulary: [
      { concept: 'Postal code', usage: 'postcode' },
      { concept: 'Shopping bag', usage: 'bag' },
      { concept: 'Athletic shoes', usage: 'trainers' },
      { concept: 'Time off', usage: 'holiday' },
    ],
    measurements: [{ concept: 'Temperature', usage: 'Celsius (°C)' }, { concept: 'Weight', usage: 'kg' }, { concept: 'Height', usage: 'cm' }],
    formats: [{ concept: 'Date format', usage: 'DD/MM/YYYY' }, { concept: 'Currency', usage: 'AUD ($)' }],
    shipping: [{ concept: 'Shipment status', usage: 'dispatched' }, { concept: 'Return shipping', usage: 'return postage' }],
    note: 'Australian Consumer Law requires specific return/refund language. Always use "change of mind" explicitly for non-defective returns.',
  },
}

// ─── PREVIEW DATA ────────────────────────────────────────────────────────────
const previewScenarios = [
  {
    key: 'shipping',
    label: 'Shipping update',
    base: 'Your order has shipped. Contact customer support if you need help.',
    transforms: {
      'United States': {
        All: 'Your order has shipped. Contact our support team if you need help.',
        'Loyalty member': 'Your order has shipped, [member_name]. Contact our support team if you need help.',
      },
      Canada: {
        All: 'Your order has shipped. Contact our support team if you need help.',
        'Loyalty member': 'Your order has shipped. Contact our support team if you need help.',
      },
      'United Kingdom': {
        All: 'Your order has been dispatched. Contact our support team if you need help.',
        'Loyalty member': 'Your order has been dispatched. Contact our support team if you need help.',
      },
      Australia: {
        All: 'Your order has been dispatched. Contact our support team if you need help.',
        'Loyalty member': 'Your order has been dispatched. Contact our support team if you need help.',
      },
    },
    appliedRules: {
      'United Kingdom': ['"shipped" → "dispatched" (UK shipping phrasing)', '"customer support" → "support team" (brand tone)'],
      Australia: ['"shipped" → "dispatched" (AU shipping phrasing)', '"customer support" → "support team" (brand tone)'],
      'United States': ['"customer support" → "support team" (brand tone)'],
      Canada: ['"customer support" → "support team" (brand tone)'],
    },
  },
  {
    key: 'refund',
    label: 'Refund explanation',
    base: 'Your refund has been processed. You should see it in your account within 5-7 business days.',
    transforms: {
      'United States': { All: 'Your refund has been processed. You should see it in your account within 5–7 business days.', 'Loyalty member': 'Your refund has been processed, valued guest. You should see it in your account within 5–7 business days.' },
      Canada: { All: 'Your refund has been processed. You should see it in your account within 5–7 business days.', 'Loyalty member': 'Your refund has been processed. You should see it within 5–7 business days.' },
      'United Kingdom': { All: 'Your refund has been processed. You should see it in your account within 5–7 working days.', 'Loyalty member': 'Your refund has been processed. You should see it within 5–7 working days.' },
      Australia: { All: 'Your refund has been processed in accordance with our returns policy. You should see it within 5–7 business days.', 'Loyalty member': 'Your refund has been processed. You should see it within 5–7 business days.' },
    },
    appliedRules: {
      'United Kingdom': ['"business days" → "working days" (UK phrasing)'],
      Australia: ['Added: "in accordance with our returns policy" (AU Consumer Law compliance)'],
      'United States': ['No regional changes applied'],
      Canada: ['No regional changes applied'],
    },
  },
  {
    key: 'associate',
    label: 'Store associate reference',
    base: 'Our store employee can help you with that in-store.',
    transforms: {
      'United States': { All: 'Our in-store educator can help you with that.', 'Loyalty member': 'Our in-store educator can help you with that.' },
      Canada: { All: 'Our in-store educator can help you with that.', 'Loyalty member': 'Our in-store educator can help you with that.' },
      'United Kingdom': { All: 'Our in-store educator can help you with that.', 'Loyalty member': 'Our in-store educator can help you with that.' },
      Australia: { All: 'Our in-store educator can help you with that.', 'Loyalty member': 'Our in-store educator can help you with that.' },
    },
    appliedRules: {
      'United States': ['"store employee" → "in-store educator" (brand terminology)'],
      Canada: ['"store employee" → "in-store educator" (brand terminology)'],
      'United Kingdom': ['"store employee" → "in-store educator" (brand terminology)'],
      Australia: ['"store employee" → "in-store educator" (brand terminology)'],
    },
  },
  {
    key: 'restock',
    label: 'Restock notification',
    base: 'The product you wanted is back in stock. Add it to your cart now.',
    transforms: {
      'United States': { All: 'The gear you wanted is back in stock. Add it to your bag now.', 'Loyalty member': 'Great news! The gear you wanted is back in stock. Add it to your bag now.' },
      Canada: { All: 'The gear you wanted is back in stock. Add it to your bag now.', 'Loyalty member': 'Great news! The gear you wanted is back in stock. Add it to your bag now.' },
      'United Kingdom': { All: 'The gear you wanted is back in stock. Add it to your basket now.', 'Loyalty member': 'Great news! The gear you wanted is back in stock. Add it to your basket now.' },
      Australia: { All: 'The gear you wanted is back in stock. Add it to your bag now.', 'Loyalty member': 'Great news! The gear you wanted is back in stock. Add it to your bag now.' },
    },
    appliedRules: {
      'United States': ['"product" → "gear" (brand terminology)', '"cart" → "bag" (brand terminology)'],
      Canada: ['"product" → "gear" (brand terminology)', '"cart" → "bag" (brand terminology)'],
      'United Kingdom': ['"product" → "gear" (brand terminology)', '"cart" → "basket" (UK vocabulary)'],
      Australia: ['"product" → "gear" (brand terminology)', '"cart" → "bag" (brand terminology)'],
    },
  },
]

// ─── SUBCOMPONENTS ───────────────────────────────────────────────────────────
function TerminologyTab() {
  const [terms, setTerms] = useState(initialTerms)
  const [discouraged, setDiscouraged] = useState(initialDiscouraged)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [showAddTerm, setShowAddTerm] = useState(false)
  const [showAddDiscouraged, setShowAddDiscouraged] = useState(false)

  const filtered = terms.filter(t => {
    const matchSearch = t.generic.includes(search.toLowerCase()) || t.preferred.includes(search.toLowerCase())
    const matchCat = category === 'All' || t.category === category
    return matchSearch && matchCat
  })

  const handleAddTerm = (form) => {
    setTerms(prev => [...prev, { ...form, id: Date.now() }])
  }

  const handleAddDiscouraged = ({ term, replacement }) => {
    setDiscouraged(prev => [...prev, { term, replacement }])
  }

  return (
    <div>
      {showAddTerm && <AddTermModal onSave={handleAddTerm} onClose={() => setShowAddTerm(false)} />}
      {showAddDiscouraged && <AddDiscouragedModal onSave={handleAddDiscouraged} onClose={() => setShowAddDiscouraged(false)} />}

      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-800">Brand Terminology</h2>
          <p className="text-xs text-gray-500 mt-0.5 max-w-lg">
            Map generic system language to your brand's preferred terms. The AI agent will use these mappings in all guest-facing communications.
          </p>
        </div>
        <button
          onClick={() => setShowAddTerm(true)}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-white flex-shrink-0"
          style={{ background: '#6B45FF' }}
          onMouseEnter={e => (e.currentTarget.style.background = '#5B35EF')}
          onMouseLeave={e => (e.currentTarget.style.background = '#6B45FF')}
        >
          <Plus size={13} />
          Add term rule
        </button>
      </div>

      {/* Search + filter */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 w-56 shadow-sm">
          <Search size={13} className="text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} className="text-xs outline-none text-gray-600 flex-1 placeholder:text-gray-400" placeholder="Search terms..." />
        </div>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-600 bg-white shadow-sm"
        >
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Term mapping table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden mb-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Generic term</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Preferred term</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Category</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Context notes</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Audience</th>
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Active</th>
              <th className="px-3 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((term, i) => (
              <tr key={term.id} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors group ${i === filtered.length - 1 ? 'border-0' : ''}`}>
                <td className="px-5 py-3 text-gray-500 text-xs font-mono line-through">{term.generic}</td>
                <td className="px-5 py-3 font-semibold text-violet-700 text-xs">{term.preferred}</td>
                <td className="px-5 py-3 text-xs">
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{term.category}</span>
                </td>
                <td className="px-5 py-3 text-gray-500 text-xs max-w-xs">{term.context}</td>
                <td className="px-5 py-3 text-gray-400 text-xs">{term.audience}</td>
                <td className="px-5 py-3">
                  <Toggle
                    checked={term.active}
                    onChange={() => setTerms(prev => prev.map(t => t.id === term.id ? { ...t, active: !t.active } : t))}
                  />
                </td>
                <td className="px-3 py-3">
                  <button
                    onClick={() => setTerms(prev => prev.filter(t => t.id !== term.id))}
                    className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all"
                  >
                    <X size={13} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Discouraged terms */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-semibold text-gray-800">Discouraged Terms</h3>
          <button
            onClick={() => setShowAddDiscouraged(true)}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-violet-300 hover:text-violet-600 transition-colors"
          >
            <Plus size={12} />
            Add discouraged term
          </button>
        </div>
        <p className="text-xs text-gray-500 mb-4">Terms the AI agent should avoid, with suggested replacements.</p>
        <div className="space-y-1">
          {discouraged.map((d, i) => (
            <div key={i} className="flex items-center gap-4 py-2 border-b border-gray-50 last:border-0 group">
              <span className="w-32 text-red-400 font-mono text-xs line-through">{d.term}</span>
              <span className="text-gray-400 text-xs">→</span>
              <span className="text-green-700 font-medium text-xs flex-1">"{d.replacement}"</span>
              <button
                onClick={() => setDiscouraged(prev => prev.filter((_, idx) => idx !== i))}
                className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all"
              >
                <X size={13} />
              </button>
            </div>
          ))}
          {discouraged.length === 0 && (
            <p className="text-xs text-gray-400 italic py-2">No discouraged terms yet. Add one above.</p>
          )}
        </div>
      </div>
    </div>
  )
}

function RegionTab() {
  const [region, setRegion] = useState('United States')
  const rules = regionRules[region]

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-sm font-semibold text-gray-800">Region Sensitivity Rules</h2>
          <p className="text-xs text-gray-500 mt-0.5">Configure vocabulary, formatting, and phrasing rules per region.</p>
        </div>
        <div className="flex gap-2">
          {regions.map(r => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors"
              style={{
                background: region === r ? '#EDE9FF' : 'white',
                borderColor: region === r ? '#6B45FF' : '#e5e7eb',
                color: region === r ? '#6B45FF' : '#6b7280',
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {[
          { title: 'Vocabulary Localization', data: rules.vocabulary, cols: ['Concept', 'Usage'] },
          { title: 'Measurements & Units', data: rules.measurements, cols: ['Concept', 'Preferred unit'] },
          { title: 'Date & Currency Formats', data: rules.formats, cols: ['Concept', 'Format'] },
          { title: 'Shipping & Service Phrasing', data: rules.shipping, cols: ['Concept', 'Preferred phrase'] },
        ].map(section => (
          <div key={section.title} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-700 mb-3">{section.title}</h3>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-100">
                  {section.cols.map(c => (
                    <th key={c} className="text-left text-gray-400 font-semibold py-1 pr-4">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.data.map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 last:border-0">
                    <td className="py-2 pr-4 text-gray-600">{row.concept}</td>
                    <td className="py-2 text-violet-700 font-medium">{row.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      {rules.note && (
        <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-4 text-xs text-amber-700">
          <strong>Region note:</strong> {rules.note}
        </div>
      )}
    </div>
  )
}

function PreviewTab() {
  const [scenario, setScenario] = useState('shipping')
  const [region, setRegion] = useState('United States')
  const [audience, setAudience] = useState('All')

  const current = previewScenarios.find(s => s.key === scenario)
  const preview = current?.transforms?.[region]?.[audience] || current?.transforms?.[region]?.All || ''
  const rules = current?.appliedRules?.[region] || []

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-gray-800">Response Preview</h2>
        <p className="text-xs text-gray-500 mt-0.5">Preview how your AI agent's responses change based on region and audience settings.</p>
      </div>

      <div className="flex gap-6">
        {/* Left: inputs */}
        <div className="flex-1 space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">Input Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-500">Scenario</label>
                <select
                  value={scenario}
                  onChange={e => setScenario(e.target.value)}
                  className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:border-violet-400"
                >
                  {previewScenarios.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500">Region</label>
                <select
                  value={region}
                  onChange={e => setRegion(e.target.value)}
                  className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:border-violet-400"
                >
                  {regions.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500">Audience type</label>
                <select
                  value={audience}
                  onChange={e => setAudience(e.target.value)}
                  className="mt-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:border-violet-400"
                >
                  <option>All</option>
                  <option>Loyalty member</option>
                  <option>New guest</option>
                </select>
              </div>
            </div>
          </div>

          {/* Source phrase */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Source phrase</h3>
            <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 border border-gray-100 italic">
              "{current?.base}"
            </div>
          </div>
        </div>

        {/* Right: preview */}
        <div className="flex-1 space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Preview — {region}
                {audience !== 'All' && ` · ${audience}`}
              </h3>
              <span className="text-xs text-violet-600 font-medium bg-violet-50 px-2 py-0.5 rounded-full">Live</span>
            </div>

            {/* Chat bubble style */}
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: '#6B45FF' }}>L</div>
              <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-700 leading-relaxed">
                "{preview}"
              </div>
            </div>
          </div>

          {/* Applied rules */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Term rules applied</h3>
            {rules.length > 0 ? (
              <div className="space-y-2">
                {rules.map((rule, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-[9px] font-bold flex-shrink-0">✓</span>
                    {rule}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No term rules applied for this combination.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── MAIN PAGE ───────────────────────────────────────────────────────────────
export default function BrandIntelligence() {
  const [tab, setTab] = useState('terminology')

  return (
    <div className="p-7">
      <div className="mb-2">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-gray-900">Brand Intelligence</h1>
          <span className="text-[10px] font-bold bg-violet-100 text-violet-600 px-1.5 py-0.5 rounded-full">New</span>
        </div>
        <p className="text-sm text-gray-500 mt-1 max-w-xl">
          Control how your AI agent speaks — map brand terminology, set region-sensitive language rules, and preview responses before they go live.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200 mt-5 mb-6">
        {[
          { key: 'terminology', label: 'Terminology' },
          { key: 'region', label: 'Region Sensitivity' },
          { key: 'preview', label: 'Preview' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className="pb-3 text-sm font-medium border-b-2 transition-colors"
            style={{
              borderColor: tab === t.key ? '#6B45FF' : 'transparent',
              color: tab === t.key ? '#6B45FF' : '#6b7280',
              marginBottom: -1,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'terminology' && <TerminologyTab />}
      {tab === 'region' && <RegionTab />}
      {tab === 'preview' && <PreviewTab />}
    </div>
  )
}
