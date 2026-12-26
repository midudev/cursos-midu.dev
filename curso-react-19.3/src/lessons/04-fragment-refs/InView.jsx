// Componente que detecta si CUALQUIERA de sus hijos está en pantalla…
// …sin añadir un <div> envolvente y sin que los hijos expongan `ref`.
import { Fragment, useRef, useLayoutEffect } from 'react'

export default function InView({ onChange, children }) {
  const fragmentRef = useRef(null)

  useLayoutEffect(() => {
    const visible = new Set()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      onChange(visible.size > 0)
    })

    const fragmentInstance = fragmentRef.current // 👈 FragmentInstance, no un nodo DOM
    fragmentInstance.observeUsing(observer)       // observa todos los hijos de primer nivel
    return () => fragmentInstance.unobserveUsing(observer)
  }, [onChange])

  return <Fragment ref={fragmentRef}>{children}</Fragment>
}
