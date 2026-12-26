// Solución 09-transformaciones
import * as z from 'zod'

export const schema = z.string().trim().min(1)
  .transform(Number)
  .pipe(z.number().int().min(1).max(100))

const entradas: unknown[] = [
  " 42 ",
  "muchos"
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
