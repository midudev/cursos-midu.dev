// 5. browser() — SSR con un bloque que solo se completa en el cliente
import { Suspense, use, useState } from 'react'
import { browser } from 'react-dom'
import { PixelArt } from '../../data.jsx'
import { CodeNote, CourseLayout, LocalClock } from '../../components.jsx'

function TimeZone({ defaultValue }) {
  if (defaultValue) return <div className="zone-name">{defaultValue}</div>
  use(browser())
  const timeZone = new Intl.DateTimeFormat().resolvedOptions().timeZone
  return <><div className="zone-name">{timeZone}</div><LocalClock /></>
}

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount((c) => c + 1)}>Probar hidratación · {count} clics</button>
}

export default function App() {
  return (
    <CourseLayout active="05" standalone courseUrl="http://localhost:5173/">
      <h1>browser()</h1>
      <p className="lead">Un HTML, dos entornos.<br />El servidor entrega la estructura. Tu navegador pone la hora.</p>
      <div className="timezone-grid">
        <section className="card timezone-card">
          <h2>Valor conocido · Servidor</h2>
          <PixelArt variant={3} />
          <TimeZone defaultValue="America/New_York" />
          <span className="zone-caption">Incluido en el HTML inicial</span>
        </section>
        <section className="card timezone-card">
          <h2>Tu dispositivo · Cliente</h2>
          <PixelArt variant={3} />
          <Suspense fallback={<p className="zone-name" role="status">Cargando zona horaria…</p>}>
            <TimeZone />
          </Suspense>
          <span className="zone-caption">Se completa al hidratar</span>
        </section>
      </div>
      <div className="row"><Counter /><a className="button-link secondary" href="http://localhost:5173/#05">Volver al curso</a></div>
      <CodeNote>{'if (defaultValue) return …\nuse(browser())'}</CodeNote>
      <p className="hint">Abre «Ver código fuente» y busca el fallback. El retraso de 1.5 segundos antes de hidratar es artificial para que puedas verlo.</p>
    </CourseLayout>
  )
}
