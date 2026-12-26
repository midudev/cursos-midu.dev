// 02 · parse frente a safeParse · 4 min
// Ejecuta: node ejercicios/02-parse-y-safeparse.ts

import * as z from 'zod'

const Edad = z.number()
try {
  console.log(Edad.parse('18'))
} catch (error) {
  if (error instanceof z.ZodError) console.log(error.issues)
}

// RETO: comprueba estas entradas con Edad.safeParse, sin try/catch.
// Si success es true, imprime data. Si es false, imprime error.issues.
// "18" debe fallar: validar no significa convertir.
const entradas: unknown[] = [18, '18', null, 32]
for (const entrada of entradas) {
  // TODO: valida e imprime el resultado.
  console.log('Entrada:', entrada)
}
