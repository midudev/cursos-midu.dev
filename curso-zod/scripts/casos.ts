// Casos de contrato independientes de las soluciones.
export const casos = [
  {
    "file": "03-reglas",
    "tests": [
      {
        "name": "3 caracteres",
        "input": "abc",
        "valid": true
      },
      {
        "name": "16 caracteres",
        "input": "abcdefghijklmnop",
        "valid": true
      },
      {
        "name": "Solo 2 caracteres",
        "input": "ab",
        "valid": false
      },
      {
        "name": "17 caracteres",
        "input": "abcdefghijklmnopq",
        "valid": false
      },
      {
        "name": "No es texto",
        "input": 123,
        "valid": false
      },
      {
        "name": "Vacío",
        "input": "",
        "valid": false
      }
    ]
  },
  {
    "file": "04-objetos",
    "tests": [
      {
        "name": "Usuario válido; elimina admin",
        "input": {
          "name": "Midu",
          "email": "hola@midu.dev",
          "age": 32,
          "admin": true
        },
        "valid": true,
        "output": {
          "name": "Midu",
          "email": "hola@midu.dev",
          "age": 32
        }
      },
      {
        "name": "Acepta 18 años",
        "input": {
          "name": "Ana",
          "email": "ana@example.com",
          "age": 18
        },
        "valid": true
      },
      {
        "name": "Nombre vacío",
        "input": {
          "name": "",
          "email": "a@b.dev",
          "age": 20
        },
        "valid": false
      },
      {
        "name": "Correo incorrecto",
        "input": {
          "name": "Ana",
          "email": "ana",
          "age": 20
        },
        "valid": false
      },
      {
        "name": "Menor de edad",
        "input": {
          "name": "Ana",
          "email": "a@b.dev",
          "age": 17
        },
        "valid": false
      },
      {
        "name": "Edad decimal",
        "input": {
          "name": "Ana",
          "email": "a@b.dev",
          "age": 18.5
        },
        "valid": false
      },
      {
        "name": "Falta email",
        "input": {
          "name": "Ana",
          "age": 20
        },
        "valid": false
      }
    ]
  },
  {
    "file": "05-inferencia",
    "tests": [
      {
        "name": "Curso de una hora",
        "input": {
          "title": "Zod",
          "minutes": 60
        },
        "valid": true
      },
      {
        "name": "Un minuto es válido",
        "input": {
          "title": "Intro",
          "minutes": 1
        },
        "valid": true
      },
      {
        "name": "Sin título",
        "input": {
          "title": "",
          "minutes": 60
        },
        "valid": false
      },
      {
        "name": "Cero minutos",
        "input": {
          "title": "Zod",
          "minutes": 0
        },
        "valid": false
      },
      {
        "name": "Minutos decimales",
        "input": {
          "title": "Zod",
          "minutes": 1.5
        },
        "valid": false
      },
      {
        "name": "Minutos como string",
        "input": {
          "title": "Zod",
          "minutes": "60"
        },
        "valid": false
      }
    ]
  },
  {
    "file": "06-opcionales",
    "tests": [
      {
        "name": "Aplica el tema por defecto",
        "input": {
          "avatar": null
        },
        "valid": true,
        "output": {
          "avatar": null,
          "theme": "dark"
        }
      },
      {
        "name": "Conserva light",
        "input": {
          "nickname": "Midu",
          "avatar": "avatar.png",
          "theme": "light"
        },
        "valid": true
      },
      {
        "name": "Nickname no acepta null",
        "input": {
          "nickname": null,
          "avatar": null
        },
        "valid": false
      },
      {
        "name": "Avatar no puede faltar",
        "input": {},
        "valid": false
      },
      {
        "name": "Tema desconocido",
        "input": {
          "avatar": null,
          "theme": "system"
        },
        "valid": false
      },
      {
        "name": "Default no reemplaza null",
        "input": {
          "avatar": null,
          "theme": null
        },
        "valid": false
      }
    ]
  },
  {
    "file": "07-arrays",
    "tests": [
      {
        "name": "Un artículo",
        "input": [
          {
            "sku": "A",
            "quantity": 1
          }
        ],
        "valid": true
      },
      {
        "name": "Cinco líneas y cantidad máxima",
        "input": [
          {
            "sku": "A",
            "quantity": 10
          },
          {
            "sku": "A",
            "quantity": 10
          },
          {
            "sku": "A",
            "quantity": 10
          },
          {
            "sku": "A",
            "quantity": 10
          },
          {
            "sku": "A",
            "quantity": 10
          }
        ],
        "valid": true
      },
      {
        "name": "Carrito vacío",
        "input": [],
        "valid": false
      },
      {
        "name": "Seis líneas",
        "input": [
          {
            "sku": "A",
            "quantity": 1
          },
          {
            "sku": "A",
            "quantity": 1
          },
          {
            "sku": "A",
            "quantity": 1
          },
          {
            "sku": "A",
            "quantity": 1
          },
          {
            "sku": "A",
            "quantity": 1
          },
          {
            "sku": "A",
            "quantity": 1
          }
        ],
        "valid": false
      },
      {
        "name": "SKU vacío",
        "input": [
          {
            "sku": "",
            "quantity": 2
          }
        ],
        "valid": false
      },
      {
        "name": "Cantidad cero",
        "input": [
          {
            "sku": "A",
            "quantity": 0
          }
        ],
        "valid": false
      },
      {
        "name": "Cantidad decimal",
        "input": [
          {
            "sku": "A",
            "quantity": 1.5
          }
        ],
        "valid": false
      },
      {
        "name": "Más de diez unidades",
        "input": [
          {
            "sku": "A",
            "quantity": 11
          }
        ],
        "valid": false
      }
    ]
  },
  {
    "file": "08-uniones",
    "tests": [
      {
        "name": "Tarjeta",
        "input": {
          "method": "card",
          "last4": "4242"
        },
        "valid": true
      },
      {
        "name": "Transferencia",
        "input": {
          "method": "transfer",
          "reference": "ABC123"
        },
        "valid": true
      },
      {
        "name": "Faltan datos de tarjeta",
        "input": {
          "method": "card"
        },
        "valid": false
      },
      {
        "name": "Cuatro letras no son dígitos",
        "input": {
          "method": "card",
          "last4": "abcd"
        },
        "valid": false
      },
      {
        "name": "Cinco dígitos",
        "input": {
          "method": "card",
          "last4": "12345"
        },
        "valid": false
      },
      {
        "name": "Referencia corta",
        "input": {
          "method": "transfer",
          "reference": "ABC12"
        },
        "valid": false
      },
      {
        "name": "Método desconocido",
        "input": {
          "method": "cash"
        },
        "valid": false
      }
    ]
  },
  {
    "file": "09-transformaciones",
    "tests": [
      {
        "name": "Convierte y recorta",
        "input": " 42 ",
        "valid": true,
        "output": 42
      },
      {
        "name": "Límite inferior",
        "input": "1",
        "valid": true,
        "output": 1
      },
      {
        "name": "Límite superior",
        "input": "100",
        "valid": true,
        "output": 100
      },
      {
        "name": "Vacío",
        "input": "",
        "valid": false
      },
      {
        "name": "Solo espacios",
        "input": "   ",
        "valid": false
      },
      {
        "name": "Texto no numérico",
        "input": "muchos",
        "valid": false
      },
      {
        "name": "Decimal",
        "input": "1.5",
        "valid": false
      },
      {
        "name": "Fuera de rango",
        "input": "101",
        "valid": false
      },
      {
        "name": "Rechaza number como entrada",
        "input": 42,
        "valid": false
      },
      {
        "name": "Rechaza null",
        "input": null,
        "valid": false
      }
    ]
  },
  {
    "file": "10-refine",
    "tests": [
      {
        "name": "Coinciden",
        "input": {
          "password": "12345678",
          "confirm": "12345678"
        },
        "valid": true
      },
      {
        "name": "No coinciden; error en confirm",
        "input": {
          "password": "12345678",
          "confirm": "87654321"
        },
        "valid": false,
        "path": "confirm"
      },
      {
        "name": "Ambas demasiado cortas",
        "input": {
          "password": "abc",
          "confirm": "abc"
        },
        "valid": false
      },
      {
        "name": "Confirmación corta",
        "input": {
          "password": "12345678",
          "confirm": "abc"
        },
        "valid": false
      },
      {
        "name": "Falta confirmación",
        "input": {
          "password": "12345678"
        },
        "valid": false
      }
    ]
  },
  {
    "file": "11-composicion",
    "tests": [
      {
        "name": "PATCH vacío",
        "input": {},
        "valid": true
      },
      {
        "name": "Solo nombre",
        "input": {
          "name": "Ana"
        },
        "valid": true
      },
      {
        "name": "Solo email",
        "input": {
          "email": "ana@example.com"
        },
        "valid": true
      },
      {
        "name": "No permite escalar privilegios",
        "input": {
          "role": "admin"
        },
        "valid": false
      },
      {
        "name": "No permite cambiar id",
        "input": {
          "id": "550e8400-e29b-41d4-a716-446655440000"
        },
        "valid": false
      },
      {
        "name": "Conserva regla de nombre",
        "input": {
          "name": ""
        },
        "valid": false
      },
      {
        "name": "Conserva regla de email",
        "input": {
          "email": "incorrecto"
        },
        "valid": false
      },
      {
        "name": "Rechaza cualquier clave extra",
        "input": {
          "name": "Ana",
          "surprise": true
        },
        "valid": false
      }
    ]
  },
  {
    "file": "12-errores",
    "tests": [
      {
        "name": "Contacto válido",
        "input": {
          "email": "a@b.dev",
          "message": "1234567890"
        },
        "valid": true
      },
      {
        "name": "Correo incorrecto; ruta email",
        "input": {
          "email": "hola",
          "message": "1234567890"
        },
        "valid": false,
        "path": "email"
      },
      {
        "name": "Mensaje corto; ruta message",
        "input": {
          "email": "a@b.dev",
          "message": "123456789"
        },
        "valid": false,
        "path": "message"
      },
      {
        "name": "Falta mensaje",
        "input": {
          "email": "a@b.dev"
        },
        "valid": false,
        "path": "message"
      },
      {
        "name": "Mensaje numérico",
        "input": {
          "email": "a@b.dev",
          "message": 1234567890
        },
        "valid": false,
        "path": "message"
      }
    ]
  },
  {
    "file": "14-checkout",
    "tests": [
      {
        "name": "Normaliza email y aplica default",
        "input": {
          "email": " HOLA@MIDU.DEV ",
          "items": [
            {
              "sku": "A",
              "quantity": 2
            }
          ],
          "acceptTerms": true
        },
        "valid": true,
        "output": {
          "email": "hola@midu.dev",
          "items": [
            {
              "sku": "A",
              "quantity": 2
            }
          ],
          "delivery": "standard",
          "acceptTerms": true
        }
      },
      {
        "name": "Envío express y 10 unidades",
        "input": {
          "email": "a@b.dev",
          "items": [
            {
              "sku": "A",
              "quantity": 10
            }
          ],
          "delivery": "express",
          "acceptTerms": true
        },
        "valid": true
      },
      {
        "name": "Email incorrecto",
        "input": {
          "email": "hola",
          "items": [
            {
              "sku": "A",
              "quantity": 1
            }
          ],
          "acceptTerms": true
        },
        "valid": false
      },
      {
        "name": "Carrito vacío",
        "input": {
          "email": "a@b.dev",
          "items": [],
          "acceptTerms": true
        },
        "valid": false
      },
      {
        "name": "SKU vacío",
        "input": {
          "email": "a@b.dev",
          "items": [
            {
              "sku": "",
              "quantity": 1
            }
          ],
          "acceptTerms": true
        },
        "valid": false
      },
      {
        "name": "Cantidad cero",
        "input": {
          "email": "a@b.dev",
          "items": [
            {
              "sku": "A",
              "quantity": 0
            }
          ],
          "acceptTerms": true
        },
        "valid": false
      },
      {
        "name": "Cantidad decimal",
        "input": {
          "email": "a@b.dev",
          "items": [
            {
              "sku": "A",
              "quantity": 1.5
            }
          ],
          "acceptTerms": true
        },
        "valid": false
      },
      {
        "name": "Cantidad mayor que diez",
        "input": {
          "email": "a@b.dev",
          "items": [
            {
              "sku": "A",
              "quantity": 11
            }
          ],
          "acceptTerms": true
        },
        "valid": false
      },
      {
        "name": "Términos sin aceptar",
        "input": {
          "email": "a@b.dev",
          "items": [
            {
              "sku": "A",
              "quantity": 1
            }
          ],
          "acceptTerms": false
        },
        "valid": false
      },
      {
        "name": "Envío desconocido",
        "input": {
          "email": "a@b.dev",
          "items": [
            {
              "sku": "A",
              "quantity": 1
            }
          ],
          "delivery": "instant",
          "acceptTerms": true
        },
        "valid": false
      },
      {
        "name": "Rechaza campos extra",
        "input": {
          "email": "a@b.dev",
          "items": [
            {
              "sku": "A",
              "quantity": 1
            }
          ],
          "acceptTerms": true,
          "admin": true
        },
        "valid": false
      }
    ]
  }
] as const
