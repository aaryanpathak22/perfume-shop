export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div>
          <h1>Discover scents that feels like you</h1>
          <p>Hand-picked perfumes with notes that linger—woody, floral, citrusy.</p>
          <div style={{ display:'flex', gap:12 }}>
            <button>Shop new arrivals</button>
            <button style={{ background:'#232a3d', color:'var(--text)' }}>View bestsellers</button>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-bottle" />
          <div>
            <strong>Amber Hour</strong>
            <div className="hero-note">Bergamot • Amber • Vanilla — warm & cozy.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
