import * as z from 'zod'
const Course = z.object({ title: z.string().min(1), minutes: z.number().int().positive() })
type Course = z.infer<typeof Course>
const course: Course = { title: 'Zod', minutes: 60 }
// @ts-expect-error minutes debe ser un número
const invalidCourse: Course = { title: 'Zod', minutes: '60' }
const Price = z.string().trim().min(1).transform(Number).pipe(z.number().nonnegative())
type Input = z.input<typeof Price>
type Output = z.output<typeof Price>
const input: Input = '42'
const output: Output = 42
// @ts-expect-error la entrada es texto
const invalidInput: Input = 42
// @ts-expect-error la salida es un número
const invalidOutput: Output = '42'
void [course, invalidCourse, input, output, invalidInput, invalidOutput]
