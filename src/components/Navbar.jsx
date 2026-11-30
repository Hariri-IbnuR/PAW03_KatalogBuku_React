import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useLibrary } from '../context/LibraryContext.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false) // local state: buka/tutup menu mobile
  const { favorites } = useLibrary()
  const close = () => setOpen(false)
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <NavLink to="/" className="brand" onClick={close}>📚 Katalog Buku</NavLink>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={close}>Beranda</NavLink>
          <NavLink to="/buku" onClick={close}>Katalog</NavLink>
          <NavLink to="/favorit" onClick={close}>Favorit ({favorites.length})</NavLink>
        </nav>
      </div>
    </header>
  )
}
