import { useState } from 'react';
import './ProductCard.css';

export default function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);

  return (
    <div
      className="product-card"
      style={{ '--card-color': product.color, '--card-accent': product.accent }}
    >
      <div className="card-badge">{product.badge}</div>

      <div className="card-emoji-wrap">
        <span className="card-emoji">{product.emoji}</span>
      </div>

      <div className="card-body">
        <h3 className="card-name">{product.name}</h3>
        <p className="card-desc">{product.description}</p>

        <div className="card-footer">
          <span className="card-price">{formatPrice(product.price)}</span>
          <button
            className={`add-btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {added ? '✅ Listo!' : '+ Carrito'}
          </button>
        </div>
      </div>
    </div>
  );
}
