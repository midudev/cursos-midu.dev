import * as z from 'zod'

const registrados = new Set(['midudev', 'ana'])
async function estaDisponible(nombre: string): Promise<boolean> {
  return !registrados.has(nombre)
}

export const schema = z.string().min(3).refine(estaDisponible, {
  error: 'Este nombre ya está registrado',
})

for (const nombre of ['nuevo', 'midudev', 'ab', 'ana']) {
  const resultado = await schema.safeParseAsync(nombre)
  console.log(nombre, resultado.success ? resultado.data : resultado.error.issues)
}
