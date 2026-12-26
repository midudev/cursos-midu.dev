// 1. <ViewTransition> — animar enter / exit
import { ViewTransition, useState, startTransition } from 'react'
import { Card, items } from '../../data.jsx'
import { CodeNote } from '../../components.jsx'

export default function App() {
  const [show, setShow] = useState(false)

  return (
    <>
      <h1>ViewTransition</h1>
      <p className="lead">Un pequeño cambio. Una transición que lo conecta todo.<br />Anima la entrada y la salida de una tarjeta con React.</p>

      <div className="demo-stage">
        <span className="stage-caption">Entrada / salida</span>
        {!show && <div className="empty-state"><span aria-hidden="true">[ + ]</span><p>Tu próxima transición empieza aquí.</p></div>}
        {show && (
          <ViewTransition>
            <Card item={items[0]} />
          </ViewTransition>
        )}
        <span className="stage-corner">{show ? '01 elemento' : '00 elementos'}</span>
      </div>

      <div className="row">
        <button onClick={() => startTransition(() => setShow((prev) => !prev))}>
          {show ? '− Ocultar' : '+ Mostrar'} con transición
        </button>
        <button className="secondary" onClick={() => setShow((prev) => !prev)}>
          {show ? 'Ocultar' : 'Mostrar'} sin transición
        </button>
      </div>
      <CodeNote>{'startTransition(() => setShow((prev) => !prev))'}</CodeNote>
      <p className="hint">Mismo estado, dos resultados. <code>startTransition</code> permite que React anime el cambio; la actualización directa es inmediata.</p>
    </>
  )
}
