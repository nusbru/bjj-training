import { useEffect, useRef, useState } from 'react'
import { ArrowLeftRight, Check, ChevronRight, Pause, Play, SkipForward, Timer, X } from 'lucide-react'
import { catalog, choices, dose, media } from './catalog'
import {
  blocks,
  clock,
  createSession,
  elapsed,
  finishStep,
  pause,
  programs,
  remaining,
  resume,
  swap,
  title,
  type Activity,
  type Session,
  type Step,
} from './domain'
import { Demo, ExerciseView, Substitute } from './library'
import { useStore } from './store'
import { Confirm } from './ui'

let audio: AudioContext | undefined
export function unlock() {
  try {
    audio ??= new AudioContext()
    void audio.resume().catch(() => {})
  } catch {
    /* Timer audio is optional on mobile browsers. */
  }
}
function alertEnd() {
  if (audio?.state !== 'running') return
  const oscillator = audio.createOscillator()
  const gain = audio.createGain()
  oscillator.frequency.value = 740
  gain.gain.value = 0.18
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.45)
  oscillator.connect(gain)
  gain.connect(audio.destination)
  oscillator.start()
  oscillator.stop(audio.currentTime + 0.5)
}
export function StartButton({ k, day, disabled }: { k: Activity; day?: string; disabled?: boolean }) {
  const { db, update } = useStore()
  if (db.current) return null
  function start() {
    unlock()
    update({ current: createSession(db, k, day) })
    location.hash = 'sessao'
  }
  return (
    <button className="btn grow" disabled={disabled} onClick={start}>
      <Play size={17} fill="currentColor" />
      Iniciar treino
    </button>
  )
}

type Patch = (changes: Partial<Session>) => void
function TimerPanel({ s, step, patch, left }: { s: Session; step: Step; patch: Patch; left: number }) {
  const timer = s.timer
  const rest = timer?.mode === 'rest'
  const running = !!timer?.end
  const seconds = timer ? left : step.value
  const secondsDone = step.value - seconds
  const intervals = !rest && s.kind === 'A' && step.phase === 'Cardio'
  function toggle() {
    unlock()
    const n = seconds || step.value
    patch({
      timer: { mode: rest ? 'rest' : 'move', end: running ? null : Date.now() + n * 1000, seconds: n },
    })
  }
  function adjust(v: number) {
    const n = Math.max(0, seconds + v)
    patch({ timer: n ? { mode: 'rest', seconds: n, end: running ? Date.now() + n * 1000 : null } : null })
  }
  return (
    <div className={`timer ${rest ? 'rest' : ''}`}>
      {rest && <h2>Descanso</h2>}
      {!rest && catalog[step.id].unilateral && <b>{s.side === 'left' ? 'Lado esquerdo' : 'Lado direito'}</b>}
      {intervals && (
        <div className="accent font-bold">
          {seconds > 0
            ? `Ciclo ${Math.floor(secondsDone / 120) + 1}/5 · ${Math.floor(secondsDone / 60) % 2 ? 'Leve' : 'Moderado'} · ${clock(60 - (secondsDone % 60))}`
            : 'Ciclos terminados'}
        </div>
      )}
      <output role="timer">{clock(seconds)}</output>
      <div className="row center">
        {rest && (
          <button className="btn secondary" onClick={() => adjust(-15)}>
            −15 s
          </button>
        )}
        <button className="btn secondary" onClick={toggle}>
          {running ? <Pause /> : <Play />}
          {running ? 'Pausar' : timer ? (seconds ? 'Retomar' : 'Repetir') : 'Iniciar tempo'}
        </button>
        {rest && (
          <button className="btn secondary" onClick={() => adjust(15)}>
            +15 s
          </button>
        )}
      </div>
      {rest && (
        <>
          <p>A seguir: {catalog[step.id].name}</p>
          <button className="btn w-full" onClick={() => patch({ timer: null })}>
            Terminar descanso <ChevronRight />
          </button>
        </>
      )}
    </div>
  )
}

export function Workout({ s }: { s: Session }) {
  const { update, notify } = useStore()
  const [now, tick] = useState(Date.now)
  const [overlay, open] = useState('')
  const lastTick = useRef(-1)
  const step = s.steps[s.index]
  const ex = step && catalog[step.id]
  const jj = s.kind === 'JJ'
  const rest = s.timer?.mode === 'rest'
  const paused = s.paused !== null
  const left = s.timer ? Math.min(s.timer.seconds, remaining(s.timer, s.paused ?? now)) : 0
  const work = step && ['Força', 'Circuito'].includes(step.phase)
  const elapsedSecs = elapsed(s, now)
  const patch: Patch = (changes) => update({ current: { ...s, ...changes } })
  function finish() {
    update({ current: null })
    location.hash = 'semana'
    notify('Treino terminado')
  }
  function restart() {
    unlock()
    tick(Date.now())
    update({ current: resume(s) })
    open('')
  }
  useEffect(() => {
    if (paused) return
    const refresh = () => tick(Date.now())
    const t = setInterval(refresh, 250)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearInterval(t)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [paused])
  useEffect(() => {
    if (paused || !s.timer?.end) return
    if (left === 0) {
      alertEnd()
      patch({ timer: rest ? null : { mode: 'move', end: null, seconds: 0 } })
    } else if (
      step?.phase === 'Cardio' &&
      s.kind === 'A' &&
      !rest &&
      left < step.value &&
      left % 60 === 0 &&
      lastTick.current !== left
    ) {
      alertEnd()
      lastTick.current = left
    }
  }, [left, paused, s.timer?.end])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [s.index, rest, paused])
  function next(skip = false) {
    const current = finishStep(s, skip)
    if (current) update({ current })
    else finish()
  }
  function switchTo(id: string) {
    update({ current: swap(s, id) })
  }
  const switchSide = ex?.timed && ex.unilateral && s.side === 'left'
  const last = s.index === s.steps.length - 1
  return (
    <main className="session stack">
      <div className="row between">
        <button
          className="icon"
          aria-label="Pausar e sair"
          onClick={() => {
            update({ current: pause(s) })
            location.hash = 'semana'
          }}
        >
          <X />
        </button>
        <b>{title(s.kind)}</b>
        {!jj && (
          <span className="row tabular-nums">
            <Timer size={18} />
            {clock(elapsedSecs)}
          </span>
        )}
        {!paused && (
          <button className="icon" aria-label="Pausar sessão" onClick={() => update({ current: pause(s) })}>
            <Pause />
          </button>
        )}
      </div>
      {!jj && <progress value={s.index} max={s.steps.length} aria-label="Progresso da sessão" />}
      {paused ? (
        <div className="panel stack">
          <h1>Treino em pausa</h1>
          <p>
            {rest ? 'Descanso' : jj ? s.lesson : ex.name}
            {jj ? ` · ${clock(elapsedSecs)}` : s.timer ? ` · ${clock(left)}` : ''}
          </p>
          <button className="btn" onClick={restart}>
            <Play /> Retomar treino
          </button>
          <button className="btn secondary" onClick={finish}>
            Terminar sessão
          </button>
        </div>
      ) : s.kind === 'JJ' ? (
        <div className="panel stack">
          <img className="rounded-xl" alt="" src={media('jiu')} />
          <h1>{s.lesson}</h1>
          <div className="timer">
            <output role="timer">{clock(elapsedSecs)}</output>
            <p>{s.lesson === 'Treino livre' ? 'Duração prevista: 2 horas' : 'Tempo total das aulas'}</p>
          </div>
          <button className="btn" onClick={finish}>
            <Check /> Concluir treino
          </button>
        </div>
      ) : rest ? (
        <TimerPanel s={s} step={step} patch={patch} left={left} />
      ) : (
        <>
          <div className="row between">
            <b className="accent">
              {step.phase === 'Força'
                ? `Bloco ${blocks(s.kind, programs[s.kind].ids.indexOf(step.base))}`
                : step.phase}
            </b>
            <small>
              {work
                ? `${step.phase === 'Circuito' ? 'Volta' : 'Série'} ${step.set} de ${step.sets}`
                : `Etapa ${s.index + 1} de ${s.steps.length}`}
            </small>
          </div>
          <h1>{ex.name}</h1>
          <Demo key={ex.id} ex={ex} />
          <div className="row between">
            <b>{dose(ex.id, step.value)}</b>
            <button className="link" onClick={() => open('detail')}>
              Ver técnica <ChevronRight size={16} />
            </button>
          </div>
          {step.phase === 'Cardio' && <p>{programs[s.kind].cardio}</p>}
          {step.phase === 'Aquecimento' && step.base === 'bike' && <p>Mantém um ritmo leve.</p>}
          {ex.timed && <TimerPanel s={s} step={step} patch={patch} left={left} />}
          <button className="btn main-action" onClick={() => next()}>
            <Check />
            {switchSide
              ? 'Mudar de lado'
              : last
                ? 'Concluir treino'
                : work
                  ? 'Concluir série'
                  : 'Concluir etapa'}
          </button>
          <div className="row between wrap">
            {choices(step.base).length > 1 && (
              <button className="link" onClick={() => open('swap')}>
                <ArrowLeftRight size={17} /> Substituir exercício
              </button>
            )}
            <button className="link" onClick={() => next(true)}>
              <SkipForward size={17} /> Saltar exercício
            </button>
          </div>
          {overlay === 'detail' && (
            <ExerciseView id={step.id} item={step} close={() => open('')} change={switchTo} />
          )}
          {overlay === 'swap' && <Substitute item={step} close={() => open('')} change={switchTo} />}
        </>
      )}
      {!paused && !jj && (rest || !last) && (
        <button
          className="btn secondary"
          onClick={() => {
            update({ current: pause(s) })
            open('finish')
          }}
        >
          Terminar treino
        </button>
      )}
      {overlay === 'finish' && (
        <Confirm
          title="Terminar treino?"
          text="A sessão termina aqui e não poderá ser retomada."
          button="Terminar"
          close={restart}
          yes={finish}
        />
      )}
    </main>
  )
}
