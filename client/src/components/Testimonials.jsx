import './Testimonials.css'

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Startup Founder, Delhi',
    avatar: 'RS',
    color: '#10b981',
    stars: 5,
    text: 'TaxSafar made our company incorporation and GST registration completely hassle-free. Their team responded within hours and guided us through every step. Highly recommended!',
  },
  {
    name: 'Priya Mehta',
    role: 'Freelancer, Mumbai',
    avatar: 'PM',
    color: '#6366f1',
    stars: 5,
    text: 'I was terrified of filing ITR as a freelancer with multiple income sources. TaxSafar handled everything accurately and got me a great refund. Will definitely use again!',
  },
  {
    name: 'Arun Nair',
    role: 'SME Owner, Bangalore',
    avatar: 'AN',
    color: '#f59e0b',
    stars: 5,
    text: 'From GST notices to annual compliance, TaxSafar is now our go-to partner. Their virtual accounting service saves us 10+ hours every month. Outstanding value for money.',
  },
]

function Stars({ count }) {
  return (
    <div className="stars">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="testimonials section-pad">
      <div className="container">
        <div className="section-header centered">
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">Real stories from real businesses we've helped across India.</p>
        </div>
        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card glass-card" key={t.name} style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="testimonial-card__quote">"</div>
              <Stars count={t.stars} />
              <p className="testimonial-card__text">{t.text}</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar" style={{ background: `${t.color}22`, color: t.color }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="testimonial-card__name">{t.name}</div>
                  <div className="testimonial-card__role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
