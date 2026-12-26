// Solución 05-inferencia
import * as z from 'zod'

export const schema = z.object({
  title: z.string().min(1),
  minutes: z.number().int().positive(),
})

type Course = z.infer<typeof schema>

const course: Course = { title: "Zod", minutes: 60 }
console.log(course)

const entradas: unknown[] = [
  {
    "title": "Zod de una vez",
    "minutes": 60
  },
  {
    "title": "",
    "minutes": -1
  }
]

for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log("Entrada:", entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
