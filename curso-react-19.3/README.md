# Mini curso · React 19.3 — Guión

> Fuente: [React 19.3 release post](https://react.dev/blog/2026/09/09/react-19-3) (9 sep 2026).
> Duración objetivo: **~13 min**. Cada lección tiene su demo ejecutable en `src/lessons/`.

## Arrancar

```bash
pnpm install
pnpm dev     # http://localhost:5173  → lecciones 1-4 y 6
pnpm ssr     # http://localhost:5174  → lección 5 (browser(), necesita servidor)
```

| # | Lección | Código | Tiempo |
|---|---------|--------|--------|
| 0 | Intro | — | 0:30 |
| 1 | `<ViewTransition>` | `src/lessons/01-view-transition/` | 2:00 |
| 2 | `addTransitionType` | `src/lessons/02-transition-types/` | 2:00 |
| 3 | Suspense + ViewTransition | `src/lessons/03-suspense/` | 1:30 |
| 4 | Fragment Refs | `src/lessons/04-fragment-refs/` | 2:30 |
| 5 | `browser()` | `src/lessons/05-browser/` + `ssr/server.js` | 2:30 |
| 6 | Trusted Types | `src/lessons/06-trusted-types/` + `trusted-types.html` | 1:30 |
| 7 | `<Context>` en Server Components | `src/lessons/07-context-rsc/` (referencia) | 1:00 |
| 8 | Cierre | — | 0:30 |

---

## 0. Intro (0:30)

**Decir:**
> React 19.3 ya está en npm. Es la release que convierte en **estables** dos APIs que llevaban un año en experimental: **View Transitions** y **Fragment Refs**. Además trae `browser()` para componentes solo-cliente, soporte de **Trusted Types**, y Context directo en Server Components. Vamos a verlo todo con código, en 15 minutos.

**Mostrar:** terminal con `pnpm add react@19.3.0 react-dom@19.3.0`.

---

## 1. `<ViewTransition>` (2:00)

**Idea clave:** envuelves lo que quieres animar y React usa el [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) del navegador. Ya no es `unstable_ViewTransition`, se importa de `'react'`.

**Decir:**
> Antes, animar un elemento al entrar o salir del DOM era un dolor: librerías, `onAnimationEnd`, estados intermedios… Ahora React lo hace por ti.

**Código a enseñar** (`01-view-transition/App.jsx`):

```jsx
import { ViewTransition, useState, startTransition } from 'react'

{show && (
  <ViewTransition>
    <Card item={items[0]} />
  </ViewTransition>
)}
```

**Demo:**
1. Botón "con startTransition" → la card hace cross-fade al entrar y salir.
2. Botón "sin transición" → aparece/desaparece de golpe.

**Explicar el porqué:**
> Solo animan los updates marcados como **Transition**: `startTransition`, un reveal de `<Suspense>` o `useDeferredValue`. Los updates urgentes (un click normal) se reflejan al instante, sin animación. Tiene sentido: si el usuario teclea, no quieres que cada letra haga fade.

**Los 4 tipos de animación** (rápido, en pantalla):
- `enter`: se añade el `<ViewTransition>`
- `exit`: se elimina
- `update`: cambia el contenido/estilo de dentro
- `share`: un `<ViewTransition name="x">` desaparece en un sitio y aparece en otro (shared element)

**Nota:** por defecto es cross-fade. Se personaliza con **View Transition Classes** en CSS (lección 2) o imperativamente con `onEnter`, `onExit`, `onUpdate`, `onShare` y el Web Animations API. Solo DOM por ahora; React Native en camino.

---

## 2. `addTransitionType` (2:00)

**Idea clave:** el **mismo** cambio de estado puede necesitar animaciones **distintas** según la causa. Un carrusel: "siguiente" entra por la derecha, "anterior" por la izquierda. Ambos hacen `setSelected(n)`.

**Código a enseñar** (`02-transition-types/App.jsx`):

```jsx
startTransition(() => {
  addTransitionType('next')       // 👈 etiquetamos la causa
  setSelected((c) => c + 1)
})
```

```jsx
<ViewTransition
  key={item.id}
  enter={{ next: 'from-right', previous: 'from-left' }}
  exit={{ next: 'to-left', previous: 'to-right' }}
>
  <Card item={item} />
</ViewTransition>
```

Y el CSS (`animations.css`), enseñar solo un par de líneas:

```css
::view-transition-new(.from-right) { --offset: 100%; animation-name: slide-in; }
::view-transition-old(.to-left)    { --offset: -100%; animation-name: slide-out; }
```

**Demo:** pulsar ➡️ varias veces, luego ⬅️. Ver la dirección.

**Detalle a mencionar:**
- `key={item.id}` hace que cada slide sea un elemento distinto → el viejo hace `exit`, el nuevo `enter`.
- React también registra el tipo como *view transition type* nativo → puedes usar `:active-view-transition-type(next)` en CSS.

---

## 3. Suspense + ViewTransition (1:30)

**Idea clave:** animar el paso **fallback → contenido**. Esto es lo que hace que un skeleton se sienta bien.

**Decir:**
> Tres reglas de UX: el fallback aparece **sin** animación (inmediato), el fallback pasa al contenido **con** animación, y lo que ya está cargado aparece **sin** animación. Snappy cuando puede, suave cuando hace falta.

**Código a enseñar** (`03-suspense/App.jsx`):

```jsx
<ViewTransition update="auto" default="none">
  <Suspense fallback={<ProfileCardLoading />}>
    <ProfileCard profilePromise={profilePromise} />
  </Suspense>
</ViewTransition>
```

- `default="none"` → desactiva enter/exit (el skeleton aparece al instante)
- `update="auto"` → anima cuando lo de dentro cambia (skeleton → datos)

**Demo:** "Cargar perfil" → skeleton al instante → 1,5 s → cross-fade al contenido.

**Bonus (mencionar, no demo):** si dentro del Suspense hay `<img>` o `<style href precedence>` con una fuente, React **espera a que carguen** antes de animar. No más saltos de layout por imágenes o fuentes a medio cargar.

---

## 4. Fragment Refs (2:30)

**Problema:**
> ¿Cómo pones un `ref` a un componente que renderiza varios hermanos sin padre común? ¿O a un componente de una librería que no expone `ref`? Hasta ahora: un `<div>` envolvente que te rompe el layout, o modificar la librería.

**Idea clave:** `<Fragment ref={...}>` te da un **`FragmentInstance`**: un objeto con métodos DOM que operan sobre los hijos **como grupo**, sin cambiar la estructura del DOM.

**Código a enseñar** (`04-fragment-refs/InView.jsx`):

```jsx
<Fragment ref={fragmentRef}>{children}</Fragment>
```

```jsx
const fragmentInstance = fragmentRef.current
fragmentInstance.observeUsing(observer)       // IntersectionObserver a TODOS los hijos
return () => fragmentInstance.unobserveUsing(observer)
```

**Métodos disponibles** (en pantalla):
- Eventos: `addEventListener`, `removeEventListener`, `dispatchEvent` (hijos de primer nivel)
- Foco: `focus`, `focusLast`, `blur` (recorre hijos en profundidad)
- Observers: `observeUsing`, `unobserveUsing` (`IntersectionObserver` / `ResizeObserver`)
- Medidas: `getClientRects`, `getRootNode`, `compareDocumentPosition`, `scrollIntoView`

**Demo:**
1. "Enfocar primera card" / "Enfocar última card" → el foco salta entre cards. `Card` **no** tiene prop `ref`.
2. Click en una card → se registra en el log (listener puesto desde el Fragment).
3. Scroll abajo → `<InView>` cambia a VISIBLE cuando cualquiera de sus hijos entra en pantalla.

**Cerrar:**
> Añades comportamiento a componentes que no controlas, sin div extra, sin tocar su código.

---

## 5. `browser()` (2:30)

**Requiere** `pnpm ssr` en otra terminal → http://localhost:5174

**Problema:**
> Componentes que dependen de APIs del navegador (`localStorage`, zona horaria, `matchMedia`…) no pueden renderizar nada útil en el servidor. El hack de siempre:

```jsx
const [mounted, setMounted] = useState(false)
useEffect(() => setMounted(true), [])
// o peor: typeof window !== 'undefined'
```

**Idea clave:** `use(browser())` = "este componente se salta el SSR". Suspende **solo en el servidor**; en el cliente no hace nada.

**Código a enseñar** (`05-browser/App.jsx`):

```jsx
import { use } from 'react'
import { browser } from 'react-dom'

function TimeZone() {
  use(browser())  // 👈 suspende en servidor, no en cliente
  const timeZone = new Intl.DateTimeFormat().resolvedOptions().timeZone
  return <p>{timeZone}</p>
}

<Suspense fallback="Cargando…">
  <TimeZone />
</Suspense>
```

**Demo:**
1. Abrir http://localhost:5174 → se ve "Cargando zona horaria…" y a 1,5 s aparece tu zona horaria (el retraso es artificial, en `entry-client.jsx`).
2. **View Source** (`Cmd+U`): el HTML del servidor trae el fallback dentro de `<!--$!-->`. El primer bloque con `defaultValue` sí viene renderizado.

**El truco de la condicionalidad:**
> `use` se puede llamar dentro de un `if`. Así puedes decidir en runtime si el componente se renderiza en servidor o no:

```jsx
function TimeZone({ defaultValue }) {
  if (defaultValue) return <p>{defaultValue}</p>   // SSR normal
  use(browser())                                    // solo si no hay default
  // ...
}
```

Caso real que mencionan: un `useQuery` que solo hace SSR si le pasan `initialData`:

```jsx
function useBrowserQuery(query, options) {
  if (options.initialData === undefined) use(browser())
  return useQuery(query, options)
}
```

**Cerrar:**
> Los componentes solo-cliente ahora participan de Suspense como cualquier otro que carga datos. Un solo modelo mental.

---

## 6. Trusted Types (1:30)

**Abrir:** http://localhost:5173/trusted-types.html (Chrome/Edge). Fíjate en el `<meta http-equiv="Content-Security-Policy">` del HTML.

**Idea clave:** [Trusted Types](https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API) es una feature del navegador contra XSS: con `require-trusted-types-for 'script'`, el navegador **rechaza strings** en sinks como `innerHTML`. Solo acepta objetos `TrustedHTML` creados por una *policy* (tu sanitizador).

**Qué cambia en React:**
> Antes React hacía `'' + value` con todo lo que mandaba al DOM. Eso convertía tu `TrustedHTML` en string… y el navegador lo rechazaba. **React ya no lo coerciona**: el objeto llega intacto y la policy funciona.

**Código a enseñar** (`06-trusted-types/main.jsx`):

```jsx
import DOMPurify from 'dompurify'

const policy = trustedTypes.createPolicy('curso-react', {
  createHTML: (input) => DOMPurify.sanitize(input, {
    ALLOWED_TAGS: ['b'], ALLOWED_ATTR: [],
    ALLOW_DATA_ATTR: false, ALLOW_ARIA_ATTR: false,
    RETURN_TRUSTED_TYPE: false,
  }),
})

<div dangerouslySetInnerHTML={{ __html: policy.createHTML(userInput) }} />
```

**Demo:**
1. Botón ✅ → muestra Hola en negrita y React en texto plano. DOMPurify ha eliminado el atributo de título y la cursiva.
2. Botón ❌ (string crudo) → `TypeError: This document requires 'TrustedHTML' assignment`. El navegador te protege aunque tú te despistes.

---

## 7. `<Context>` directo en Server Components (1:00)

**Sin demo ejecutable** (necesita framework con RSC: Next.js, Parcel…). Enseñar los dos archivos de `07-context-rsc/`.

**Decir:**
> Los Server Components no pueden **crear** Context, pero sí **renderizar** uno que venga de un módulo `'use client'`. Hasta ahora necesitabas un componente Provider que solo hacía de pasamanos:

```jsx
// user-context.js  'use client'
export function UserProvider({ currentUser, children }) {
  return <UserContext value={currentUser}>{children}</UserContext>
}
```

> En 19.3 te lo ahorras. El Server Component importa el Context y lo renderiza directamente:

```jsx
// layout.js (Server Component)
import { UserContext } from './user-context'

export async function Layout({ children }) {
  const currentUser = await getCurrentUser()
  return <UserContext value={currentUser}>{children}</UserContext>
}
```

> Un archivo menos, un componente menos. Ideal para Contexts que solo existen para pasar datos del servidor al árbol cliente.

---

## 8. Cierre (0:30)

**Decir:**
> Resumen: **View Transitions** y **Fragment Refs** estables, **`browser()`** para olvidarte del `typeof window`, **Trusted Types** gratis, y menos boilerplate en Server Components. Para actualizar: `pnpm add react@19.3.0 react-dom@19.3.0`. Sin breaking changes.

Enlaces en pantalla:
- https://react.dev/blog/2026/09/09/react-19-3
- https://react.dev/reference/react/ViewTransition
- https://react.dev/reference/react/addTransitionType
- https://react.dev/reference/react/Fragment
- https://react.dev/reference/react-dom/browser

---

## Estructura del proyecto

```
src/
  main.jsx                    # nav + hash router de lecciones
  data.jsx                    # datos y <Card> compartidos
  lessons/
    01-view-transition/       # enter/exit con y sin startTransition
    02-transition-types/      # carrusel + animations.css
    03-suspense/              # fallback → contenido con update="auto" default="none"
    04-fragment-refs/         # focus, addEventListener, InView con observeUsing
    05-browser/               # App.jsx (SSR), entry-server.jsx, entry-client.jsx
    06-trusted-types/         # página aparte con CSP (trusted-types.html)
    07-context-rsc/           # referencia, no ejecutable
ssr/server.js                 # Vite middleware + renderToPipeableStream (puerto 5174)
```
