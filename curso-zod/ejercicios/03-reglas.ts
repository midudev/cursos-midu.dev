// 03 · Del tipo a las reglas · 4 min
// Ejecuta: node ejercicios/03-reglas.ts

import * as z from 'zod'

console.log(z.number().int().positive().safeParse(1.5).success) // false

// RETO: Valida un alias de entre 3 y 16 caracteres, ambos incluidos. No conviertas números a
// texto ni recortes espacios.
// Prueba también strings de 2, 3, 16 y 17 caracteres.

const schema = z.string()
// Añade las dos reglas de longitud.

const entradas: unknown[] = [
  "midudev",
  "ab"
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
