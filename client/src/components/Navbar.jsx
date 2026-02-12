export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <span className="brand-badge">A</span> Aroma
        </div>
        <nav className="nav-links">
          <a href="#">Home</a><a href="#">Collections</a>
          <a href="#">About</a><a href="#">Contact</a>
        </nav>
      </div>
    </header>
  );
}
