// 08 · Cada variante, sus reglas · 5 min
// Ejecuta: node ejercicios/08-uniones.ts

import * as z from 'zod'

console.log(z.enum(["draft", "published"]).safeParse("draft").success) // true

// RETO: Modela un pago: method="card" exige last4 de exactamente 4 dígitos; method="transfer"
// exige reference de al menos 6 caracteres. Rechaza métodos desconocidos.
// Prueba last4: "abcd" y una transferencia sin reference.

const schema = z.discriminatedUnion("method", [
  z.object({ method: z.literal("card"), last4: z.string() }),
  z.object({ method: z.literal("transfer"), reference: z.string() }),
])

const entradas: unknown[] = [
  {
    "method": "card",
    "last4": "4242"
  },
  {
    "method": "card",
    "reference": "ABC123"
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
