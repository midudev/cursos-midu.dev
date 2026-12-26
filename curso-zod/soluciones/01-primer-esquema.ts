import * as z from 'zod'

export const schema = z.string()
console.log(schema.parse('Midu'))
console.log(schema.safeParse(42).success)

export const Numero = z.number()
export const Booleano = z.boolean()
console.log(Numero.safeParse(42).success) // true
console.log(Numero.safeParse('42').success) // false
console.log(Booleano.safeParse(true).success) // true
console.log(Booleano.safeParse('true').success) // false
