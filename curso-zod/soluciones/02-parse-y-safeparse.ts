import * as z from 'zod'

export const schema = z.number()
try {
  console.log(schema.parse('18'))
} catch (error) {
  if (error instanceof z.ZodError) console.log(error.issues)
}

const entradas: unknown[] = [18, '18', null, 32]
for (const entrada of entradas) {
  const resultado = schema.safeParse(entrada)
  console.log('Entrada:', entrada)
  console.log(resultado.success ? resultado.data : resultado.error.issues)
}
