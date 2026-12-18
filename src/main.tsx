import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BookOpen, CalendarDays, Dumbbell, Play } from 'lucide-react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import '@fontsource-variable/manrope'
import '@fontsource/barlow-condensed/latin-800-italic.css'
import './style.css'
import { gymKeys, pause, resume, title, ymd, type Gym } from './domain'
import { Home } from './home'
import { Library } from './library'
import { PlanPage, Plans } from './plans'
import { unlock, Workout } from './session'
import { Provider, useStore } from './store'

const links = [
  ['semana', 'Semana', CalendarDays],
  ['treinos', 'Treinos', Dumbbell],
  ['exercicios', 'Exercícios', BookOpen],
] as const
const route = () => location.hash.slice(1)
function App() {
  const [path, go] = useState(route)
  const [page, sub] = path.split('/')
  const [today, refresh] = useState(ymd)
  const { db, update } = useStore()
  const {
    needRefresh: [refreshAvailable, show],
    updateServiceWorker,
  } = useRegisterSW()
  const plan = page === 'treino' && gymKeys.includes(sub as Gym) ? (sub as Gym) : undefined
  const active = plan || page === 'treinos' ? 'treinos' : page === 'exercicios' ? 'exercicios' : 'semana'
  useEffect(() => {
    const change = () => {
      go(route())
      window.scrollTo(0, 0)
    }
    const tick = () => refresh(ymd())
    const id = setInterval(tick, 30000)
    window.addEventListener('hashchange', change)
    window.addEventListener('focus', tick)
    return () => {
      window.removeEventListener('hashchange', change)
      window.removeEventListener('focus', tick)
      clearInterval(id)
    }
  }, [])
  useEffect(() => {
    if (page !== 'sessao' && db.current && db.current.paused === null) update({ current: pause(db.current) })
  }, [page])
  if (page === 'sessao' && db.current) return <Workout s={db.current} />
  return (
    <>
      <header className="mast">
        <div className="layout row between">
          <a className="brand row" href="#semana" aria-label="BJJ Strength & Conditioning · Semana">
            <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" />
            <span>
              BJJ <em>S&amp;C</em>
            </span>
          </a>
          <nav aria-label="Navegação principal">
            {links.map(([href, label, Icon]) => (
              <a key={href} href={`#${href}`} aria-current={active === href ? 'page' : undefined}>
                <Icon />
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="layout main">
        {db.current && (
          <button
            className="resume row w-full left"
            onClick={() => {
              unlock()
              update({ current: resume(db.current!) })
              location.hash = 'sessao'
            }}
          >
            <Play size={16} fill="currentColor" />
            <b className="grow">{title(db.current.kind)} em pausa</b>Retomar treino
          </button>
        )}
        {refreshAvailable && !db.current && (
          <div className="row wrap">
            <p>Nova versão disponível.</p>
            <button className="link" onClick={() => updateServiceWorker(true)}>
              Atualizar
            </button>
            <button className="link" onClick={() => show(false)}>
              Mais tarde
            </button>
          </div>
        )}
        {plan ? (
          <PlanPage key={plan} k={plan} />
        ) : active === 'treinos' ? (
          <Plans />
        ) : active === 'exercicios' ? (
          <Library />
        ) : (
          <Home today={today} />
        )}
      </main>
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <Provider>
    <App />
  </Provider>,
)
