import './about.css';

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-content">
          <h1 className="about-title">About</h1>
          <div className="about-text">
            <div className="about-item">
              <h2>About Project</h2>
              <p>
                This is a showcase project featuring beautiful animations and visual effects
                built with React, TypeScript, and Vite.
              </p>
            </div>
            <div className="about-item">
              <h2>Technologies Used</h2>
              <ul className="tech-list">
                <li>React 19</li>
                <li>TypeScript</li>
                <li>React Router 7</li>
                <li>Vite</li>
                <li>Swiper JS</li>
              </ul>
            </div>
            <div className="about-item">
              <h2>Features</h2>
              <p>
                ✨ Navigation component with smooth animations<br/>
                🎨 Attractive CSS effects<br/>
                ⚡ High performance and optimized<br/>
                📱 Responsive design<br/>
                🎭 Smooth page transitions
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
