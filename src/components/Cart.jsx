import './Cart.css';

export default function Cart({ items, onClose, onRemove, onClear }) {
  const formatPrice = (price) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);

  const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItems = items.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-panel" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>🛒 Mi Carrito</h2>
          <span className="cart-total-badge">{totalItems} ítems</span>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span>😢</span>
            <p>Tu carrito está vacío</p>
            <small>¡Agrega unos snacks deliciosos!</small>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map(item => (
                <li key={item.id} className="cart-item">
                  <span className="item-emoji">{item.emoji}</span>
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-price">{formatPrice(item.price)} × {item.qty}</span>
                  </div>
                  <span className="item-subtotal">{formatPrice(item.price * item.qty)}</span>
                  <button className="remove-btn" onClick={() => onRemove(item.id)}>✕</button>
                </li>
              ))}
            </ul>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total:</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button className="checkout-btn">🎉 ¡Comprar ahora!</button>
              <button className="clear-btn" onClick={onClear}>🗑️ Vaciar carrito</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
