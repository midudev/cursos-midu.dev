// Solución 10-refine
import * as z from 'zod'

export const schema = z.object({
  password: z.string().min(8),
  confirm: z.string().min(8),
}).refine(data => data.password === data.confirm, {
  error: "Las contraseñas no coinciden",
  path: ["confirm"],
})

const entradas: unknown[] = [
  {
    "password": "zod-rocks",
    "confirm": "zod-rocks"
  },
  {
    "password": "zod-rocks",
    "confirm": "otra-clave"
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
