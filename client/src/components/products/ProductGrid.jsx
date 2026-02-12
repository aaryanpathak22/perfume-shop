import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

export default function ProductGrid() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    fetch('/api/products')
      .then(r => r.json())
      .then(d => { if (alive) { setItems(d); setLoading(false) }})
      .catch(() => setLoading(false))
    return () => { alive = false }
  }, [])

  if (loading) return <div className="container" style={{padding:'24px 0'}}>Loading…</div>

  return (
    <section className="container" style={{padding:'8px 0 48px'}}>
      <h2 style={{margin:'8px 0 12px'}}>Latest perfumes</h2>
      <div className="grid">
        {items.map(p => <ProductCard key={p._id} p={p} />)}
      </div>
    </section>
  )
}
