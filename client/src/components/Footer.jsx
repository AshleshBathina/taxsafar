import { Link } from 'react-router-dom'
import './Footer.css'

const links = {
  Services: [
    { label: 'Return Filing', href: '#services' },
    { label: 'GST Registration', href: '#services' },
    { label: 'Virtual Accounting', href: '#services' },
    { label: 'Consultancy', href: '#services' },
    { label: 'Loan Assistance', href: '#services' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Blogs', href: '#' },
    { label: 'FAQs', href: '#' },
    { label: 'Contact', href: '#contact' },
  ],
  Support: [
    { label: 'Terms of Use', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Payment Policy', href: '#' },
    { label: 'Help Center', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <span className="logo-tax">TAX</span>
            <span className="logo-safar">safar</span>
          </Link>
          <p className="footer__desc">
            India's trusted one-stop platform for all tax & compliance needs. Powered by experts, driven by trust.
          </p>
          <a href="mailto:support@taxsafar.com" className="footer__email">
            📧 support@taxsafar.com
          </a>
          <div className="footer__socials">
            {['fb', 'ig', 'tw', 'li'].map(s => (
              <a key={s} href="#" className="footer__social" aria-label={s}>#</a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(links).map(([heading, items]) => (
          <div className="footer__col" key={heading}>
            <h4 className="footer__col-title">{heading}</h4>
            <ul className="footer__col-links">
              {items.map(item => (
                <li key={item.label}>
                  <a href={item.href} className="footer__col-link"
                    onClick={e => {
                      if (item.href.startsWith('#') && item.href !== '#') {
                        e.preventDefault()
                        document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© 2026 TaxSafar. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#">Privacy & Terms</a>
            <a href="#contact" onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
