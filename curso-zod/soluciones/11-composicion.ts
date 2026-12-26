// Solución 11-composicion
import * as z from 'zod'

const User = z.object({
  id: z.uuid(),
  name: z.string().min(1),
  email: z.email(),
  role: z.enum(["user", "admin"]),
})
const Editable = User.pick({ name: true, email: true })
export const schema = z.strictObject(Editable.partial().shape)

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
