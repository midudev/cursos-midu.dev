export default function Info() {
  return (
    <>
      <h1>Context + RSC</h1>
      <p className="lead">El mismo contexto. Un intermediario menos.<br />Pasa datos al árbol cliente desde un Server Component.</p>
      <span className="reference-tag">Ejemplo de referencia · Requiere un entorno RSC</span>
      <figure className="reference-code"><figcaption>01 · user-context.js</figcaption><pre><code>{`'use client'
import { createContext } from 'react'

export const UserContext = createContext(null)`}</code></pre></figure>
      <figure className="reference-code"><figcaption>02 · layout.js</figcaption><pre><code>{`import { UserContext } from './user-context'
import { getCurrentUser } from './db'

export async function Layout({ children }) {
  const currentUser = await getCurrentUser()

  return (
    <UserContext value={currentUser}>
      {children}
    </UserContext>
  )
}`}</code></pre></figure>
      <p className="hint">El servidor importa el Context del módulo cliente y lo renderiza directamente. Puedes eliminar un Provider que solo reenviaba el valor. Esta SPA no configura RSC ni una base de datos.</p>
    </>
  )
}
