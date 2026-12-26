// Solución 08-uniones
import * as z from 'zod'

export const schema = z.discriminatedUnion("method", [
  z.object({
    method: z.literal("card"),
    last4: z.string().regex(/^\d{4}$/),
  }),
  z.object({
    method: z.literal("transfer"),
    reference: z.string().min(6),
  }),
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
