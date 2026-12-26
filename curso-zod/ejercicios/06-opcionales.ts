// 06 · No está, es null o tiene valor · 4 min
// Ejecuta: node ejercicios/06-opcionales.ts

import * as z from 'zod'

console.log(z.string().optional().safeParse(undefined).success) // true
console.log(z.string().optional().safeParse(null).success) // false

console.log(z.string().nullable().safeParse(null).success) // true
console.log(z.string().default("dark").parse(undefined)) // "dark"

// RETO: Valida preferencias con nickname opcional (string), avatar obligatorio (string o null) y
// theme light/dark con valor por defecto dark.
// Prueba {}, { avatar: null } y { avatar: null, theme: null }.

const schema = z.object({
  nickname: z.string(),
  avatar: z.string(),
  theme: z.enum(["light", "dark"]),
})

const entradas: unknown[] = [
  {
    "avatar": null
  },
  {
    "nickname": null,
    "avatar": null,
    "theme": "system"
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
