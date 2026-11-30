import { Link } from 'react-router-dom'
import { EmptyState } from '../components/StatusViews.jsx'

export default function NotFound() {
  return <EmptyState title="404 – Halaman tidak ditemukan"><Link to="/" className="btn btn-primary">Ke beranda</Link></EmptyState>
}
