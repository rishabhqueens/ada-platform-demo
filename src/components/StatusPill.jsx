const styles = {
  active: { bg: '#dcfce7', color: '#166534' },
  running: { bg: '#dbeafe', color: '#1d4ed8' },
  paused: { bg: '#fef9c3', color: '#854d0e' },
  completed: { bg: '#ede9fe', color: '#5b21b6' },
  draft: { bg: '#f3f4f6', color: '#4b5563' },
  inactive: { bg: '#f3f4f6', color: '#6b7280' },
  live: { bg: '#dcfce7', color: '#166534' },
  new: { bg: '#dbeafe', color: '#1d4ed8' },
  'in progress': { bg: '#dbeafe', color: '#1d4ed8' },
  'no winner yet': { bg: '#fef9c3', color: '#854d0e' },
  'workflow b': { bg: '#ede9fe', color: '#5b21b6' },
  'workflow a': { bg: '#dcfce7', color: '#166534' },
}

export default function StatusPill({ status, size = 'sm' }) {
  const key = (status || '').toLowerCase()
  const style = styles[key] || styles.inactive
  const padding = size === 'xs' ? '2px 8px' : '3px 10px'
  const fontSize = size === 'xs' ? 11 : 12

  return (
    <span
      className="inline-flex items-center rounded-full font-medium whitespace-nowrap"
      style={{
        background: style.bg,
        color: style.color,
        padding,
        fontSize,
      }}
    >
      {status}
    </span>
  )
}
