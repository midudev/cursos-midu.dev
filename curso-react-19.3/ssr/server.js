// Servidor SSR mínimo: Vite en modo middleware + renderToPipeableStream
import http from 'node:http'
import { Writable } from 'node:stream'
import { createServer as createViteServer } from 'vite'

const template = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>browser() y renderizado en servidor · React 19.3</title>
    <meta name="description" content="Compara el HTML del servidor con el resultado en el navegador y aprende a usar browser() en React 19.3." />
  </head>
  <body>
    <div id="root"><!--app--></div>
  </body>
</html>`

const vite = await createViteServer({
  server: { middlewareMode: true },
  appType: 'custom',
})

http
  .createServer((req, res) => {
    vite.middlewares(req, res, async () => {
      try {
        const html = await vite.transformIndexHtml(req.url, template)
        const [head, tail] = html.split('<!--app-->')
        const { render } = await vite.ssrLoadModule('/src/lessons/05-browser/entry-server.jsx')

        const { pipe } = render({
          bootstrapModules: ['/src/lessons/05-browser/entry-client.jsx'],
          onShellReady() {
            res.writeHead(200, { 'Content-Type': 'text/html' })
            res.write(head)
            pipe(
              new Writable({
                write(chunk, _, cb) { res.write(chunk); cb() },
                final(cb) { res.end(tail); cb() },
              }),
            )
          },
          onShellError(err) {
            console.error(err)
            res.writeHead(500).end('No se pudo renderizar la página.')
          },
        })
      } catch (err) {
        vite.ssrFixStacktrace(err)
        console.error(err)
        if (!res.headersSent) res.writeHead(500)
        res.end('No se pudo renderizar la página.')
      }
    })
  })
  .listen(5174, '127.0.0.1', () => console.log('SSR → http://localhost:5174'))
