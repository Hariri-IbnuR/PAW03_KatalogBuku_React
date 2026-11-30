import { Link } from 'react-router-dom'
import { coverUrl } from '../services/bookService.js'
import FavoriteButton from './FavoriteButton.jsx'
import Cover from './Cover.jsx'

export default function BookCard({ book }) {
  return (
    <article className="card">
      <Link to={`/buku/${book.id}`}><Cover src={coverUrl(book.cover)} title={book.title} /></Link>
      <div className="card-body">
        <h3><Link to={`/buku/${book.id}`}>{book.title}</Link></h3>
        <p className="muted">{book.author}</p>
        <p className="meta">
          {book.year && <span>{book.year}</span>}
          {book.rating ? <span>⭐ {book.rating.toFixed(1)}</span> : null}
        </p>
        <FavoriteButton book={book} />
      </div>
    </article>
  )
}
