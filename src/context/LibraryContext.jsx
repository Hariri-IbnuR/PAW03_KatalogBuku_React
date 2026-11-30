import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

// Global state: daftar favorit + catatan pribadi per buku
const LibraryContext = createContext(null)

export function LibraryProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('kb-favorites', [])
  const [notes, setNotes] = useLocalStorage('kb-notes', {})

  const value = useMemo(() => ({
    favorites,
    isFavorite: (id) => favorites.some((b) => b.id === id),
    toggleFavorite: (book) =>
      setFavorites((list) =>
        list.some((b) => b.id === book.id)
          ? list.filter((b) => b.id !== book.id)
          : [...list, { id: book.id, title: book.title, author: book.author, cover: book.cover }]
      ),
    notes,
    addNote: (bookId, note) =>
      setNotes((n) => ({ ...n, [bookId]: [{ id: Date.now(), date: new Date().toISOString(), ...note }, ...(n[bookId] || [])] })),
    deleteNote: (bookId, noteId) =>
      setNotes((n) => ({ ...n, [bookId]: (n[bookId] || []).filter((x) => x.id !== noteId) })),
  }), [favorites, notes, setFavorites, setNotes])

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
}

export const useLibrary = () => {
  const ctx = useContext(LibraryContext)
  if (!ctx) throw new Error('useLibrary harus dipakai di dalam LibraryProvider')
  return ctx
}
