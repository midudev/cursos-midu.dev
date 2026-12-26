// Solución 14-checkout
import * as z from 'zod'

const Item = z.object({
  sku: z.string().min(1),
  quantity: z.number().int().min(1).max(10),
})

export const schema = z.strictObject({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  items: z.array(Item).min(1),
  delivery: z.enum(["standard", "express"]).default("standard"),
  acceptTerms: z.literal(true),
})

type Checkout = z.infer<typeof schema>

const entradas: unknown[] = [
  {
    "email": " HOLA@MIDU.DEV ",
    "items": [
      {
        "sku": "ZOD-01",
        "quantity": 2
      }
    ],
    "acceptTerms": true
  },
  {
    "email": "sin-email",
    "items": [
      {
        "sku": "",
        "quantity": 0
      }
    ],
    "delivery": "instant",
    "acceptTerms": false
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
