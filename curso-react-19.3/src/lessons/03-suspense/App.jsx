// 3. Suspense + ViewTransition — del fallback al perfil
import { ViewTransition, Suspense, use, useState, startTransition } from 'react'
import { items, sleep } from '../../data.jsx'
import { CodeNote } from '../../components.jsx'

function fetchProfile() {
  return sleep(1500).then(() => ({
    name: 'midudev',
    bio: items[Math.floor(Math.random() * items.length)].text,
  }))
}

function ProfileCard({ profilePromise }) {
  const profile = use(profilePromise)
  return (
    <div className="card profile-card">
      <div className="profile-avatar" aria-hidden="true">m.</div>
      <h3>{profile.name}</h3>
      <p>{profile.bio}</p>
      <div className="profile-meta"><span><strong>React</strong>Construyendo</span><span><strong>19.3</strong>Explorando</span></div>
    </div>
  )
}

function ProfileCardLoading() {
  return (
    <div className="card profile-card profile-loading" role="status" aria-label="Cargando perfil">
      <div className="profile-avatar" />
      <div className="skeleton short" />
      <div className="skeleton" />
      <div className="profile-meta"><span>Cargando perfil…</span></div>
    </div>
  )
}

export default function App() {
  const [profilePromise, setProfilePromise] = useState(null)
  return (
    <>
      <h1>Suspense</h1>
      <p className="lead">La espera también es parte de la experiencia.<br />Del skeleton al perfil, sin un cambio brusco.</p>
      <div className="demo-stage">
        <span className="stage-caption">Suspense + ViewTransition</span>
        {!profilePromise && <div className="empty-state"><span aria-hidden="true">[ … ]</span><p>Un perfil a punto de aparecer.</p></div>}
        {profilePromise && (
          <ViewTransition update="auto" default="none">
            <Suspense fallback={<ProfileCardLoading />}>
              <ProfileCard profilePromise={profilePromise} />
            </Suspense>
          </ViewTransition>
        )}
        <span className="stage-corner">Latencia simulada: 1.5 s</span>
      </div>
      <div className="row">
        <button onClick={() => startTransition(() => setProfilePromise(fetchProfile()))}>Cargar perfil</button>
        <button className="secondary" onClick={() => setProfilePromise(null)} disabled={!profilePromise}>Reiniciar demo</button>
      </div>
      <CodeNote>{'<ViewTransition update="auto" default="none">\n  <Suspense fallback={<ProfileCardLoading />}>…</Suspense>\n</ViewTransition>'}</CodeNote>
      <p className="hint">Primera carga: skeleton inmediato y contenido con transición. Al volver a cargar, Suspense conserva el perfil anterior mientras espera.</p>
    </>
  )
}
