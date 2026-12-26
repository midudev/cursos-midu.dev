// Solución 04-objetos
import * as z from 'zod'

export const schema = z.object({
  name: z.string().min(1),
  email: z.email(),
  age: z.number().int().min(18),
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
