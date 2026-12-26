// 07 · Listas con estructura · 4 min
// Ejecuta: node ejercicios/07-arrays.ts

import * as z from 'zod'

console.log(z.array(z.number()).safeParse([1, "2"]).success) // false

// RETO: Valida un carrito de 1 a 5 líneas. Cada línea necesita sku (string no vacío) y quantity
// (entero entre 1 y 10).
// Prueba el array vacío, seis líneas y una cantidad decimal.

const Item = z.object({
  sku: z.string(),
  quantity: z.number(),
})
const schema = z.array(Item)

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
