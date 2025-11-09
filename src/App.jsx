import { useEffect } from "react";
import "./index.css";

export default function App() {
  useEffect(() => {
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (href.length > 1 && href.startsWith("#")) {
          e.preventDefault();
          const el = document.querySelector(href);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Intersection Observer for fade-in
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".fade-in").forEach((el) => io.observe(el));
  }, []);

  return (
    <>

      {/* NAV */}
      <header className="nav-wrap">
        <nav className="navbar container">
          <div className="brand">
            <div className="logo-mark">
              <img src="logo.png" alt="logo" />
            </div>
            <div className="brand-text">
              <span className="brand-name">Menufy</span>
              <small className="brand-tag">Digital Menu Solutions</small>
            </div>
          </div>

          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#demos">Demos</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#works">How It Works</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <a className="btn btn-cta" href="#contact">Get Started</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero container fade-in">
        <div className="hero-left">
          <h1>Digital Menu for Modern Restaurants</h1>
          <p className="lead">
            Upgrade your restaurant with an interactive QR code menu that's easy, stylish & always updated.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#demos">View Demos</a>
            <a className="btn btn-outline" href="#pricing">See Pricing</a>
          </div>

          <div className="stats">
            <div className="stat"><strong>50+</strong><span>Happy Clients</span></div>
            <div className="stat"><strong>100+</strong><span>Menus Created</span></div>
            <div className="stat"><strong>24/7</strong><span>Support</span></div>
            <div className="stat"><strong>₹999</strong><span>Starting Price</span></div>
          </div>
        </div>

        <div className="hero-right">
          <div className="mockup-card">
            <img src="menu-mockup.png" alt="menu mockup" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about container fade-in">
        <h2 className="section-title">About Menufy</h2>
        <p className="section-sub">Transforming dining experiences through innovative digital solutions</p>

        <div className="about-grid">
          <div className="about-left">
            <h3>Our Story</h3>
            <p>Menufy started with a simple idea — to turn printed menus into a smart digital experience.</p>
            <p>Today Menufy helps cafes, restaurants and hotels move to contactless ordering.</p>

            <div className="mission">
              <h4>Our Mission</h4>
              <p>Make digital menu tech accessible and elegant for restaurants of all sizes.</p>
            </div>
          </div>

          <div className="about-right">
            <h3>Why Choose Us?</h3>
            <ul className="why-list">
              <li><strong>Innovation-Driven</strong><span>We build tools that evolve with your business.</span></li>
              <li><strong>Customer-Focused</strong><span>Dedicated support & tailored solutions.</span></li>
              <li><strong>Results-Oriented</strong><span>Increase efficiency and revenue.</span></li>
            </ul>

            <div className="values">
              <span className="pill">Excellence</span>
              <span className="pill">Innovation</span>
              <span className="pill">Reliability</span>
              <span className="pill">Creativity</span>
              <span className="pill">Partnership</span>
            </div>
          </div>
        </div>
      </section>

      {/* DEMOS */}
      <section id="demos" className="demos container fade-in">
        <h2 className="section-title">Live Demos</h2>
        <p className="section-sub">Experience our premium digital menu solutions</p>

        <div className="demo-cards">
          <div className="demo-card">
            <div className="demo-icon">🏨</div>
            <h3>Hotel Navrang</h3>
            <p>Complete digital menu for premium dining.</p>
            <a className="btn btn-demo" href="https://hotal-ordering-system.vercel.app/" target="_blank">View Demo</a>
          </div>

          <div className="demo-card">
            <div className="demo-icon">🍽️</div>
            <h3>Hotel Navrang</h3>
            <p>Interactive menu with modern UI.</p>
            <a className="btn btn-demo" href="https://hotal-ordering-system.vercel.app/" target="_blank">View Demo</a>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="features container fade-in">
        <h2 className="section-title">Why Choose Menufy?</h2>
        <p className="section-sub">Premium features for a premium dining experience</p>

        <div className="features-grid">
          <div className="feature"><div className="feature-icon">📱</div><h4>Easy to Use</h4><p>Scan QR → Menu opens instantly.</p></div>
          <div className="feature"><div className="feature-icon">🔄</div><h4>Instant Updates</h4><p>Update menu instantly.</p></div>
          <div className="feature"><div className="feature-icon">🎨</div><h4>Modern Branding</h4><p>Custom designs.</p></div>
          <div className="feature"><div className="feature-icon">🔳</div><h4>QR Code Tech</h4><p>No mobile app required.</p></div>
          <div className="feature"><div className="feature-icon">📈</div><h4>Analytics</h4><p>Insights on customer usage.</p></div>
          <div className="feature"><div className="feature-icon">🔒</div><h4>Secure</h4><p>Enterprise level.</p></div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="works" className="works container fade-in">
        <h2 className="section-title">How It Works</h2>
        <p className="section-sub">Simple steps to transform your restaurant menu</p>

        <div className="steps">
          <div className="step"><div className="step-num">1</div><h4>Consultation</h4><p>Requirements & planning.</p></div>
          <div className="step"><div className="step-num">2</div><h4>Design & Development</h4><p>Custom menu build.</p></div>
          <div className="step"><div className="step-num">3</div><h4>QR Delivery</h4><p>QR code for printing.</p></div>
          <div className="step"><div className="step-num">4</div><h4>Go Live</h4><p>Customers start using.</p></div>
        </div>

        <div className="center-cta">
          <a href="#contact" className="btn btn-primary large">Start Your Project Today</a>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="pricing container fade-in">
        <h2 className="section-title">Premium Pricing</h2>
        <p className="section-sub">Choose the perfect plan</p>

        <div className="pricing-cards">
          <div className="price-card">
            <h3>Basic Plan</h3>
            <p className="price">₹699 <span>/one-time</span></p>
            <ul>
              <li>Digital QR Menu</li>
              <li>Custom Branding</li>
              <li>Instant Updates</li>
            </ul>
            <a className="btn btn-outline" href="#contact">Get Started</a>
          </div>

          <div className="price-card highlight">
            <h3>Silver Plan</h3>
            <p className="price">₹1999 <span>/one-time</span></p>
            <ul>
              <li>Personalized Website</li>
              <li>WhatsApp Ordering</li>
              <li>Up to 100 Menu Items</li>
            </ul>
            <a className="btn btn-primary" href="#contact">Get Started</a>
          </div>

          <div className="price-card">
            <h3>Premium Plan</h3>
            <p className="price">₹2999 <span>/one-time</span></p>
            <ul>
              <li>Unlimited Menu Items</li>
              <li>Priority Support</li>
            </ul>
            <a className="btn btn-outline" href="#contact">Get Started</a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials container fade-in">
        <h2 className="section-title">What Our Clients Say</h2>
        <div className="test-grid">
          <div className="test-card"><h4>Hotel Dhanlaxmi</h4><p>“Transformed our dining experience.”</p></div>
          <div className="test-card"><h4>Hotel Aamatran</h4><p>“WhatsApp ordering is a game-changer.”</p></div>
          <div className="test-card"><h4>Cafe Delight</h4><p>“Instant updates and modern look.”</p></div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact container fade-in">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-sub">Ready to transform your restaurant?</p>

        <div className="contact-box">
          <div className="contact-info">
            <div className="info-row"><strong>Call us at</strong><span>+91 9322484356</span></div>
            <div className="info-row"><strong>Email</strong><span>menufyofficial@gmail.com</span></div>
            <a className="btn btn-whatsapp" href="#" target="_blank">Chat on WhatsApp</a>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Demo request sent (this is a mock).");
            }}
          >
            <input type="text" placeholder="Your name" required />
            <input type="text" placeholder="Business / Restaurant name" required />
            <input type="tel" placeholder="Phone / WhatsApp number" required />
            <input type="email" placeholder="Email address" required />
            <textarea rows="4" placeholder="Message (optional)"></textarea>
            <button type="submit" className="btn btn-primary">Request Demo</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="f-left">
            <div className="brand small">
              <div className="logo-mark">🟡</div>
              <div className="brand-text">
                <span className="brand-name">Menufy</span>
                <small className="brand-tag">Digital Menu Solutions</small>
              </div>
            </div>
          </div>
          <div className="f-right">
            <p>© 2025 Menufy. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </>
  );
}
