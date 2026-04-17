import { useState } from 'react'
import { Link } from 'react-router-dom'
import loginIllustration from '../assets/login.png'
import './LoginPage.css'

export default function LoginPage() {
  const [tab, setTab] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({ email: '', password: '', name: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)

  const update = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <div className="auth-page">
      {/* Left panel */}
      <div className="auth-page__left">
        <div className="auth-page__left-content">
          <Link to="/" className="auth-logo">
            <span className="logo-tax">TAX</span>
            <span className="logo-safar">safar</span>
          </Link>
          <h2 className="auth-page__left-headline">
            Your Compliance<br />
            Journey Starts Here
          </h2>
          <p className="auth-page__left-sub">
            Join thousands of businesses that trust TaxSafar for expert tax filing, GST, and compliance services.
          </p>
          <div className="auth-page__left-pills">
            {['ITR Filing', 'GST Registration', 'Virtual Accounting', 'Consultancy'].map(s => (
              <span key={s} className="hero__pill">{s}</span>
            ))}
          </div>

          <img src={loginIllustration} alt="TaxSafar login illustration" className="auth-page__illustration" />

          <div className="auth-trust">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
            <span>Trusted by 50+ clients across India</span>
          </div>
        </div>
        <div className="auth-page__left-blob" />
      </div>

      {/* Right panel */}
      <div className="auth-page__right">
        <div className="auth-form-wrap">
          {/* Tab switcher */}
          <div className="auth-tabs">
            <button className={`auth-tab${tab === 'login' ? ' auth-tab--active' : ''}`} onClick={() => setTab('login')}>Login</button>
            <button className={`auth-tab${tab === 'register' ? ' auth-tab--active' : ''}`} onClick={() => setTab('register')}>Register</button>
          </div>

          <h3 className="auth-form__title">
            {tab === 'login' ? 'Welcome back! 👋' : 'Create your account'}
          </h3>
          <p className="auth-form__sub">
            {tab === 'login'
              ? "Don't have an account? "
              : 'Already have an account? '}
            <button className="auth-toggle" onClick={() => setTab(tab === 'login' ? 'register' : 'login')}>
              {tab === 'login' ? 'Register here' : 'Sign in'}
            </button>
          </p>

          <form className="auth-form" onSubmit={e => e.preventDefault()}>
            {tab === 'register' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={update('name')}
                  required
                />
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Email or Mobile</label>
              <input
                className="form-input"
                type="text"
                placeholder="Enter email or mobile"
                value={form.email}
                onChange={update('email')}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="form-input-wrap">
                <input
                  className="form-input"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={update('password')}
                  required
                />
                <button type="button" className="form-eye" onClick={() => setShowPass(v => !v)}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>
            {tab === 'register' && (
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input
                  className="form-input"
                  type="password"
                  placeholder="Confirm your password"
                  value={form.confirm}
                  onChange={update('confirm')}
                  required
                />
              </div>
            )}
            {tab === 'login' && (
              <div className="form-forgot">
                <a href="#">Forgot password?</a>
              </div>
            )}
            <button type="submit" className="btn btn-primary auth-submit">
              {tab === 'login' ? 'Login to Account' : 'Create Account'}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider"><span>or continue with</span></div>

          {/* Social buttons */}
          <div className="auth-socials">
            <button className="auth-social-btn">
              <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.8 33.2 30 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l6-6C34.7 6.4 29.7 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11.1 0 20-8.9 20-20 0-1.4-.1-2.7-.4-4z" /><path fill="#34A853" d="M6.3 14.7l7 5.1C15 16 19.2 13 24 13c3 0 5.7 1.1 7.8 2.9l6-6C34.7 6.4 29.7 4 24 4 16.3 4 9.7 8.4 6.3 14.7z" /><path fill="#FBBC05" d="M24 44c5.8 0 10.9-2 14.7-5.2l-6.8-5.6C29.8 35 27 36 24 36c-6 0-10.8-2.8-11.8-8l-7 5.4C9.5 39.1 16.2 44 24 44z" /><path fill="#EA4335" d="M44.5 20H24v8.5h11.8c-.6 2.8-2.3 5.1-4.6 6.7l6.8 5.6C41.7 37.4 44.5 31 44.5 24c0-1.4-.1-2.7-.4-4z" /></svg>
              Continue with Google
            </button>
            <button className="auth-social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              Continue with Facebook
            </button>
          </div>

          <Link to="/" className="auth-back">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
