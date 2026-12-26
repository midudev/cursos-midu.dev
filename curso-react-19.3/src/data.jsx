export const items = [
  { id: 1, title: 'View Transitions', text: 'Una interfaz que se mueve contigo.', label: 'Movimiento', code: '<ViewTransition>' },
  { id: 2, title: 'Fragment Refs', text: 'Varios elementos. Una sola referencia.', label: 'Conexión', code: '<Fragment ref={ref}>' },
  { id: 3, title: 'browser()', text: 'Del servidor a tu navegador.', label: 'Navegador', code: 'use(browser())' },
  { id: 4, title: 'Trusted Types', text: 'Confianza hasta el último nodo.', label: 'Seguridad', code: 'policy.createHTML()' },
]

// Ilustraciones sobre una cuadrícula: SVG local, sin imágenes ni peticiones externas.
export function PixelArt({ variant = 1 }) {
  const pixels = []
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const dx = x - 15.5
      const dy = y - 15.5
      const ring = (a, b) => Math.abs((a / 13) ** 2 + (b / 5) ** 2 - 1) < 0.19
      let filled = false
      if (variant === 1) {
        filled = ring(dx, dy) || ring(dx * 0.5 + dy * 0.866, -dx * 0.866 + dy * 0.5) || ring(dx * 0.5 - dy * 0.866, dx * 0.866 + dy * 0.5) || dx * dx + dy * dy < 5
      } else if (variant === 2) {
        filled = ((x >= 5 && x <= 8) || (x >= 23 && x <= 26)) && y >= 7 && y <= 24 || ((y >= 5 && y <= 8) || (y >= 23 && y <= 26)) && ((x >= 5 && x <= 12) || (x >= 19 && x <= 26)) || Math.abs(dx) < 2 && Math.abs(dy) < 2
      } else if (variant === 3) {
        const radius = Math.sqrt(dx * dx + dy * dy)
        filled = radius > 12 && radius < 14 || radius < 13 && (Math.abs(dy) < 1 || Math.abs(dy - 7) < 1 || Math.abs(dy + 7) < 1 || Math.abs(dx * dx / 36 + dy * dy / 169 - 1) < 0.2)
      } else {
        filled = y >= 4 && y <= 25 && Math.abs(dx) <= (y < 19 ? 11 : 30 - y) && (y < 6 || Math.abs(dx) >= (y < 19 ? 9 : 28 - y)) || (x >= 11 && x <= 14 && y >= 15 && y <= 17) || (x >= 14 && x <= 17 && y >= 17 && y <= 19) || (x >= 17 && x <= 20 && y >= 12 && y <= 17)
      }
      if (filled) pixels.push(<rect key={`${x}-${y}`} x={x} y={y} width="0.85" height="0.85" />)
    }
  }
  return <svg className="pixel-art" viewBox="0 0 32 32" aria-hidden="true">{pixels}</svg>
}

export function Card({ item, tabIndex }) {
  return (
    <div className="card feature-card" tabIndex={tabIndex}>
      <div className="card-meta"><span>{item.label}</span><span>0{item.id}</span></div>
      <div className="card-art"><PixelArt variant={item.id} /></div>
      <div className="card-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
      <div className="card-code">{item.code}<span aria-hidden="true">↗</span></div>
    </div>
  )
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
