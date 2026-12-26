// Solución 07-arrays
import * as z from 'zod'

const Item = z.object({
  sku: z.string().min(1),
  quantity: z.number().int().min(1).max(10),
})
export const schema = z.array(Item).min(1).max(5)

const entradas: unknown[] = [
  [
    {
      "sku": "KEY-01",
      "quantity": 2
    }
  ],
  [
    {
      "sku": "KEY-01",
      "quantity": 2
    },
    {
      "sku": "",
      "quantity": 0
    }
  ]
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
