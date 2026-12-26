import { describe, expect, spyOn, test } from 'bun:test'
import { fileURLToPath } from 'node:url'
import type * as z from 'zod'
import { casos } from './casos.ts'

const root = new URL('../', import.meta.url)
const cwd = fileURLToPath(root)
const files = [...new Bun.Glob('ejercicios/*.ts').scanSync({ cwd })].sort()

test('15 ejercicios en 60 minutos', async () => {
  expect(files).toHaveLength(15)
  const minutes = await Promise.all(files.map(async file => {
    const content = await Bun.file(new URL(file, root)).text()
    const match = content.match(/· (\d+) min/)
    expect(match, file).not.toBeNull()
    return Number(match![1])
  }))
  expect(minutes.reduce((sum, n) => sum + n, 0)).toBe(60)
})

// Usamos el mismo comando que ejecuta el alumno en el curso.
for (const file of files) {
  test.concurrent(file, async () => {
    const proc = Bun.spawn(['node', file], { cwd, stdout: 'pipe', stderr: 'pipe', timeout: 5000 })
    const [code, output, errors] = await Promise.all([
      proc.exited, new Response(proc.stdout).text(), new Response(proc.stderr).text()
    ])
    expect(code, errors).toBe(0)
    expect(output.length).toBeGreaterThan(0)
  }, 6000)
}

const extras = [
  { file: '01-primer-esquema', tests: [
    { name: 'Texto', input: 'Midu', valid: true },
    { name: 'Texto vacío', input: '', valid: true },
    { name: 'Número', input: 42, valid: false },
    { name: 'Null', input: null, valid: false },
  ] },
  { file: '02-parse-y-safeparse', tests: [
    { name: 'Número', input: 18, valid: true },
    { name: 'Texto numérico', input: '18', valid: false },
    { name: 'Null', input: null, valid: false },
  ] },
  { file: '13-validacion-asincrona', tests: [
    { name: 'Disponible', input: 'nuevo', valid: true },
    { name: 'Nombre ocupado', input: 'midudev', valid: false },
    { name: 'Otro nombre ocupado', input: 'ana', valid: false },
    { name: 'Demasiado corto', input: 'ab', valid: false },
    { name: 'Tipo incorrecto', input: 123, valid: false },
  ] },
]

const log = spyOn(console, 'log').mockImplementation(() => {})
try {
  for (const { file, tests } of [...casos, ...extras]) {
    const { schema } = await import(`../soluciones/${file}.ts`) as { schema: z.ZodType }
    describe(file, () => {
      for (const example of tests) {
        test(example.name, async () => {
          const result = await schema.safeParseAsync(example.input)
          expect(result.success).toBe(example.valid)
          if ('output' in example && result.success) expect(result.data).toStrictEqual(example.output)
          if ('path' in example && !result.success) {
            expect(result.error.issues.some(issue => issue.path.join('.') === example.path)).toBe(true)
          }
        })
      }
    })
  }
  const { Numero, Booleano } = await import('../soluciones/01-primer-esquema.ts')
  test('Número válido', () => expect(Numero.safeParse(42).success).toBe(true))
  test('Número como texto', () => expect(Numero.safeParse('42').success).toBe(false))
  test('Booleano válido', () => expect(Booleano.safeParse(true).success).toBe(true))
  test('Booleano como texto', () => expect(Booleano.safeParse('true').success).toBe(false))
} finally {
  log.mockRestore()
}
