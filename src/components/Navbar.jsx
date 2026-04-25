import { useState } from 'react';
import './Navbar.css';

export default function Navbar({ cartCount, onCartClick, activeSection, onNavClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id: 'productos', label: '🍟 Productos' },
    { id: 'categorias', label: '🗂️ Categorías' },
    { id: 'nosotros', label: '💛 Nosotros' },
  ];

  const handleNav = (id) => {
    onNavClick(id);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={() => handleNav('home')}>
          <span className="brand-icon">🍕</span>
          <span className="brand-name">ComidApp</span>
        </div>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <li key={link.id}>
              <button
                className={`nav-btn ${activeSection === link.id ? 'active' : ''}`}
                onClick={() => handleNav(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button className="cart-btn" onClick={onCartClick}>
            🛒
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </button>
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
