// 12 · Errores que ayudan a corregir · 4 min
// Ejecuta: node ejercicios/12-errores.ts

import * as z from 'zod'

const example = z.email({ error: "Introduce un email válido" }).safeParse("hola")
if (!example.success) console.log(example.error.issues)

// RETO: Crea un contacto con email válido y message de al menos 10 caracteres. Añade mensajes de
// error propios en las reglas. Prueba datos incorrectos y observa las rutas.
// Si falla, muestra z.flattenError(resultado.error).fieldErrors.
// Extra: usa z.treeifyError con un objeto anidado.

const schema = z.object({
  email: z.string(),
  message: z.string(),
})

const entradas: unknown[] = [
  {
    "email": "hola@midu.dev",
    "message": "Quiero aprender Zod"
  },
  {
    "email": "hola",
    "message": "Ayuda"
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
