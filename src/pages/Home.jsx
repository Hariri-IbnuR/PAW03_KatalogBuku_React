import { Link } from 'react-router-dom'

const topics = ['fiction', 'science', 'history', 'fantasy', 'programming', 'art']

export default function Home() {
  return (
    <section className="hero">
      <h1>Temukan buku favoritmu</h1>
      <p className="muted">Jelajahi jutaan buku dari Open Library, simpan favorit, dan tulis catatan pribadi.</p>
      <Link to="/buku" className="btn btn-primary">Buka Katalog</Link>
      <h2>Topik populer</h2>
      <div className="chips">
        {topics.map((t) => <Link key={t} className="chip" to={`/buku?subject=${t}`}>{t}</Link>)}
      </div>
    </section>
  )
}
