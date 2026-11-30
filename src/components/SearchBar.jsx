import { useState, useEffect } from 'react'

export default function SearchBar({ value, onSearch }) {
  const [text, setText] = useState(value) // form state (controlled input)
  useEffect(() => setText(value), [value])
  return (
    <form className="searchbar" onSubmit={(e) => { e.preventDefault(); onSearch(text.trim()) }}>
      <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Cari judul, penulis, atau kata kunci..." />
      <button className="btn btn-primary" type="submit">Cari</button>
    </form>
  )
}
