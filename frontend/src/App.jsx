import { useState, useEffect } from 'react'
import logok from './assets/logok.jpeg'
import land from './assets/land.jpg'
import './App.css'

const services = [
  {
    num: '01',
    icon: '📈',
    title: 'Direct Bookings & Demand Capture',
    desc: 'Turn your website into your highest-performing sales channel.',
    items: [
      'Conversion-Optimized Web Design',
      'Booking Engine Integration',
      'Multi-Channel Management',
      'Performance Marketing for Hotels',
      'Metasearch & Maps Optimization',
      'Content & Creative Production',
    ],
  },
  {
    num: '02',
    icon: '⚡',
    title: 'Hospitality Tech & Guest Automation',
    desc: 'Automate guest touchpoints from check-in to checkout.',
    items: [
      'PMS Setup & Migration',
      '24/7 AI Guest Messaging',
      'Contactless Check-In & Digital Keys',
      'Automated Cart Recovery',
      'Automated Review & Reputation Systems',
      'WiFi Monetization & Data Capture',
    ],
  },
  {
    num: '03',
    icon: '💎',
    title: 'Revenue Optimization & Loyalty',
    desc: 'Maximize every stay\'s revenue potential and lifetime value.',
    items: [
      'AI Dynamic Pricing (RMS)',
      'Automated Pre-Arrival Upselling',
      'Corporate & B2B Booking Portals',
      'Guest Loyalty Programs',
    ],
  },
  {
    num: '04',
    icon: '🏗️',
    title: 'Operational Efficiency & Back-of-House',
    desc: 'Streamline operations so your team can focus on guests.',
    items: [
      'Digital Housekeeping & Maintenance',
      'Labor Management & AI Scheduling',
      'IoT Smart Rooms & Energy Control',
      'POS & F&B System Integration',
    ],
  },
  {
    num: '05',
    icon: '📊',
    title: 'Analytics, Strategy & Training',
    desc: 'Data-driven decisions backed by real-time intelligence.',
    items: [
      'Real-Time Hotel BI Dashboards',
      'Staff Training & Digital SOP Playbooks',
      'Data Security & GDPR Compliance',
    ],
  },
]

const testimonials = [
  {
    text: 'Kaya transformed our direct booking revenue in just 90 days. We reduced OTA dependency by 30% and our website now converts at 4x its previous rate.',
    name: 'Marco Ferreira',
    role: 'General Manager, Villa Serena Resort',
    initial: 'M',
  },
  {
    text: 'The AI guest messaging system alone recovered enough abandoned bookings to pay for a full year of service. The ROI speaks for itself.',
    name: 'Priya Nair',
    role: 'Owner, The Garden Boutique Hotels',
    initial: 'P',
  },
  {
    text: 'From PMS migration to dynamic pricing — Kaya handled everything. Our RevPAR is up 22% year-on-year and the team is half as stressed.',
    name: 'James Okafor',
    role: 'Director of Operations, Lagoon View Collection',
    initial: 'J',
  },
  {
    text: 'Finally, a hospitality agency that understands both the tech and the guest experience. Kaya is the partner we wish we had from the start.',
    name: 'Sophie Laurent',
    role: 'CEO, Côte d\'Azur Hospitality Group',
    initial: 'S',
  },
]

const processSteps = [
  {
    num: '01',
    title: 'Discovery & Audit',
    desc: 'We map your current tech stack, booking funnel, and revenue gaps to build a tailored growth blueprint.',
    active: true,
  },
  {
    num: '02',
    title: 'Strategy & Roadmap',
    desc: 'A 90-day prioritized action plan targeting the highest-impact opportunities first.',
  },
  {
    num: '03',
    title: 'Implementation',
    desc: 'Our team handles all setup, migration, and integration — zero disruption to your daily operations.',
  },
  {
    num: '04',
    title: 'Optimize & Scale',
    desc: 'Continuous monitoring, reporting, and optimization to compound results month after month.',
  },
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">

      {/* NAV */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <img src={logok} className="nav-logo"/>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#process">How We Work</a></li>
          <li><a href="#results">Results</a></li>
          <li><a href="#contact" className="nav-cta">Get Started</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">Hospitality Growth Partner</p>
          <h1>We Fill<br />Your Rooms.<br /><em>Not OTA Pockets.</em></h1>
          <p className="hero-sub">
            Kaya Vertical Agency helps hotels, resorts, and boutique properties
            build the tech stack and marketing engine to own their bookings,
            automate operations, and grow revenue — directly.
          </p>
          <div className="hero-actions">
            <a href="#services" className="btn-primary">Explore Services</a>
            <a href="#contact" className="btn-ghost">Book a Discovery Call</a>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="intro-strip">
        <div className="intro-stat">
          <strong>15–20%</strong>
          <span>OTA Commission Saved</span>
        </div>
        <div className="intro-stat">
          <strong>4×</strong>
          <span>Website Conversion Rate</span>
        </div>
        <div className="intro-stat">
          <strong>90</strong>
          <span>Days to First Results</span>
        </div>
        <div className="intro-stat">
          <strong>24/7</strong>
          <span>AI Guest Messaging</span>
        </div>
      </div>

      {/* ABOUT */}
      <section className="section about" id="about">
        <div className="about-visual">
          <div className="about-img-frame">
            <img src={land} alt="Luxury resort pool" />
          </div>
          <div className="about-badge">
            <strong>100+</strong>
            <span>Properties<br />Transformed</span>
          </div>
        </div>
        <div className="about-text">
          <p className="section-label">Who We Are</p>
          <h2 className="section-title">
            Built for Hotels<br />That Refuse to<br /><em>Play It Safe</em>
          </h2>
          <p className="section-desc">
            Kaya is a vertical agency — meaning we exist exclusively for
            hospitality. We combine conversion-optimized web design, AI-powered
            automation, and revenue management expertise into one unified growth
            system built around your property.
          </p>
          <br /><br />
          <p className="section-desc">
            No generalist agencies. No cookie-cutter templates. Just a dedicated
            team that speaks hotel, thinks in RevPAR, and builds for direct bookings.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="services-header">
          <div>
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Five Pillars of<br /><em>Hotel Growth</em></h2>
          </div>
          <p className="section-desc">
            From your first impression online to your guest's last touchpoint —
            we own the full revenue lifecycle so you can focus on delivering
            exceptional hospitality.
          </p>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card" key={s.num}>
              <span className="service-icon">{s.icon}</span>
              <span className="service-number">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul className="service-items">
                {s.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="process-section" id="process">
        <p className="section-label">How We Work</p>
        <h2 className="section-title">From Audit to<br /><em>Compounding Growth</em></h2>
        <div className="process-grid">
          {processSteps.map((step) => (
            <div className={`process-step ${step.active ? 'active' : ''}`} key={step.num}>
              <div className="step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section" id="results">
        <p className="section-label">Client Results</p>
        <h2 className="section-title">What Hotel Leaders<br /><em>Are Saying</em></h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initial}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="contact">
        <p className="section-label">Let's Build Together</p>
        <h2>Ready to Own Your<br /><em>Bookings?</em></h2>
        <p>
          Book a free 30-minute discovery call. We'll audit your current setup,
          identify your top revenue leaks, and show you what's possible in 90 days.
        </p>
        <a href="mailto:hello@kayavertical.com" className="btn-light">
          Book a Discovery Call →
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo"><img src={logok} className="nav-logo"/></div>
            <p>
              The only hospitality growth agency you'll ever need — built
              exclusively for hotels, resorts, and boutique properties ready
              to grow direct.
            </p>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Direct Bookings</a></li>
              <li><a href="#services">Guest Automation</a></li>
              <li><a href="#services">Revenue Optimization</a></li>
              <li><a href="#services">Operations</a></li>
              <li><a href="#services">Analytics</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#process">How We Work</a></li>
              <li><a href="#results">Case Studies</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hello@kayavertical.com">hello@kayavertical.com</a></li>
              <li><a href="#">WhatsApp</a></li>
              <li><a href="#">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Kaya Vertical Agency. All rights reserved.</p>
          <div className="footer-socials">
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </footer>

    </div>
  )
}