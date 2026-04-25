import './CategoryFilter.css';

const categoryEmojis = {
  todos: '🍽️',
  papas: '🥔',
  maíz: '🌽',
  dulces: '🍬',
  nueces: '🥜',
  galletas: '🍪',
};

export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="cat-filter">
      {categories.map(cat => (
        <button
          key={cat}
          className={`cat-btn ${active === cat ? 'active' : ''}`}
          onClick={() => onSelect(cat)}
        >
          <span>{categoryEmojis[cat] || '🍴'}</span>
          <span className="cat-label">{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
        </button>
      ))}
    </div>
  );
}
