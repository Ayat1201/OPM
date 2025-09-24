import "./App.css"

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-brand">OPM</div>
        <div className="nav-menu">
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#company">Company</a>
          <a href="#blog">Blog</a>
          <a href="#contacts">Contacts</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title gradient-text">
            Your favorite products just a click away!
          </h1>
          <p className="hero-description">
            OPM is a digital marketplace focused on smart interactions, delightful UX, and cutting-edge product solutions.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        
        {/* Floating 3D Objects */}
        <div className="floating-objects">
          {/* AirPods */}
          <div className="floating-object airpods">
            <div className="airpod-case"></div>
            <div className="airpod-left"></div>
            <div className="airpod-right"></div>
          </div>
          
          {/* Sp5der Logo with Stars */}
          <div className="floating-object sp5der-container">
            <div className="sp5der-logo">sp5der</div>
            <div className="star star-1"></div>
            <div className="star star-2"></div>
            <div className="star star-3"></div>
            <div className="star star-4"></div>
            <div className="star star-5"></div>
            <div className="star star-6"></div>
          </div>
          
          {/* Abstract Shapes */}
          <div className="floating-object abstract-shape shape-1"></div>
          <div className="floating-object abstract-shape shape-2"></div>
          <div className="floating-object abstract-shape shape-3"></div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="projects" id="projects">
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

      {/* Services */}
      <section className="services" id="services">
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

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">OPM</div>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact</a>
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


          {/* Sp5der Logo with Stars and Dots */}
          <div className="floating-object sp5der-container">
            <div className="sp5der-logo">sp5der</div>
            <div className="star star-1"></div>
            <div className="star star-2"></div>
            <div className="star star-3"></div>
            <div className="star star-4"></div>
            <div className="star star-5"></div>
            <div className="star star-6"></div>
            <div className="dot dot-1"></div>
            <div className="dot dot-2"></div>
            <div className="dot dot-3"></div>
          </div>
