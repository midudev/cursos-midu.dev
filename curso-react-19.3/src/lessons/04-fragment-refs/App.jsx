// 4. Fragment Refs — un ref para un GRUPO de nodos DOM
import { Fragment, useRef, useState } from 'react'
import { Card, items } from '../../data.jsx'
import InView from './InView.jsx'
import { CodeNote, VisibilityDemo } from '../../components.jsx'

export default function App() {
  const [visible, setVisible] = useState(false)
  const [log, setLog] = useState([])
  const listRef = useRef(null)

  const addLog = (msg) => setLog((l) => [msg, ...l].slice(0, 5))

  return (
    <>
      <h1>Fragment Refs</h1>
      <p className="lead">Varios nodos. Una sola referencia.<br />Enfoca, escucha y observa sin añadir un contenedor al DOM.</p>

      <h2>Un grupo, distintas posibilidades</h2>
      <div className="row">
        <button onClick={() => listRef.current.focus()}>Enfocar primera card</button>
        <button onClick={() => listRef.current.focusLast()}>Enfocar última card</button>
        <button
          className="secondary"
          onClick={() => {
            const rects = listRef.current.getClientRects()
            addLog(`getClientRects → ${rects.length} nodos, primero en y=${Math.round(rects[0].y)}`)
          }}
        >
          Medir
        </button>
      </div>

      {/* `Card` es de "otra librería": no expone ref. Aun así podemos escuchar sus clicks. */}
      <div className="fragment-grid">
      <Fragment
        ref={(instance) => {
          listRef.current = instance
          if (!instance) return
          const onClick = (e) => addLog(`click en "${e.currentTarget.querySelector('h3').textContent}"`)
          instance.addEventListener('click', onClick)
          return () => instance.removeEventListener('click', onClick)
        }}
      >
        {items.slice(0, 2).map((item) => (
          <Card key={item.id} item={item} tabIndex={0} />
        ))}
      </Fragment>
      </div>

      <div className="log" role="log" aria-label="Eventos de las tarjetas">
        {log.length ? log.map((l, i) => <div key={i}>{l}</div>) : <span className="log-empty">Haz clic en una tarjeta o mide sus dimensiones.</span>}
      </div>
      <CodeNote>{'<Fragment ref={listRef}> … </Fragment>'}</CodeNote>
      <h2>Lo que entra en pantalla</h2>
      <p className="hint">Desplaza la ventana. El indicador cambia cuando cualquiera de las tarjetas está a la vista.</p>
      <VisibilityDemo visible={visible}>
        <InView onChange={setVisible}>
          <Card item={items[2]} />
          <Card item={items[3]} />
        </InView>
      </VisibilityDemo>
    </>
  )
}
