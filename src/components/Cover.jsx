export default function Cover({ src, title, large = false }) {
  return src
    ? <img className={`cover ${large ? 'large' : ''}`} src={src} alt={`Sampul ${title}`} loading="lazy" />
    : <div className={`cover placeholder ${large ? 'large' : ''}`}>📖</div>
}
