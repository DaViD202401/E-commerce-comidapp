import './About.css';

export default function About() {
  const features = [
    { emoji: '🚀', title: 'Entrega rápida', desc: 'Tus snacks favoritos llegan en menos de 24 horas.' },
    { emoji: '🎨', title: 'Snacks únicos', desc: 'Curamos los mejores sabores de Colombia y el mundo.' },
    { emoji: '💚', title: '100% Freshness', desc: 'Productos frescos, sellados y con fecha garantizada.' },
    { emoji: '💳', title: 'Pago seguro', desc: 'Múltiples métodos de pago con total seguridad.' },
  ];

  return (
    <section className="about" id="nosotros">
      <div className="about-inner">
        <div className="about-header">
          <div className="about-tag">💛 Nuestra historia</div>
          <h2>Somos los locos del snack 🎉</h2>
          <p>
            ComidApp nació del amor por los sabores colombianos y la obsesión
            de compartirlos con el mundo. Somos un equipo apasionado que cree que
            cada snack es una pequeña celebración. ¡Únete a la fiesta!
          </p>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <span className="feature-emoji">{f.emoji}</span>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
