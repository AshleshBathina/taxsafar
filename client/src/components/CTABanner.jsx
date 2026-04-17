import { Link } from 'react-router-dom'
import './CTABanner.css'

export default function CTABanner() {
  return (
    <section className="cta-banner" id="contact">
      <div className="cta-banner__bg-glow" />
      <div className="container cta-banner__inner">
        <div className="cta-banner__content">
          <span className="section-label">Get Started Today</span>
          <h2 className="cta-banner__title">
            Ready to Simplify Your<br />
            <span className="gradient-text">Tax & Compliance?</span>
          </h2>
          <p className="cta-banner__sub">
            Join 50+ businesses that trust TaxSafar. Talk to an expert today — it's free!
          </p>
          <div className="cta-banner__actions">
            <Link to="/login" className="btn btn-primary">
              Get Started Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
            <a href="mailto:support@taxsafar.com" className="btn btn-ghost">
              📧 Email Us
            </a>
          </div>
        </div>
        <div className="cta-banner__features">
          {['No hidden charges', 'Free first consultation', 'Pan-India service', 'Expert CA team'].map(f => (
            <div key={f} className="cta-feature">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
