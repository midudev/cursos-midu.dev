// 7. <Context> directamente en Server Components (React 19.3)
// ⚠️ Código de referencia: necesita un framework con RSC (Next.js, Parcel, @vitejs/plugin-rsc…)
'use client'
import { createContext } from 'react'

export const UserContext = createContext(null)

// ANTES (19.2): necesitabas exportar un wrapper solo para pasar la prop al Context:
//
// export function UserProvider({ currentUser, children }) {
//   return <UserContext value={currentUser}>{children}</UserContext>
// }
