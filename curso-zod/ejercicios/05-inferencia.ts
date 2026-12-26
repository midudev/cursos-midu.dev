// 05 · Un esquema, un solo tipo · 3 min
// Ejecuta: node ejercicios/05-inferencia.ts

import * as z from 'zod'

const Name = z.string()
type Name = z.infer<typeof Name>
const name: Name = "Midu"
console.log(Name.parse(name))

// RETO: Modela un curso con title (texto no vacío) y minutes (entero positivo). Define Course
// con z.infer y evita duplicar una interfaz. Comprueba los tipos con pnpm check.
// Después de definir Course, crea una variable de ese tipo.
// Cambia minutes por "60" y ejecuta pnpm check para ver el error.
// Node elimina tipos al ejecutar; pnpm check sí los comprueba.

const schema = z.object({
  title: z.string(),
  minutes: z.number(),
})

// type Course = ...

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
