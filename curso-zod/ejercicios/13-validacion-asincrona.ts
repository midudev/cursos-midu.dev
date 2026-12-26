// 13 · Validación asíncrona · 4 min
// Ejecuta: node ejercicios/13-validacion-asincrona.ts

import * as z from 'zod'

// Simula una consulta a una base de datos, sin red ni credenciales.
const registrados = new Set(['midudev', 'ana'])
async function estaDisponible(nombre: string): Promise<boolean> {
  return !registrados.has(nombre)
}

// RETO: nombre de al menos 3 caracteres y que no esté registrado.
// Añade .refine con estaDisponible y un mensaje de error propio.
// Una regla asíncrona requiere safeParseAsync o parseAsync.
const schema = z.string()

for (const nombre of ['nuevo', 'midudev', 'ab', 'ana']) {
  const resultado = await schema.safeParseAsync(nombre)
  console.log(nombre, resultado.success ? resultado.data : resultado.error.issues)
}
