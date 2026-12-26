// 11 · Reutiliza el contrato · 4 min
// Ejecuta: node ejercicios/11-composicion.ts

import * as z from 'zod'

const Product = z.object({ id: z.string(), title: z.string() })
console.log(Product.omit({ id: true }).parse({ title: "Teclado" }))

// .partial() hace opcionales los campos; z.strictObject rechaza claves extra.
// RETO: Deriva un PATCH desde User: permite name/email opcionales con sus reglas. Rechaza id,
// role y cualquier clave desconocida. El objeto vacío es válido.
// Prueba {}, { name: "" } y { role: "admin" }.

const User = z.object({
  id: z.uuid(),
  name: z.string().min(1),
  email: z.email(),
  role: z.enum(["user", "admin"]),
})
const Editable = User.pick({ name: true, email: true })
const schema = Editable

const entradas: unknown[] = [
  {
    "name": "Nuevo nombre"
  },
  {
    "role": "admin"
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
