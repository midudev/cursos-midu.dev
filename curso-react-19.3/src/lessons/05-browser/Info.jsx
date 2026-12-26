import { PixelArt } from '../../data.jsx'
import { CodeNote } from '../../components.jsx'

export default function Info() {
  return (
    <>
      <h1>browser()</h1>
      <p className="lead">Hay cosas que solo sabe tu navegador.<br />Deja que el servidor espere y el cliente complete la historia.</p>
      <div className="demo-stage">
        <div className="empty-state">
          <PixelArt variant={3} />
          <h2>Tu zona horaria, desde tu dispositivo.</h2>
          <p>Esta demo compara el HTML del servidor con la página hidratada.</p>
        </div>
      </div>
      <div className="server-link"><span>Arranca el servidor en otra terminal</span><code>pnpm ssr</code></div>
      <div className="row"><a className="button-link" href="http://localhost:5174">Abrir demo SSR ↗</a></div>
      <CodeNote>{'use(browser()) // Continúa el renderizado en el navegador'}</CodeNote>
      <p className="hint">La demo necesita renderizado en servidor. El resto de las clases funciona con <code>pnpm dev</code>.</p>
    </>
  )
}
