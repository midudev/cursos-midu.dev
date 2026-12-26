// 10 · Dos campos, una condición · 4 min
// Ejecuta: node ejercicios/10-refine.ts

import * as z from 'zod'

console.log(z.number().refine(n => n % 2 === 0).safeParse(3).success) // false

// RETO: Valida password y confirm como strings de al menos 8 caracteres. Deben coincidir. Sitúa
// el error de coincidencia en confirm.
// El error por contraseñas diferentes debe apuntar a confirm.

const schema = z.object({
  password: z.string().min(8),
  confirm: z.string().min(8),
})
// Añade una regla para comparar ambas.

const entradas: unknown[] = [
  {
    "password": "zod-rocks",
    "confirm": "zod-rocks"
  },
  {
    "password": "zod-rocks",
    "confirm": "otra-clave"
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
