import { useState } from 'react'

export default function Toggle({ checked: initialChecked = true, onChange }) {
  const [checked, setChecked] = useState(initialChecked)

  const handle = () => {
    const next = !checked
    setChecked(next)
    onChange?.(next)
  }

  return (
    <button
      onClick={handle}
      className="relative inline-flex items-center rounded-full transition-colors duration-200 flex-shrink-0 focus:outline-none"
      style={{
        width: 40,
        height: 22,
        background: checked ? '#16a34a' : '#d1d5db',
      }}
    >
      <span
        className="inline-block rounded-full bg-white shadow transition-transform duration-200"
        style={{
          width: 16,
          height: 16,
          transform: checked ? 'translateX(20px)' : 'translateX(3px)',
        }}
      />
    </button>
  )
}
