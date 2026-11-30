import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import '../index.css'

export default function Layout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container main-content"><Outlet /></main>
      <footer className="footer">Data: Open Library API · Dibuat dengan React + Vite</footer>
    </div>
  )
}