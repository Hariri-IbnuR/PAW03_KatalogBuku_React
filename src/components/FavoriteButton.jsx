import { useLibrary } from '../context/LibraryContext.jsx'

export default function FavoriteButton({ book }) {
  const { isFavorite, toggleFavorite } = useLibrary()
  const fav = isFavorite(book.id)
  return (
    <button className={`btn ${fav ? 'btn-active' : ''}`} onClick={() => toggleFavorite(book)}>
      {fav ? '♥ Favorit' : '♡ Tambah favorit'}
    </button>
  )
}
