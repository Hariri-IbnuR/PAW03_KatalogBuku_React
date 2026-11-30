import { Link } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext.jsx'
import BookCard from '../components/BookCard.jsx'
import { EmptyState } from '../components/StatusViews.jsx'

export default function Favorites() {
  const { favorites } = useLibrary()
  return (
    <section>
      <h1>Buku Favorit</h1>
      {favorites.length === 0
        ? <EmptyState title="Belum ada favorit"><Link to="/buku" className="btn btn-primary">Jelajahi katalog</Link></EmptyState>
        : <div className="grid">{favorites.map((b) => <BookCard key={b.id} book={b} />)}</div>}
    </section>
  )
}
