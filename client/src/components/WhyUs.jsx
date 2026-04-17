import './WhyUs.css'

const features = [
  {
    icon: '🔐',
    title: 'Expert Tax Professionals',
    desc: 'Backed by qualified CAs, CS professionals, and legal experts with decades of combined experience.',
  },
  {
    icon: '⚡',
    title: 'Fast & Reliable',
    desc: 'We deliver accurate, timely results so your business never faces compliance delays or penalties.',
  },
  {
    icon: '🌐',
    title: 'Pan-India Reach',
    desc: 'Serve clients across India with online-first delivery — no location constraints, ever.',
  },
  {
    icon: '💰',
    title: 'Affordable Pricing',
    desc: 'Premium professional services without premium pricing. We grow with your business, not against it.',
  },
]

export default function WhyUs() {
  return (
    <section className="whyus section-pad" id="about">
      <div className="container whyus__inner">
        <div className="whyus__content">
          <span className="section-label">Why Choose Us</span>
          <h2 className="section-title">
            Your Compliance, <span>Our Priority</span>
          </h2>
          <p className="section-subtitle">
            We don't just file your taxes — we partner with you for long-term financial health and regulatory peace of mind.
          </p>
          <a href="#services" className="btn btn-primary" onClick={e => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View Our Services
          </a>
        </div>
        <div className="whyus__features">
          {features.map((f, i) => (
            <div className="whyus__feature glass-card" key={f.title} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="whyus__feature-icon">{f.icon}</div>
              <div>
                <h4 className="whyus__feature-title">{f.title}</h4>
                <p className="whyus__feature-desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
