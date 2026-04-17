import './ServicesSection.css'

const services = [
  {
    icon: '📄',
    title: 'Return Filing',
    subtitle: 'GST, Income Tax, TDS, FSSAI & more',
    points: [
      'Expert-led return filing across all tax types.',
      'Ensure compliance with latest tax regulations.',
      'Fast, accurate, and stress-free submission.',
      'Dedicated support for error resolution.',
    ],
    color: '#10b981',
  },
  {
    icon: '⚖️',
    title: 'Assessment & Notice Resolution',
    subtitle: 'Income Tax, GST, Professional Tax & more',
    points: [
      'Clear handling of income tax or GST notices.',
      'Case-specific consultation with experts.',
      'Drafting and filing replies to tax authorities.',
      'Support for scrutiny, assessments, and appeals.',
    ],
    color: '#6366f1',
  },
  {
    icon: '🏛️',
    title: 'Registrations & Compliance',
    subtitle: 'Company, GST, Trademark, MSME & more',
    points: [
      'Start-to-finish company and LLP incorporation.',
      'Annual filings, strike-off, and legal drafting.',
      'Registrations for GST, MSME, FSSAI, Copyright.',
      'Comprehensive legal and compliance support.',
    ],
    color: '#f59e0b',
  },
  {
    icon: '🏢',
    title: 'Virtual Office Facilities',
    subtitle: 'For GST, MCA Registrations & more',
    points: [
      'Professional address for registration purposes.',
      'Pan-India presence with instant setup.',
      'Courier handling and virtual assistant options.',
      'GST/MCA compliant documentation provided.',
    ],
    color: '#ec4899',
  },
  {
    icon: '💼',
    title: 'Consultancy & Compliances',
    subtitle: 'Tax, Business, Start-up & more',
    points: [
      'Start-up registration and pitch-deck assistance.',
      'Business structuring and tax advisory.',
      'Ongoing compliance monitoring & strategy.',
      'End-to-end growth and legal guidance.',
    ],
    color: '#14b8a6',
  },
  {
    icon: '📊',
    title: 'Virtual Accounting & Bookkeeping',
    subtitle: 'Cloud & Client Based Services',
    points: [
      'Real-time cloud-based bookkeeping systems.',
      'Data protection & confidentiality assurance.',
      'Timely reports and monthly reconciliation.',
      'Accounts maintenance tailored to your business.',
    ],
    color: '#8b5cf6',
  },
  {
    icon: '🏦',
    title: 'Loan Assistance & Documentation',
    subtitle: 'Business, Home, Gold, Education & Personal',
    points: [
      'Expert help in choosing the best loan offers.',
      'Documentation and eligibility support.',
      'Quick approval and smooth processing.',
      'Customized loan strategies based on need.',
    ],
    color: '#f97316',
  },
  {
    icon: '📈',
    title: 'Financial Planning & Investment',
    subtitle: 'Wealth Management & Investment Guidance',
    points: [
      'Tax-efficient investment strategies.',
      'Goal-based financial planning support.',
      'Mutual funds, ELSS, SIPs & portfolio management.',
      'Guidance by SEBI-registered advisors.',
    ],
    color: '#10b981',
  },
]

export default function ServicesSection() {
  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="section-header centered">
          <span className="section-label">Our Services</span>
          <h2 className="section-title">Everything Your Business Needs</h2>
          <p className="section-subtitle">
            From tax filing to financial planning — we handle all your compliance needs under one roof.
          </p>
        </div>

        <div className="services__grid">
          {services.map((svc, i) => (
            <div
              className="service-card glass-card"
              key={svc.title}
              style={{ animationDelay: `${i * 0.07}s`, '--accent': svc.color }}
            >
              <div className="service-card__icon" style={{ background: `${svc.color}18`, color: svc.color }}>
                <span>{svc.icon}</span>
              </div>
              <h3 className="service-card__title">{svc.title}</h3>
              <p className="service-card__subtitle">{svc.subtitle}</p>
              <ul className="service-card__points">
                {svc.points.map(p => (
                  <li key={p}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                    {p}
                  </li>
                ))}
              </ul>
              <button className="service-card__btn">Know More →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
