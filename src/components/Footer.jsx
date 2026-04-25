import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🍕</span>
          <span className="footer-name">ComidApp</span>
          <p>Los snacks más deliciosos de Colombia, ahora en tu pantalla. 🇨🇴</p>
        </div>

        <div className="footer-links">
          <h4>Categorías</h4>
          <ul>
            <li>🥔 Papas</li>
            <li>🌽 Maíz</li>
            <li>🍬 Dulces</li>
            <li>🥜 Nueces</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Ayuda</h4>
          <ul>
            <li>📦 Envíos</li>
            <li>↩️ Devoluciones</li>
            <li>💬 Contacto</li>
            <li>❓ FAQ</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Síguenos</h4>
          <ul>
            <li>📷 Instagram</li>
            <li>🎵 TikTok</li>
            <li>👥 Facebook</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2025 ComidApp — Hecho con 🧡 en Colombia</span>
        <span>Todos los sabores reservados 🍕</span>
      </div>
    </footer>
  );
}
