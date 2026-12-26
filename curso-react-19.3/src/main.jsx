import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { CourseLayout } from './components.jsx'
import ContextLesson from './lessons/07-context-rsc/Info.jsx'

import ViewTransitionLesson from './lessons/01-view-transition/App.jsx'
import TransitionTypesLesson from './lessons/02-transition-types/App.jsx'
import SuspenseLesson from './lessons/03-suspense/App.jsx'
import FragmentRefsLesson from './lessons/04-fragment-refs/App.jsx'
import BrowserLesson from './lessons/05-browser/Info.jsx'

const lessons = [
  { path: '01', name: '1. ViewTransition', Component: ViewTransitionLesson },
  { path: '02', name: '2. addTransitionType', Component: TransitionTypesLesson },
  { path: '03', name: '3. Suspense + ViewTransition', Component: SuspenseLesson },
  { path: '04', name: '4. Fragment Refs', Component: FragmentRefsLesson },
  { path: '05', name: '5. browser()', Component: BrowserLesson },
  { path: '07', name: '7. Context + RSC', Component: ContextLesson },
]

function useHash() {
  const [hash, setHash] = useState(() => location.hash.slice(1) || '01')
  useEffect(() => {
    const onChange = () => setHash(location.hash.slice(1) || '01')
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function App() {
  const hash = useHash()
  const lesson = lessons.find((l) => l.path === hash) ?? lessons[0]

  return (
    <CourseLayout active={lesson.path}>
      <lesson.Component />
    </CourseLayout>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
