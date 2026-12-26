// Solución 06-opcionales
import * as z from 'zod'

export const schema = z.object({
  nickname: z.string().optional(),
  avatar: z.string().nullable(),
  theme: z.enum(["light", "dark"]).default("dark"),
})

const entradas: unknown[] = [
  {
    "avatar": null
  },
  {
    "nickname": null,
    "avatar": null,
    "theme": "system"
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
