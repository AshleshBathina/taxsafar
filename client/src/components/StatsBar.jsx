import { useEffect, useRef, useState } from 'react'
import './StatsBar.css'

const stats = [
  { value: 50, suffix: '+', label: 'Happy Clients', icon: '😊' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate', icon: '⭐' },
  { value: 5, suffix: '+', label: 'Years Experience', icon: '📅' },
  { value: 10, suffix: '+', label: 'Expert CAs', icon: '👔' },
]

function CountUp({ target, suffix, active }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const duration = 1600
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [active, target])
  return <>{active ? count : 0}{suffix}</>
}

export default function StatsBar() {
  const ref = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect() } },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats-bar section-pad-sm" ref={ref}>
      <div className="container">
        <div className="stats-bar__inner">
          {stats.map((s, i) => (
            <div className="stats-bar__item" key={s.label} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="stats-bar__icon">{s.icon}</div>
              <div className="stats-bar__value">
                <CountUp target={s.value} suffix={s.suffix} active={active} />
              </div>
              <div className="stats-bar__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
