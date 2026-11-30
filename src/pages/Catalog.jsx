import { useSearchParams } from 'react-router-dom'
import { useBooks } from '../hooks/useBooks.js'
import { PAGE_SIZE } from '../services/bookService.js'
import BookCard from '../components/BookCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import SelectField from '../components/SelectField.jsx'
import Pagination from '../components/Pagination.jsx'
import { Loader, ErrorMessage, EmptyState } from '../components/StatusViews.jsx'

const SUBJECTS = ['', 'fiction', 'science', 'history', 'fantasy', 'romance', 'programming', 'art', 'biography']
  .map((s) => ({ value: s, label: s ? s[0].toUpperCase() + s.slice(1) : 'Semua kategori' }))
const SORTS = [
  { value: '', label: 'Paling relevan' },
  { value: 'title', label: 'Judul (A–Z)' },
  { value: 'new', label: 'Terbaru' },
  { value: 'old', label: 'Terlama' },
  { value: 'rating', label: 'Rating tertinggi' },
  { value: 'editions', label: 'Edisi terbanyak' },
]

export default function Catalog() {
  // URL state: q, subject, sort, page tersimpan di URL (bisa di-bookmark/share)
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const subject = params.get('subject') || ''
  const sort = params.get('sort') || ''
  const page = Math.max(1, Number(params.get('page')) || 1)

  const update = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries({ page: '1', ...changes }).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    setParams(next)
  }

  const { data, loading, error, retry } = useBooks({ q, subject, sort, page })
  const totalPages = data ? Math.min(Math.ceil(data.total / PAGE_SIZE), 100) : 0

  return (
    <section>
      <h1>Katalog Buku</h1>
      <SearchBar value={q} onSearch={(v) => update({ q: v })} />
      <div className="filters">
        <SelectField label="Kategori" value={subject} onChange={(v) => update({ subject: v })} options={SUBJECTS} />
        <SelectField label="Urutkan" value={sort} onChange={(v) => update({ sort: v })} options={SORTS} />
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {!loading && !error && data?.books.length === 0 && (
        <EmptyState title="Buku tidak ditemukan">
          <p className="muted">Coba kata kunci atau kategori lain.</p>
        </EmptyState>
      )}
      {!loading && !error && data?.books.length > 0 && (
        <>
          <p className="muted">{data.total.toLocaleString('id-ID')} buku ditemukan</p>
          <div className="grid">{data.books.map((b) => <BookCard key={b.id} book={b} />)}</div>
          <Pagination page={page} totalPages={totalPages} onChange={(p) => { update({ page: String(p) }); window.scrollTo(0, 0) }} />
        </>
      )}
    </section>
  )
}
