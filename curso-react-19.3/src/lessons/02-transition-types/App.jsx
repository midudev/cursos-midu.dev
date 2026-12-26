// 2. addTransitionType — misma actualización, distinta dirección
import { ViewTransition, addTransitionType, useState, startTransition } from 'react'
import { Card, items } from '../../data.jsx'
import { CodeNote } from '../../components.jsx'
import './animations.css'

export default function App() {
  const [selected, setSelected] = useState(0)
  const item = items[selected]

  const previous = () => {
    startTransition(() => {
      addTransitionType('previous')
      setSelected((c) => (c > 0 ? c - 1 : items.length - 1))
    })
  }
  const next = () => {
    startTransition(() => {
      addTransitionType('next')
      setSelected((c) => (c + 1 < items.length ? c + 1 : 0))
    })
  }

  return (
    <>
      <h1>addTransitionType</h1>
      <p className="lead">El movimiento también tiene dirección.<br />La misma actualización, una animación distinta según adónde vas.</p>
      <div className="demo-stage carousel-stage">
        <span className="stage-caption">Explora las novedades</span>
        <ViewTransition
          key={item.id}
          enter={{ next: 'from-right', previous: 'from-left' }}
          exit={{ next: 'to-left', previous: 'to-right' }}
        >
          <Card item={item} />
        </ViewTransition>
        <span className="stage-corner">0{selected + 1} / 0{items.length}</span>
      </div>
      <div className="row carousel-controls">
        <div className="row"><button className="secondary" onClick={previous}>← Anterior</button><button onClick={next}>Siguiente →</button></div>
        <div className="pagination" aria-label={`Tarjeta ${selected + 1} de ${items.length}`}>
          {items.map((entry, index) => <span key={entry.id} className={index === selected ? 'selected' : ''} />)}
        </div>
      </div>
      <CodeNote>{"addTransitionType('next')  // La causa define la animación"}</CodeNote>
      <p className="hint">La tarjeta anterior sale, la nueva entra. <code>key</code> distingue cada elemento y <code>enter</code> / <code>exit</code> eligen su dirección.</p>
    </>
  )
}
