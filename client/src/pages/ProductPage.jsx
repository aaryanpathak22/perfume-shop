// client/src/pages/ProductPage.jsx
import { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Reviews from '../components/reviews/Reviews'

export default function ProductPage() {
  const { id } = useParams()
  const [item, setItem] = useState(null)

  useEffect(() => {
    fetch(`/api/products/${id}`).then(r => r.json()).then(setItem)
  }, [id])

  // derive images list (fallback to single image if array empty)
  const imgs = useMemo(() => {
    if (!item) return []
    const arr = (item.images && item.images.length ? item.images : [item.image]).filter(Boolean)
    return arr.length ? arr : []
  }, [item])

  const [active, setActive] = useState(0)
  useEffect(() => { setActive(0) }, [id]) // reset when navigating to another product

  if (!item) return <div className="container" style={{ padding: '32px 0' }}>Loading…</div>

  return (
    <>
      <Navbar />
      <div className="container" style={{ padding: '24px 0 48px' }}>
        <Link to="/" style={{ color: 'var(--muted)' }}>&larr; Back</Link>

        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: '1fr 1.2fr', marginTop: 12 }}>
          {/* MAIN IMAGE */}
          <div>
            <div style={{ borderRadius:16, overflow:'hidden', height:360, background:'linear-gradient(180deg,#c7a17a,#8b6a4b)' }}>
              {imgs[active] ? (
                <img
                  src={imgs[active]}
                  alt={`${item.name} bottle`}
                  style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                />
              ) : null}
            </div>

            {/* THUMBNAILS */}
            {imgs.length > 1 && (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:10, marginTop:10 }}>
                {imgs.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    style={{
                      borderRadius:10,
                      overflow:'hidden',
                      border: i === active ? '2px solid var(--brand)' : '1px solid #232a3d',
                      padding:0,
                      background:'transparent',
                      height:70,
                      cursor:'pointer'
                    }}
                    title={`View image ${i+1}`}
                  >
                    <img
                      src={src}
                      alt={`${item.name} thumbnail ${i+1}`}
                      style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* DETAILS */}
          <div>
            <h1 style={{ marginTop: 0 }}>{item.name}</h1>
            <div style={{ color: 'var(--muted)' }}>{item.brand}</div>
            <div style={{ margin: '12px 0', fontSize: 24, color: 'var(--brand)' }}>${item.price}</div>
            <p>{item.description}</p>
            <div style={{ marginTop: 12, color: 'var(--muted)' }}>
              Notes: {item.notes?.join(' • ')}
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button>Buy now</button>
              <button
                style={{ background: '#232a3d', color: 'var(--text)' }}
                onClick={() => {
                  const url = window.location.href
                  if (navigator.share) {
                    navigator.share({ title: item.name, text: item.description, url })
                  } else {
                    navigator.clipboard.writeText(url)
                    alert('Link copied to clipboard!')
                  }
                }}
              >
                Share
              </button>
            </div>
          </div>
        </div>

        {/* REVIEWS */}
        <Reviews productId={id} />
      </div>
    </>
  )
}
