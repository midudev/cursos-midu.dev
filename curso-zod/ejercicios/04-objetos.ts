// 04 · Un contrato para tu API · 5 min
// Ejecuta: node ejercicios/04-objetos.ts

import * as z from 'zod'

console.log(z.object({ name: z.string() }).parse({ name: "Midu", admin: true })) // { name: "Midu" }

// RETO: Crea un usuario con name (texto no vacío), email válido y age (entero de 18 o más).
// Elimina las claves adicionales de la salida.
// Prueba age: 18.5, un email ausente y una propiedad extra.

const schema = z.object({
  name: z.string(),
  // Completa email y age.
})

const entradas: unknown[] = [
  {
    "name": "Midu",
    "email": "hola@midu.dev",
    "age": 32,
    "admin": true
  },
  {
    "name": "",
    "email": "hola",
    "age": 17
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
