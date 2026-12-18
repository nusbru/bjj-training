import { useState } from 'react'
import { ArrowLeftRight, ChevronRight, Clock3, Dumbbell, Pencil, RotateCcw } from 'lucide-react'
import { catalog, cardioIds, dose, media } from './catalog'
import {
  blocks,
  getPlan,
  gymKeys,
  mobility,
  original,
  programs,
  warmups,
  type Gym,
  type Plan,
} from './domain'
import { ExerciseView, Substitute, Thumb } from './library'
import { useStore } from './store'
import { Confirm, NumberField, PageTitle } from './ui'
import { StartButton } from './session'

export function Plans() {
  return (
    <>
      <PageTitle title="Treinos" />
      <div className="plans">
        {gymKeys.map((k) => {
          const p = programs[k]
          return (
            <article className="planCard" key={k}>
              <a href={`#treino/${k}`}>
                <img alt="" src={media(p.image)} />
                <div className="pad">
                  <div className="row between">
                    <small>{p.days}</small>
                    {k === 'C' && <span className="badge">Opcional</span>}
                  </div>
                  <h2>
                    Treino {k} · {p.name}
                  </h2>
                  <p>{p.focus}</p>
                  <div className="row muted text-sm mt-4">
                    <Clock3 size={16} />
                    {k === 'C' ? '45–55 min' : '60 min'}
                    <Dumbbell size={16} />
                    {p.ids.length} exercícios
                  </div>
                </div>
              </a>
              <div className="row pad pt-0">
                <StartButton k={k} />
                <a className="btn secondary" aria-label={`Ver e editar treino ${k}`} href={`#treino/${k}`}>
                  <Pencil size={18} />
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}

export function PlanPage({ k }: { k: Gym }) {
  const { db, update, notify } = useStore()
  const [p, draft] = useState<Plan>(() => getPlan(db, k))
  const [edit, editing] = useState(false)
  const [detail, view] = useState(-1)
  const [other, show] = useState('')
  const [swap, choose] = useState(-1)
  const [reset, askReset] = useState(false)
  const isC = k === 'C'
  const info = programs[k]
  function valid(plan: Plan) {
    return plan.slots.every((s) => s.sets && s.value) && (!isC || plan.minutes >= 20)
  }
  function set(plan: Plan) {
    draft(plan)
    if (valid(plan)) update({ plans: { ...db.plans, [k]: plan } })
  }
  function patch(index: number, fields: Partial<Plan['slots'][number]>) {
    set({ ...p, slots: p.slots.map((s, i) => (index === i ? { ...s, ...fields } : s)) })
  }
  function change(index: number, id: string) {
    patch(index, { id, value: catalog[id].value })
  }
  function list(steps: [string, number][]) {
    return (
      <div className="divide">
        {steps.map(([id, n]) => (
          <button key={id} onClick={() => show(id)} className="action row between">
            <span>
              {catalog[id].name}
              {id === 'bike' ? ' ou caminhada' : ''}
            </span>
            <small>{dose(id, n)}</small>
          </button>
        ))}
      </div>
    )
  }
  return (
    <>
      <PageTitle
        title={`Treino ${k}`}
        sub={`${info.days} · ${info.name}`}
        back={() => {
          location.hash = 'treinos'
        }}
      />
      <div className="split">
        <div className="stack">
          <div className="panel stack">
            <div className="row between">
              <h2>{isC ? 'Circuito funcional' : 'Superséries'}</h2>
              <button className="link" onClick={() => editing(!edit)}>
                <Pencil size={16} />
                {edit ? 'Concluir edição' : 'Editar'}
              </button>
            </div>
            <p>
              {isC
                ? 'Faz os exercícios por ordem e descansa entre voltas.'
                : 'Alterna os dois exercícios de cada bloco. Descansa após o par.'}
            </p>
            {edit && <small>As alterações ficam guardadas neste dispositivo.</small>}
            {p.slots.map((s, i) => {
              const block = isC ? 0 : Math.floor(i / 2)
              const ex = catalog[s.id]
              return (
                <div key={s.base}>
                  {(isC ? !i : i % 2 === 0) && (
                    <div className="blockhead row between">
                      <b>{isC ? 'Voltas' : `Bloco ${'ABC'[block]}`}</b>
                      {edit ? (
                        <NumberField
                          label="Descanso (s)"
                          value={p.rest[block]}
                          min={0}
                          step={15}
                          max={600}
                          set={(n) => set({ ...p, rest: p.rest.map((v, j) => (j === block ? n : v)) })}
                        />
                      ) : (
                        <small>{p.rest[block] ? `Descanso · ${p.rest[block]} s` : 'Sem descanso'}</small>
                      )}
                    </div>
                  )}
                  <div className="row">
                    <button className="row grow left" onClick={() => view(i)}>
                      <Thumb ex={ex} />
                      <span>
                        <b>
                          {blocks(k, i)} · {ex.name}
                        </b>
                        <small>
                          {s.sets} × {dose(s.id, s.value)}
                        </small>
                      </span>
                    </button>
                    <button className="icon" aria-label={`Substituir ${ex.name}`} onClick={() => choose(i)}>
                      <ArrowLeftRight />
                    </button>
                  </div>
                  {edit && (
                    <div className="edit-numbers">
                      <NumberField
                        label={isC ? 'Voltas' : 'Séries'}
                        value={s.sets}
                        max={12}
                        set={(n) => patch(i, { sets: n })}
                      />
                      <NumberField
                        label={ex.timed ? 'Segundos' : 'Repetições'}
                        value={s.value}
                        max={ex.timed ? 3600 : 500}
                        set={(n) => patch(i, { value: n })}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          {!isC && (
            <section className="panel">
              <h2>Aquecimento · 8 min</h2>
              {list(warmups[k])}
            </section>
          )}
          <section className="panel stack">
            <h2>Cardio · {p.minutes} min</h2>
            <p>{info.cardio}</p>
            <label>
              Modalidade
              <select value={p.cardio} onChange={(e) => set({ ...p, cardio: e.target.value })}>
                {cardioIds.map((id) => (
                  <option key={id} value={id}>
                    {catalog[id].name}
                  </option>
                ))}
              </select>
            </label>
            {isC && (
              <NumberField
                label="Minutos"
                min={20}
                max={25}
                value={p.minutes}
                set={(n) => set({ ...p, minutes: n })}
              />
            )}
            <button className="link" onClick={() => show(p.cardio)}>
              Consultar técnica <ChevronRight size={16} />
            </button>
          </section>
          <section className="panel">
            <h2>{isC ? 'Mobilidade · 10 min' : 'Retorno à calma · 5 min'}</h2>
            {list(isC ? mobility : [['cool', 300]])}
          </section>
        </div>
        <aside className="panel stack plan-side">
          <p>{info.focus}</p>
          <StartButton k={k} disabled={!valid(p)} />
          {db.current?.kind === k && <small>As alterações aplicam-se ao próximo treino.</small>}
          {db.plans[k] && (
            <button className="link" onClick={() => askReset(true)}>
              <RotateCcw size={16} />
              Restaurar original
            </button>
          )}
        </aside>
      </div>
      {swap >= 0 && (
        <Substitute item={p.slots[swap]} change={(id) => change(swap, id)} close={() => choose(-1)} />
      )}
      {detail >= 0 && (
        <ExerciseView
          id={p.slots[detail].id}
          item={p.slots[detail]}
          change={(id) => change(detail, id)}
          close={() => view(-1)}
        />
      )}
      {other && <ExerciseView id={other} close={() => show('')} />}
      {reset && (
        <Confirm
          title="Restaurar o plano original?"
          text={`Os ajustes ao Treino ${k} serão eliminados.`}
          close={() => askReset(false)}
          yes={() => {
            update({ plans: { ...db.plans, [k]: undefined } })
            draft(original(k))
            editing(false)
            askReset(false)
            notify('Plano original restaurado')
          }}
        />
      )}
    </>
  )
}
