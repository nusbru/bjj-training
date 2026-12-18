import { useState } from 'react'
import Model from 'react-body-highlighter'
import { ArrowLeftRight, ChevronRight, Dumbbell, Search, SlidersHorizontal, X } from 'lucide-react'
import { catalog, choices, dose, media, options, cardioIds, portuguese, type Exercise } from './catalog'
import {
  blocks,
  getPlan,
  gymKeys,
  programs,
  signs,
  warmups,
  mobility,
  type Gym,
  type Slot,
  type Step,
} from './domain'
import { Modal, PageTitle } from './ui'
import { useStore } from './store'

export function Anatomy({ ex }: { ex: Exercise }) {
  return (
    <div className="anatomy" role="img" aria-label={`Zonas envolvidas: ${ex.target}, ${ex.support}`}>
      {(['anterior', 'posterior'] as const).map((type) => (
        <Model
          type={type}
          key={type}
          bodyColor="#777685"
          highlightedColors={['#ae83ff']}
          data={[{ name: ex.name, muscles: ex.muscles }]}
        />
      ))}
    </div>
  )
}
export function Demo({ ex }: { ex: Exercise }) {
  const [failed, set] = useState(false)
  const [part, select] = useState(0)
  const [playing, toggle] = useState(false)
  if (ex.image && !failed)
    return (
      <>
        <img
          className="demo"
          alt={`Exemplo ilustrativo: ${ex.name}`}
          src={media(playing ? 'pushup-demo' : ex.image)}
          onError={() => set(true)}
        />
        {ex.id === 'pushup' && (
          <button className="link" onClick={() => toggle(!playing)}>
            {playing ? 'Parar animação' : 'Ver animação'}
          </button>
        )}
      </>
    )
  return (
    <div className="guide">
      <Anatomy ex={ex} />
      <div>
        <small>Guia de execução · {part + 1}/2</small>
        <p>{part ? ex.move : ex.setup}</p>
        <button className="link" onClick={() => select(1 - part)}>
          {part ? 'Posição inicial' : 'Ver movimento'}
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
export function Thumb({ ex }: { ex: Exercise }) {
  return ex.image ? (
    <img className="thumb" src={media(ex.image)} alt="" loading="lazy" />
  ) : (
    <span className="thumb">
      <Anatomy ex={ex} />
    </span>
  )
}
export function Substitute({
  item,
  change,
  close,
}: {
  item: Slot | Step
  change: (id: string) => void
  close: () => void
}) {
  const [info, show] = useState('')
  return (
    <Modal title="Substituir exercício" close={close}>
      <p>
        {catalog[item.id].name} · {dose(item.id, item.value)}
      </p>
      <div className="divide">
        {choices(item.base)
          .filter((id) => id !== item.id)
          .map((id) => {
            const ex = catalog[id]
            return (
              <div className="row py-3" key={id}>
                <button className="row left grow" onClick={() => show(id)}>
                  <Thumb ex={ex} />
                  <span>
                    <b>{ex.name}</b>
                    <small>{dose(id, cardioIds.includes(id) ? item.value : ex.value)} · Ver técnica</small>
                  </span>
                </button>
                <button
                  className="btn small secondary"
                  onClick={() => {
                    change(id)
                    close()
                  }}
                >
                  Usar
                </button>
              </div>
            )
          })}
      </div>
      <small>
        {'phase' in item
          ? 'A troca aplica-se às séries restantes desta posição, só neste treino.'
          : 'A troca fica guardada nesta posição do plano.'}
      </small>
      {info && <ExerciseView id={info} close={() => show('')} />}
    </Modal>
  )
}
function LibrarySwap({ id, close }: { id: string; close: () => void }) {
  const { db, update, notify } = useStore()
  const [target, pick] = useState(false)
  const matches = gymKeys.flatMap((k) =>
    getPlan(db, k).slots.flatMap((s, index) => (choices(s.base).includes(id) ? [{ k, index, slot: s }] : [])),
  )
  if (!matches.length) return null
  function apply(k: Gym, index: number, next: string) {
    const plan = getPlan(db, k)
    const slots = plan.slots.map((s, i) => (index === i ? { ...s, id: next, value: catalog[next].value } : s))
    update({ plans: { ...db.plans, [k]: { ...plan, slots } } })
    close()
    notify(`Treino ${k} atualizado`)
  }
  return (
    <>
      <button className="btn secondary" onClick={() => pick(true)}>
        <ArrowLeftRight />
        Substituir exercício
      </button>
      {target && (
        <Modal title="Substituir exercício" close={() => pick(false)}>
          <p>A troca fica guardada no plano escolhido. A sessão em curso mantém-se.</p>
          {matches.map(({ k, index, slot }) => (
            <div key={`${k}${index}`}>
              <b>
                Treino {k} · {blocks(k, index)} · {catalog[slot.id].name}
              </b>
              <div className="divide">
                {(slot.id === id ? choices(slot.base).filter((v) => v !== id) : [id]).map((v) => (
                  <button key={v} className="row action" onClick={() => apply(k, index, v)}>
                    <Thumb ex={catalog[v]} />
                    <span className="grow">
                      Usar {catalog[v].name}
                      <small>{dose(v)}</small>
                    </span>
                    <ChevronRight size={17} />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </Modal>
      )}
    </>
  )
}
export function ExerciseView({
  id,
  close,
  item,
  change,
  library = false,
}: {
  id: string
  close: () => void
  item?: Slot | Step
  change?: (id: string) => void
  library?: boolean
}) {
  const [current, select] = useState(id)
  const [swap, setSwap] = useState(false)
  const ex = catalog[current]
  const alternatives = cardioIds.includes(current)
    ? cardioIds
    : (options[current] ??
      Object.keys(options)
        .filter((k) => options[k].includes(current))
        .flatMap(choices))
  const principal = Object.values(programs).some((p) => p.ids.includes(current))
  return (
    <Modal title="Ficha do exercício" close={close} wide>
      <div>
        <h2>{ex.name}</h2>
        {portuguese[current] && <p>{portuguese[current]}</p>}
        {ex.english !== ex.name && <p lang="en">{ex.english}</p>}
      </div>
      <Demo key={current} ex={ex} />
      {current === 'pushup' && (
        <small>
          <a
            className="underline"
            href="https://commons.wikimedia.org/wiki/File:Liegestuetz02_ani_fcm.gif"
            target="_blank"
            rel="noreferrer"
          >
            Frank C. Müller
          </a>{' '}
          ·{' '}
          <a
            className="underline"
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            target="_blank"
            rel="noreferrer"
          >
            CC BY-SA 4.0
          </a>{' '}
          · WebP redimensionado, com fotograma estático.
        </small>
      )}
      {current === 'lateral' && (
        <small>
          <a
            className="underline"
            href="https://commons.wikimedia.org/wiki/File:Side_Plank.jpg"
            target="_blank"
            rel="noreferrer"
          >
            Jaykayfit
          </a>{' '}
          ·{' '}
          <a
            className="underline"
            href="https://creativecommons.org/licenses/by-sa/3.0/"
            target="_blank"
            rel="noreferrer"
          >
            CC BY-SA 3.0
          </a>{' '}
          · WebP redimensionado.
        </small>
      )}
      <div className="row wrap">
        <span className="badge">{ex.level}</span>
        <small>{ex.equipment}</small>
      </div>
      <b>
        {item && current === id
          ? `${item.sets} × ${dose(id, item.value)}`
          : `${principal || (alternatives.length && !cardioIds.includes(current)) ? '2–3 × ' : ''}${dose(current)}`}
      </b>
      {item && change && choices(item.base).length > 1 && (
        <button className="btn secondary" onClick={() => setSwap(true)}>
          <ArrowLeftRight />
          Substituir exercício
        </button>
      )}
      {library && <LibrarySwap id={current} close={close} />}
      <div className="muscles row">
        <Anatomy ex={ex} />
        <div>
          <b>Principal</b>
          <p>{ex.target}</p>
          <b>Secundários</b>
          <p>{ex.support}</p>
        </div>
      </div>
      {[
        ['1. Posição inicial', ex.setup],
        ['2. Movimento', ex.move],
        ['3. Respiração', ex.breath],
        ['Erros a evitar', ex.avoid],
        ['Lombar e joelhos', ex.care],
        ['No jiu-jitsu', ex.bjj],
      ].map(([label, txt]) => (
        <div key={label}>
          <b>{label}</b>
          <p>{txt}</p>
        </div>
      ))}
      <small>{signs}</small>
      {alternatives.length > 0 && (
        <div>
          <h3>Alternativas</h3>
          {[...new Set(alternatives)]
            .filter((a) => a !== current)
            .map((a) => (
              <button
                key={a}
                className="action row between"
                onClick={(e) => {
                  select(a)
                  e.currentTarget.closest('dialog')?.scrollTo(0, 0)
                }}
              >
                {catalog[a].name}
                <ChevronRight size={16} />
              </button>
            ))}
        </div>
      )}
      {swap && item && change && (
        <Substitute
          item={item}
          close={() => setSwap(false)}
          change={(newId) => {
            change(newId)
            close()
          }}
        />
      )}
    </Modal>
  )
}
const normalized = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[-’']/g, ' ')
const all = Object.values(catalog)
const unique = (arr: string[]) => [...new Set(arr)].sort((a, b) => a.localeCompare(b, 'pt'))
const muscles = (e: Exercise) => `${e.target}, ${e.support}`.toLowerCase().split(/, | e /)
const equipment = (e: Exercise) => e.equipment.split(' · ')
const byGym = Object.fromEntries(
  gymKeys.map((k) => [
    k,
    new Set([
      ...programs[k].ids.flatMap(choices),
      ...cardioIds,
      ...(k === 'C' ? mobility : warmups[k]).map(([a]) => a),
      ...(k !== 'C' ? ['cool'] : []),
    ]),
  ]),
)
export function Library() {
  const [q, query] = useState('')
  const [filters, setFilters] = useState<Record<string, string>>({})
  const [tags, setTags] = useState<string[]>([])
  const [filter, toggle] = useState(false)
  const [detail, open] = useState('')
  const results = all.filter(
    (ex) =>
      normalized(
        `${ex.name} ${portuguese[ex.id] ?? ''} ${ex.english} ${ex.id === 'air' ? 'agachamento livre' : ''}`,
      ).includes(normalized(q.trim())) &&
      (!filters.Músculo || muscles(ex).includes(filters.Músculo)) &&
      (!filters.Equipamento || equipment(ex).includes(filters.Equipamento)) &&
      (!filters.Treino || byGym[filters.Treino].has(ex.id)) &&
      (!filters.Nível || filters.Nível === ex.level) &&
      tags.every((t) => ex.tags.includes(t)),
  )
  const count = Object.values(filters).filter(Boolean).length + tags.length
  function reset() {
    setFilters({})
    setTags([])
    query('')
  }
  return (
    <>
      <PageTitle title="Exercícios" />
      <div className="row searchbar">
        <label className="search grow">
          <Search />
          <input
            type="search"
            value={q}
            aria-label="Pesquisar exercícios"
            placeholder="Pesquisar em PT ou EN"
            onChange={(e) => query(e.target.value)}
          />
        </label>
        <button
          className={`btn ${filter ? '' : 'secondary'}`}
          aria-label="Filtros"
          aria-expanded={filter}
          onClick={() => toggle(!filter)}
        >
          <SlidersHorizontal />
          <span className="optional">Filtros</span>
          {count || ''}
        </button>
      </div>
      <div className="row wrap my-4">
        {['Unilateral', 'Core', 'Pegada', 'Cardio'].map((t) => (
          <button
            key={t}
            className="chip"
            aria-pressed={tags.includes(t)}
            onClick={() => setTags(tags.includes(t) ? tags.filter((k) => k !== t) : [...tags, t])}
          >
            {t}
          </button>
        ))}
      </div>
      {filter && (
        <div className="filters panel mb-4">
          {Object.entries({
            Músculo: unique(all.flatMap(muscles)),
            Equipamento: unique(all.flatMap(equipment)),
            Treino: gymKeys,
            Nível: ['Inicial', 'Intermédio', 'Avançado'],
          }).map(([label, items]) => (
            <label key={label}>
              {label}
              <select
                value={filters[label] ?? ''}
                onChange={(e) => setFilters({ ...filters, [label]: e.target.value })}
              >
                <option value="">Todos</option>
                {items.map((v) => (
                  <option key={v} value={v}>
                    {v[0].toUpperCase() + v.slice(1)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      )}
      <div className="row between mb-3">
        <small>
          {results.length} {results.length === 1 ? 'exercício' : 'exercícios'}
        </small>
        {(q || count > 0) && (
          <button className="link" onClick={reset}>
            <X size={15} />
            Limpar
          </button>
        )}
      </div>
      <div className="library">
        {results.map((ex) => (
          <article key={ex.id} className="exercise row">
            <button className="row grow left" onClick={() => open(ex.id)}>
              <Thumb ex={ex} />
              <span>
                <b>{ex.name}</b>
                <small>{ex.target}</small>
              </span>
            </button>
          </article>
        ))}
      </div>
      {!results.length && (
        <div className="empty">
          <Dumbbell />
          <h3>Sem resultados</h3>
          <button className="link" onClick={reset}>
            Ver todos os exercícios
          </button>
        </div>
      )}
      {detail && <ExerciseView id={detail} library close={() => open('')} />}
    </>
  )
}
