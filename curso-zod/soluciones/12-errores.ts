// Solución 12-errores
import * as z from 'zod'

export const schema = z.object({
  email: z.email({ error: "Introduce un email válido" }),
  message: z.string().min(10, {
    error: "Escribe al menos 10 caracteres",
  }),
})

const entradas: unknown[] = [
  {
    "email": "hola@midu.dev",
    "message": "Quiero aprender Zod"
  },
  {
    "email": "hola",
    "message": "Ayuda"
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}

const resultado = schema.safeParse(entradas[1])
if (!resultado.success) console.log(z.flattenError(resultado.error).fieldErrors)
