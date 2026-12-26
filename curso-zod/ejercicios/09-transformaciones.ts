// 09 · Entra texto, sale un número · 5 min
// Ejecuta: node ejercicios/09-transformaciones.ts

import * as z from 'zod'

console.log(z.coerce.number().parse("")) // 0: cuidado con la coerción

// .pipe(otroEsquema) valida la salida de una transformación.
// RETO: Recibe un string, recorta espacios y conviértelo a un entero entre 1 y 100. Rechaza
// texto vacío, no numérico, null y números que ya vengan como number.
// Prueba "", "   ", "1.5", "101", 42 y null.
// Extra: deriva z.input<typeof schema> y z.output<typeof schema>.

const schema = z.string()
  .transform(Number)
// Valida antes y después de la transformación.

const entradas: unknown[] = [
  " 42 ",
  "muchos"
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
