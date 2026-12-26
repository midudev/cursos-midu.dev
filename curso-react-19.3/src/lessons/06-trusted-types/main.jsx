// 6. Trusted Types — React 19.3 ya no convierte a string los valores TrustedHTML
// Página aparte (trusted-types.html) porque necesita la cabecera CSP:
//   Content-Security-Policy: require-trusted-types-for 'script'
import DOMPurify from 'dompurify'
import { StrictMode, useState, Component } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
import { CodeNote, CourseLayout } from '../../components.jsx'

// DOMPurify filtra el marcado. La política entrega el resultado como TrustedHTML.
const policy = window.trustedTypes?.createPolicy('curso-react', {
  createHTML: (input) => DOMPurify.sanitize(input, {
    ALLOWED_TAGS: ['b'],
    ALLOWED_ATTR: [],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    RETURN_TRUSTED_TYPE: false,
  }),
})

const userInput = '<b title="Curso">Hola</b> <i>React</i>'

class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (this.state.error) {
      return <pre className="error-output" role="alert">{'Asignación bloqueada\n'}{this.state.error.message}</pre>
    }
    return this.props.children
  }
}

function App() {
  const [mode, setMode] = useState(() => new URLSearchParams(location.search).get('mode'))

  if (!policy) {
    return <CourseLayout active="06" standalone><h1>Trusted Types</h1><p className="lead">Esta demo necesita un navegador con soporte de Trusted Types.</p></CourseLayout>
  }

  return (
    <CourseLayout active="06" standalone>
      <h1>Trusted Types</h1>
      <p className="lead">El HTML también necesita límites.<br />Una policy crea TrustedHTML. El navegador comprueba lo que recibe.</p>

      <pre>{userInput}</pre>

      <div className="row">
        <button onClick={() => setMode('trusted')}>Insertar con policy</button>
        <button className="secondary" onClick={() => setMode('raw')}>Probar string crudo</button>
      </div>

      <div className="demo-stage">
      {!mode && <div className="empty-state"><span aria-hidden="true">[ &lt;/&gt; ]</span><p>Elige cómo insertar el HTML.</p></div>}
      <ErrorBoundary key={mode}>
        {mode === 'trusted' && (
          // React 19.3 pasa el TrustedHTML tal cual. Antes hacía '' + value → string → el navegador lo rechazaba
          <div className="card trusted-result" dangerouslySetInnerHTML={{ __html: policy.createHTML(userInput) }} />
        )}
        {mode === 'raw' && (
          <div className="card trusted-result" dangerouslySetInnerHTML={{ __html: userInput }} />
        )}
      </ErrorBoundary>
      </div>
      <CodeNote>{'dangerouslySetInnerHTML={{ __html: policy.createHTML(input) }}'}</CodeNote>

      <p className="hint">Con la CSP activa, el string se rechaza y TrustedHTML se acepta. DOMPurify conserva la negrita y el texto, y elimina los atributos y la etiqueta de cursiva.</p>
    </CourseLayout>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
