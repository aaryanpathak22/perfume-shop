// client/src/components/reviews/Reviews.jsx
import { useEffect, useState } from 'react';

export default function Reviews({ productId }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ author: '', text: '', rating: 5 });
  const [loading, setLoading] = useState(true);

  // load reviews on mount and when productId changes
  useEffect(() => {
    let alive = true;
    fetch(`/api/reviews/${productId}`)
      .then(r => r.json())
      .then(d => { if (alive) { setItems(d); setLoading(false); } })
      .catch(() => setLoading(false));
    return () => { alive = false; };
  }, [productId]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'rating' ? Number(value) : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.author.trim() || !form.text.trim()) return;

    const res = await fetch(`/api/reviews/${productId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const created = await res.json();

    if (res.ok) {
      // show new review at the top
      setItems(prev => [created, ...prev]);
      setForm({ author: '', text: '', rating: 5 });
    } else {
      alert(created.error || 'Failed to add review');
    }
  }

  return (
    <section className="container" style={{ padding: '24px 0 64px' }}>
      <h3 style={{ marginBottom: 12 }}>Reviews</h3>

      {/* form */}
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, maxWidth: 560 }}>
        <div style={{ display: 'grid', gap: 8, gridTemplateColumns: '2fr 1fr' }}>
          <input
            name="author"
            value={form.author}
            onChange={onChange}
            placeholder="Your name"
            style={inputStyle}
          />
          <select
            name="rating"
            value={form.rating}
            onChange={onChange}
            style={inputStyle}
            aria-label="Rating"
          >
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} ★</option>)}
          </select>
        </div>

        <textarea
          name="text"
          value={form.text}
          onChange={onChange}
          placeholder="Write your review…"
          rows={3}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
        <div>
          <button type="submit">Post review</button>
        </div>
      </form>

      {/* list */}
      <div style={{ marginTop: 18 }}>
        {loading ? (
          <div>Loading…</div>
        ) : items.length === 0 ? (
          <div style={{ color: 'var(--muted)' }}>No reviews yet. Be the first!</div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 12 }}>
            {items.map(r => (
              <li key={r._id} style={reviewCard}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>{r.author}</strong>
                  <span title={`${r.rating} stars`}>{'★'.repeat(r.rating)}</span>
                </div>
                <div style={{ color: 'var(--muted)', fontSize: 14 }}>
                  {new Date(r.createdAt).toLocaleString()}
                </div>
                <p style={{ marginTop: 8 }}>{r.text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const inputStyle = {
  background: '#121726',
  color: 'var(--text)',
  border: '1px solid #232a3d',
  borderRadius: 8,
  padding: '10px 12px'
};

const reviewCard = {
  background: 'linear-gradient(135deg, #161c2a, #141824)',
  border: '1px solid #232a3d',
  borderRadius: 12,
  padding: 14
};
