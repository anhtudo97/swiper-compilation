import './home.css';

const Home = () => {
  return (
    <section className="home-section">
      <div className="home-container">
        <div className="home-content">
          <h1 className="home-title">Welcome to Home</h1>
          <p className="home-subtitle">Explore Beautiful Animations</p>
          <div className="home-cards">
            <div className="card">
              <div className="card-icon">✨</div>
              <h3>Creative</h3>
              <p>Amazing creative effects</p>
            </div>
            <div className="card">
              <div className="card-icon">🎨</div>
              <h3>Design</h3>
              <p>Modern and creative design</p>
            </div>
            <div className="card">
              <div className="card-icon">⚡</div>
              <h3>Performance</h3>
              <p>High-performance optimization</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
