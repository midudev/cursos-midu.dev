import { useEffect, useState } from 'react'

const lessonLinks = [
  ['01', 'ViewTransition'],
  ['02', 'addTransitionType'],
  ['03', 'Suspense'],
  ['04', 'Fragment Refs'],
  ['05', 'browser()'],
  ['06', 'Trusted Types'],
  ['07', 'Context + RSC'],
]

export function ReactMark() {
  return (
    <svg viewBox="-12 -11 24 22" fill="none" aria-hidden="true">
      <circle r="1.8" fill="currentColor" />
      {[0, 60, 120].map((angle) => (
        <ellipse key={angle} rx="10" ry="4" stroke="currentColor" strokeWidth="1" transform={`rotate(${angle})`} />
      ))}
    </svg>
  )
}

export function CourseLayout({ active, standalone = false, courseUrl = '/', children }) {
  return (
    <div className="course-layout">
      <aside className="sidebar">
        <a className="brand" href={`${courseUrl}#01`} aria-label="React 19.3, inicio">
          <ReactMark />
          <span>React<span className="brand-version">19.3</span></span>
        </a>
        <p className="sidebar-label">Explora las novedades</p>
        <nav aria-label="Clases">
          {lessonLinks.map(([id, name]) => (
            <a
              key={id}
              href={id === '06' ? `${courseUrl}trusted-types.html` : `${standalone ? courseUrl : ''}#${id}`}
              className={active === id ? 'active' : ''}
              aria-current={active === id ? 'page' : undefined}
            >
              <span className="nav-number">{id}</span>
              <span>{name}</span>
              {active === id && <span className="nav-dot" />}
            </a>
          ))}
        </nav>
        <div className="sidebar-footer">
          <a href="https://react.dev/blog/2026/09/09/react-19-3" target="_blank" rel="noreferrer">Notas de la versión ↗</a>
        </div>
      </aside>
      <div className="workspace">
        <header className="workspace-header">
          <span>Clase {active} <span className="muted">/ 07</span></span>
        </header>
        <main key={active}>{children}</main>
        <footer className="workspace-footer"><span>React 19.3</span></footer>
      </div>
    </div>
  )
}

export function CodeNote({ children }) {
  return <pre className="code-note"><code>{children}</code></pre>
}

// El contenido se muestra al hacer scroll dentro de esta ventana de demostración.
export function VisibilityDemo({ children, visible }) {
  return (
    <section className="visibility-demo">
      <div className="stage-toolbar"><span>IntersectionObserver</span><span className={visible ? 'status active-status' : 'status'}>{visible ? 'Visible' : 'Fuera de vista'}</span></div>
      <div className="observation-window">
        <div className="scroll-prompt">Haz scroll para descubrir las tarjetas <span>↓</span></div>
        {children}
        <div className="scroll-end">Fin de la observación</div>
      </div>
    </section>
  )
}

export function LocalClock() {
  const [time, setTime] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return <span className="clock-time">{time.toLocaleTimeString('es-ES')}</span>
}
