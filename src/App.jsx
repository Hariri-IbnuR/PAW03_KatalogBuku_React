import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import BookDetail from './pages/BookDetail.jsx'
import Favorites from './pages/Favorites.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      {/* Layout utama = parent route; anak-anaknya tampil lewat <Outlet /> */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        {/* Nested route: /buku (daftar) dan /buku/:workId (dynamic route) */}
        <Route path="buku">
          <Route index element={<Catalog />} />
          <Route path=":workId" element={<BookDetail />} />
        </Route>
        <Route path="favorit" element={<Favorites />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
