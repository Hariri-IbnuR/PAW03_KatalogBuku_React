import { useParams, Link } from 'react-router-dom'
import { useBookDetail } from '../hooks/useBooks.js'
import { useLibrary } from '../context/LibraryContext.jsx'
import { coverUrl } from '../services/bookService.js'
import Cover from '../components/Cover.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import NoteForm from '../components/NoteForm.jsx'
import { Loader, ErrorMessage } from '../components/StatusViews.jsx'

export default function BookDetail() {
  const { workId } = useParams() // dynamic route /buku/:workId
  const { data: book, loading, error, retry } = useBookDetail(workId)
  const { notes, addNote, deleteNote } = useLibrary()
  const bookNotes = notes[workId] || []

  if (loading) return <Loader text="Memuat detail buku..." />
  if (error) return <ErrorMessage message={error} onRetry={retry} />

  const author = book.authors.join(', ') || 'Penulis tidak diketahui'
  return (
    <article>
      <Link to="/buku">← Ke katalog</Link>
      <div className="detail">
        <Cover src={coverUrl(book.cover, 'L')} title={book.title} large />
        <div>
          <h1>{book.title}</h1>
          <p className="muted">{author}{book.firstPublished && ` · terbit ${book.firstPublished}`}</p>
          <p className="desc">{book.description || 'Deskripsi belum tersedia.'}</p>
          <div className="chips">{book.subjects.map((s) => <Link key={s} className="chip" to={`/buku?q=${encodeURIComponent(s)}`}>{s}</Link>)}</div>
          <FavoriteButton book={{ id: workId, title: book.title, author, cover: book.cover }} />
        </div>
      </div>

      <section className="notes">
        <h2>Catatan saya</h2>
        <NoteForm onSubmit={(note) => addNote(workId, note)} />
        {bookNotes.length === 0 && <p className="muted">Belum ada catatan untuk buku ini.</p>}
        {bookNotes.map((n) => (
          <div className="note" key={n.id}>
            <strong>{n.title}</strong>
            <small className="muted"> · {new Date(n.date).toLocaleDateString('id-ID')}</small>
            <p>{n.text}</p>
            <button className="btn" onClick={() => deleteNote(workId, n.id)}>Hapus</button>
          </div>
        ))}
      </section>
    </article>
  )
}
