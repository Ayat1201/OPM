import "./App.css"

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-brand">OPM</div>
        <div className="nav-menu">
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#company">Company</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      
      <main className="main">
        <section className="hero">
          <h1 className="hero-title">
            Your favorite products just a click away!
          </h1>
          <p className="hero-subtitle">
            OPM is a digital marketplace focused on smart interactions, delightful UX, and cutting-edge product solutions.
          </p>
          <div className="hero-cta">
            <button className="cta-button">Get Started</button>
            <button className="cta-button secondary">Learn More</button>
          </div>
        </section>

        <section className="projects">
          <h2 className="section-title">Featured Products</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image"></div>
              <h3>Smart Home Hub</h3>
              <p>Control your entire home with one device</p>
            </div>
            <div className="project-card">
              <div className="project-image"></div>
              <h3>AI Assistant</h3>
              <p>Your personal productivity companion</p>
            </div>
            <div className="project-card">
              <div className="project-image"></div>
              <h3>Fitness Tracker</h3>
              <p>Track your health and wellness journey</p>
            </div>
            <div className="project-card">
              <div className="project-image"></div>
              <h3>Wireless Earbuds</h3>
              <p>Premium sound quality meets comfort</p>
            </div>
          </div>
        </section>

        <section className="services">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>Product Discovery</h3>
              <p>Find the perfect products tailored to your needs</p>
            </div>
            <div className="service-card">
              <h3>Smart Recommendations</h3>
              <p>AI-powered suggestions based on your preferences</p>
            </div>
            <div className="service-card">
              <h3>Fast Delivery</h3>
              <p>Lightning-fast shipping to your doorstep</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">OPM</div>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p> 2025, OPM</p>
        </div>
      </footer>
    </div>
  )
}

export default App
