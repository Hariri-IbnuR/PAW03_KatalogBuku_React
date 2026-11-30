export function Loader({ text = 'Memuat data...' }) {
  return <div className="status" role="status"><div className="spinner" />{text}</div>
}
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status error" role="alert">
      <p>⚠️ {message}</p>
      {onRetry && <button className="btn" onClick={onRetry}>Coba lagi</button>}
    </div>
  )
}
export function EmptyState({ title = 'Tidak ada data', children }) {
  return <div className="status"><h3>{title}</h3>{children}</div>
}
