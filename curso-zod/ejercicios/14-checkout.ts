// 14 · El reto final: un checkout · 5 min
// Ejecuta: node ejercicios/14-checkout.ts

import * as z from 'zod'

// Valida en la frontera. Usa los datos de salida, no el objeto original.

// RETO: Pedido estricto: email recortado, en minúsculas y válido; items con al menos un { sku:
// string no vacío, quantity: entero de 1 a 10 }; delivery standard/express con default standard;
// acceptTerms debe ser true. Rechaza claves extra en la raíz.
// Prueba términos falsos, carrito vacío y una clave extra.
// Termina derivando type Checkout = z.infer<typeof schema>.

const schema = z.strictObject({
  email: z.string(),
  items: z.array(z.object({
    sku: z.string(),
    quantity: z.number(),
  })),
  delivery: z.string(),
  acceptTerms: z.boolean(),
})

// Deriva el tipo Checkout desde el esquema.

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
