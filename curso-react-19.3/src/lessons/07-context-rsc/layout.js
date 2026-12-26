// Server Component. Los Server Components NO pueden CREAR Context…
// …pero en 19.3 sí pueden RENDERIZAR uno importado de un módulo 'use client'.
import { UserContext } from './user-context'
import { getCurrentUser } from './db'

export async function Layout({ children }) {
  const currentUser = await getCurrentUser()

  // ANTES: <UserProvider currentUser={currentUser}>{children}</UserProvider>
  // AHORA: el Context directamente. Un componente menos.
  return <UserContext value={currentUser}>{children}</UserContext>
}
