import { useState } from 'react'
import { ChevronLeft, ChevronRight, Coffee, Dumbbell } from 'lucide-react'
import { media } from './catalog'
import { formatDay, monday, offset, planned, programs, subtitle, title, type Kind } from './domain'
import { StartButton } from './session'

function ActivityIcon({ kind }: { kind: Kind }) {
  if (kind === 'D') return <Coffee size={20} />
  if (kind !== 'JJ') return <Dumbbell size={20} />
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={20}
      height={20}
      aria-hidden
    >
      <path d="M9 3 4 5l-3 9 4 1 2-6v6L6 21h12l-1-6V9l2 6 4-1-3-9-5-2H9Zm0 0 3 6m3-6L9 15m-2 0h10" />
    </svg>
  )
}
const dayLabels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

export function Home({ today }: { today: string }) {
  const [picked, pick] = useState('')
  const date = picked || today
  const begin = monday(date)
  const k = planned(date)
  const gym = k !== 'JJ' && k !== 'D'
  const image = gym ? programs[k].image : 'jiu'
  const name = subtitle(k, date)
  const duration =
    k === 'C' ? '45–55 min' : k === 'JJ' ? (name === 'Treino livre' ? '120 min' : '2 aulas') : '60 min'
  const dateTitle = formatDay(date, { weekday: 'long', day: 'numeric', month: 'long' })
  return (
    <div className="schedule">
      <section className={`feature feature-${image}`}>
        <img key={image} alt="" className="hero-image" src={media(image)} />
        <div className="hero-content">
          <div aria-live="polite">
            <h1>{title(k)}</h1>
            <p>
              {date === today ? 'Hoje · ' : ''}
              {dateTitle}
            </p>
            {k !== 'D' && (
              <p>
                {name} · {duration}
                {k === 'C' && ' · Opcional'}
              </p>
            )}
          </div>
          {k !== 'D' && (
            <div className="hero-buttons row wrap">
              <StartButton k={k} day={date} />
              {gym && (
                <a className="btn ghost" href={`#treino/${k}`}>
                  Ver plano
                </a>
              )}
            </div>
          )}
        </div>
      </section>
      <section className="calendar" aria-label="Plano semanal">
        <div className="row between">
          <h2>Semana</h2>
          {date !== today && (
            <button className="link" onClick={() => pick('')}>
              Hoje
            </button>
          )}
          <div className="row week-controls">
            <button className="icon" aria-label="Semana anterior" onClick={() => pick(offset(date, -7))}>
              <ChevronLeft />
            </button>
            <span>
              {formatDay(begin)} – {formatDay(offset(begin, 6))}
            </span>
            <button className="icon" aria-label="Semana seguinte" onClick={() => pick(offset(date, 7))}>
              <ChevronRight />
            </button>
          </div>
        </div>
        <div className="days">
          {dayLabels.map((s, i) => {
            const d = offset(begin, i)
            const kind = planned(d)
            return (
              <button
                key={i}
                className={`day row ${kind === 'JJ' ? 'bjj' : kind === 'D' ? 'off' : ''}`}
                aria-pressed={d === date}
                aria-current={d === today ? 'date' : undefined}
                onClick={() => pick(d === today ? '' : d)}
              >
                <span className="weekday">
                  {s} {Number(d.slice(-2))}
                </span>
                <ActivityIcon kind={kind} />
                <b>{title(kind)}</b>
                <small>{kind === 'C' ? 'Opcional' : subtitle(kind, d)}</small>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
