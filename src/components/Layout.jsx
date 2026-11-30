import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="container"><Outlet /></main>
      <footer className="footer">Data: Open Library API · Dibuat dengan React + Vite</footer>
    </>
  )
}
