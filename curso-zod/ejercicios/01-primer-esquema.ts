// 01 · Importar y validar por primera vez · 3 min
// Ejecuta: node ejercicios/01-primer-esquema.ts

import * as z from 'zod'

const nombre = z.string()
console.log(nombre.parse('Midu')) // "Midu"
console.log(nombre.safeParse(42).success) // false

// RETO: crea un esquema para números y otro para booleanos.
// Prueba cada uno con un valor correcto y otro incorrecto.
// Antes de ejecutar, predice qué imprimirá cada console.log.
