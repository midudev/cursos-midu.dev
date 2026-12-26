# Curso de Zod

**15 ejercicios · 60 minutos · TypeScript 7**

Para ejecutar las pruebas y comprobar tipos hace falta Bun 1.5 o superior.

Requiere Node.js **24+** y pnpm. Conocer JavaScript y tipos básicos de TypeScript.

## Empieza aquí

```sh
cd curso-zod
node ejercicios/00-instalar.ts
```

El primer archivo indica cómo instalar Zod. Después:

```sh
pnpm install
node ejercicios/01-primer-esquema.ts
```

Abre cada archivo, ejecuta el ejemplo y completa el `RETO`. Cambia las entradas y observa los `console.log`. Los archivos iniciales funcionan, pero todavía no cumplen todas las reglas del reto.

## Orden

| Archivo en `ejercicios/` | Min |
| --- | ---: |
| `00-instalar.ts` | 2 |
| `01-primer-esquema.ts` | 3 |
| `02-parse-y-safeparse.ts` | 4 |
| `03-reglas.ts` | 4 |
| `04-objetos.ts` | 5 |
| `05-inferencia.ts` | 3 |
| `06-opcionales.ts` | 4 |
| `07-arrays.ts` | 4 |
| `08-uniones.ts` | 5 |
| `09-transformaciones.ts` | 5 |
| `10-refine.ts` | 4 |
| `11-composicion.ts` | 4 |
| `12-errores.ts` | 4 |
| `13-validacion-asincrona.ts` | 4 |
| `14-checkout.ts` | 5 |

Los tiempos incluyen explicación y práctica.

## Tipos y soluciones

```sh
pnpm check                              # Comprobar tipos con TypeScript 7
node soluciones/03-reglas.ts             # Consultar y ejecutar una solución
node --watch ejercicios/03-reglas.ts     # Reejecutar al guardar
pnpm test                               # Verificar los ejercicios y las soluciones de referencia
```

Node ejecuta TypeScript eliminando sus tipos; **no detecta errores de tipos**. Usa `pnpm check` para eso. `pnpm test` comprueba que los ejercicios arrancan y valida las soluciones de referencia; no corrige tus respuestas.

Todo se ejecuta localmente. La validación asíncrona usa datos simulados, sin red ni credenciales.
