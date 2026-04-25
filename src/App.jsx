import { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CategoryFilter from './components/CategoryFilter';
import Cart from './components/Cart';
import About from './components/About';
import Footer from './components/Footer';
import { products, categories } from './data/products';
import './App.css';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('todos');
  const [activeSection, setActiveSection] = useState('productos');
  const [searchQuery, setSearchQuery] = useState('');

  // ── Cart logic ──
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((acc, i) => acc + i.qty, 0);

  // ── Filter logic ──
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchCat = activeCategory === 'todos' || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleNavClick = (section) => {
    setActiveSection(section);
    const el = document.getElementById(section === 'home' ? 'home' : section);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        activeSection={activeSection}
        onNavClick={handleNavClick}
      />

      <main>
        {/* Hero */}
        <Hero onShopNow={() => handleNavClick('productos')} />

        {/* Products Section */}
        <section className="products-section" id="productos">
          <div className="section-inner">
            <div className="section-header">
              <h2 className="section-title">🍟 Nuestros Snacks</h2>
              <p className="section-sub">Escoge tu favorito y agrégalo al carrito</p>

              {/* Search */}
              <div className="search-bar">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Busca tu snack favorito..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button className="clear-search" onClick={() => setSearchQuery('')}>✕</button>
                )}
              </div>
            </div>

            {/* Category filter */}
            <div id="categorias">
              <CategoryFilter
                categories={categories}
                active={activeCategory}
                onSelect={setActiveCategory}
              />
            </div>

            {/* Product grid */}
            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map((product, i) => (
                  <div key={product.id} style={{ animationDelay: `${i * 0.07}s` }}>
                    <ProductCard product={product} onAddToCart={addToCart} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <span>😕</span>
                <p>No encontramos snacks con ese criterio</p>
                <button onClick={() => { setSearchQuery(''); setActiveCategory('todos'); }}>
                  Ver todos los snacks
                </button>
              </div>
            )}
          </div>
        </section>

        {/* About */}
        <About />
      </main>

      <Footer />

      {/* Cart drawer */}
      {cartOpen && (
        <Cart
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onClear={clearCart}
        />
      )}
    </div>
  );
}
