// 00 · Instalar Zod · 2 min
// Funciona antes de instalar dependencias.
// Ejecuta: node ejercicios/00-instalar.ts

console.log(`
Desde curso-zod:
  pnpm add zod
  pnpm add -D typescript@7 @types/node

Si acabas de clonar el repositorio, basta con:
  pnpm install

Primer ejercicio:
  node ejercicios/01-primer-esquema.ts

Comprobar los tipos:
  pnpm check
`)

// Node >=24 ejecuta .ts sin compilar, pero no comprueba sus tipos.
// RETO: instala la biblioteca y ejecuta el siguiente archivo.
