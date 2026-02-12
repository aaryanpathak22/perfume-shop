import { Link } from 'react-router-dom'

export default function ProductCard({ p }) {
  const cover = (p.images && p.images.length ? p.images[0] : p.image) || ''
  return (
    <Link to={`/product/${p._id}`} className="card" title={`${p.name} by ${p.brand}`}>
      <div className="card-img">
        {cover ? <img src={cover} alt={`${p.name} bottle`} loading="lazy" /> : null}
      </div>
      <div className="card-body">
        <div className="card-title">{p.name}</div>
        <div className="card-meta">
          <span className="price">${p.price}</span><span className="dot">•</span>
          <span className="brand">{p.brand}</span>
        </div>
        <div className="card-notes">{p.notes?.slice(0, 3).join(' • ')}</div>
      </div>
    </Link>
  )
}
  