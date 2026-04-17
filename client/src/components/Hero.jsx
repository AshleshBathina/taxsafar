import { Link } from 'react-router-dom'
import heroImg from '../assets/hero.png'
import './Hero.css'

const stats = [
  { value: '50+', label: 'Happy Clients' },
  { value: 'A+', label: 'Rating' },
  { value: '5+', label: 'Years Experience' },
  { value: '10+', label: 'Expert CAs' },
]

const services = ['ITR Filing', 'GST Registration', 'Accounting', 'Notices', 'Consultancy', 'Virtual Office']

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background decorations */}
      <div className="hero__bg-blob hero__bg-blob--1" />
      <div className="hero__bg-blob hero__bg-blob--2" />
      <div className="hero__grid-lines" />

      <div className="container hero__inner">
        {/* Left Content */}
        <div className="hero__content animate-fade-up">
          <div className="hero__badge">
            <span className="badge-dot" />
            India's Trusted Tax &amp; Compliance Partner
          </div>

          <h1 className="hero__title">
            We Provide Your<br />
            <span className="gradient-text">Business Solutions.</span>
          </h1>

          <p className="hero__subtitle">
            Simplifying compliance, taxation and tax, with all-over solutions to help your business run fine and finish.
          </p>

          {/* Service Pills */}
          <div className="hero__pills">
            {services.map(s => (
              <span key={s} className="hero__pill">{s}</span>
            ))}
          </div>

          <div className="hero__ctas">
            <Link to="/login" className="btn btn-primary">
              Get Started Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
            <a href="#services" className="btn btn-ghost" onClick={e => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Explore Services
            </a>
          </div>

          {/* Stats */}
          <div className="hero__stats">
            {stats.map((s, i) => (
              <div className="hero__stat" key={s.label} style={{ animationDelay: `${0.3 + i * 0.1}s` }}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="hero__image-wrap animate-fade delay-2">
          <div className="hero__image-glow" />
          <img src={heroImg} alt="TaxSafar professionals" className="hero__image" />

          {/* Floating badges */}
          <div className="hero__float-card hero__float-card--tl">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
            <span>ITR Filed Successfully</span>
          </div>
          <div className="hero__float-card hero__float-card--br">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
            <span>A+ Rated Service</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="scroll-mouse"><div className="scroll-mouse__dot" /></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}
