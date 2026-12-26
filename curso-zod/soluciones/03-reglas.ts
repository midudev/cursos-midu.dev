// Solución 03-reglas
import * as z from 'zod'

export const schema = z.string().min(3).max(16)

const entradas: unknown[] = [
  "midudev",
  "ab"
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
