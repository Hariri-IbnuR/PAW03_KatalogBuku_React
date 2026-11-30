// Semua akses API dipisahkan di sini (separation of concerns)
const BASE = 'https://openlibrary.org'
export const PAGE_SIZE = 12

export const coverUrl = (coverId, size = 'M') =>
  coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : null

async function getJson(url, signal) {
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Gagal memuat data (HTTP ${res.status})`)
  return res.json()
}

export async function searchBooks({ q, subject, sort, page }, signal) {
  const parts = []
  if (q) parts.push(q)
  if (subject) parts.push(`subject:"${subject}"`)
  const params = new URLSearchParams({
    q: parts.join(' ') || 'subject:"fiction"',
    page: String(page || 1),
    limit: String(PAGE_SIZE),
    fields: 'key,title,author_name,first_publish_year,cover_i,edition_count,ratings_average',
  })
  if (sort) params.set('sort', sort)
  const data = await getJson(`${BASE}/search.json?${params}`, signal)
  return {
    total: data.numFound,
    books: data.docs.map((d) => ({
      id: d.key.replace('/works/', ''),
      title: d.title,
      author: d.author_name?.[0] || 'Penulis tidak diketahui',
      year: d.first_publish_year,
      cover: d.cover_i,
      editions: d.edition_count,
      rating: d.ratings_average,
    })),
  }
}

export async function getBookDetail(id, signal) {
  const work = await getJson(`${BASE}/works/${id}.json`, signal)
  const authors = await Promise.all(
    (work.authors || []).map((a) =>
      getJson(`${BASE}${a.author.key}.json`, signal).then((r) => r.name).catch(() => null)
    )
  )
  const desc = typeof work.description === 'string' ? work.description : work.description?.value
  return {
    id,
    title: work.title,
    authors: authors.filter(Boolean),
    description: desc,
    subjects: (work.subjects || []).slice(0, 12),
    cover: work.covers?.[0],
    firstPublished: work.first_publish_date,
  }
}
