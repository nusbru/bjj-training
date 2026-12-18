import { z } from 'zod'
import { catalog, choices, cardioIds } from './catalog.ts'

export const ymd = (d = new Date()) =>
  [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
const local = (day: string) => new Date(`${day}T12:00:00`)
export function offset(day: string, n: number) {
  const d = local(day)
  d.setDate(d.getDate() + n)
  return ymd(d)
}
const dow = (day: string) => (local(day).getDay() + 6) % 7
export const monday = (day: string) => offset(day, -dow(day))
export const formatDay = (
  day: string,
  opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' },
) => local(day).toLocaleDateString('pt-PT', opts).replaceAll('.', '')
export const clock = (secs: number) =>
  [...(secs >= 3600 ? [Math.floor(secs / 3600)] : []), Math.floor(secs / 60) % 60, Math.floor(secs % 60)]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')

export const programs = {
  A: {
    days: 'Segunda-feira',
    name: 'Força geral',
    image: 'goblet',
    focus: 'Pernas, costas, cadeia posterior, estabilidade abdominal e pegada.',
    ids: ['goblet', 'row', 'rdl', 'bench', 'farm', 'dead'],
    cardio: '5 ciclos de 1 min moderado e 1 min leve. Sem sprints.',
  },
  B: {
    days: 'Quarta-feira',
    name: 'Força funcional',
    image: 'kb',
    focus: 'Movimentos unilaterais, estabilidade e controlo corporal.',
    ids: ['kb', 'press', 'step', 'chestRow', 'suit', 'pallof'],
    cardio: '10 min a um ritmo moderado que permita conversar.',
  },
  C: {
    days: 'Sexta-feira',
    name: 'Recuperação ativa',
    image: 'bike',
    focus: 'Resistência aeróbica e mobilidade.',
    ids: ['sit', 'inclinePush', 'bridge', 'bird', 'plank'],
    cardio: 'Mantém uma intensidade leve a moderada.',
  },
}
export type Gym = keyof typeof programs
export type Activity = Gym | 'JJ'
export type Kind = Activity | 'D'
export const gymKeys: Gym[] = ['A', 'B', 'C']
const schedule: Kind[] = ['A', 'JJ', 'B', 'JJ', 'C', 'JJ', 'D']
export const planned = (day: string) => schedule[dow(day)]
const classes = ['No-Gi + Kimono', 'Kimono duplo', 'Treino livre'] as const
export const jjTitle = (day: string) => classes[{ 1: 0, 3: 1 }[dow(day)] ?? 2]
export const title = (kind: Kind) =>
  kind === 'JJ' ? 'Jiu-jitsu' : kind === 'D' ? 'Descanso' : `Treino ${kind}`
export const subtitle = (kind: Kind, date: string) =>
  kind === 'JJ' ? jjTitle(date) : kind === 'D' ? 'Recuperação' : programs[kind].name
export const signs =
  'Em caso de dor aguda, irradiação, dormência, perda de força, bloqueio ou instabilidade articular, interrompe o exercício e procura avaliação profissional.'

const exercise = z.string().refine((id) => Object.hasOwn(catalog, id))
const count = z.int().min(1).max(12)
const amount = z.int().positive().max(14400)
const rest = z.int().min(0).max(600)
const slot = z
  .object({ base: exercise, id: exercise, sets: count, value: amount })
  .refine((s) => choices(s.base).includes(s.id))
const plan = z
  .object({
    kind: z.enum(['A', 'B', 'C']),
    slots: z.array(slot),
    rest: z.array(rest),
    cardio: exercise.refine((x) => cardioIds.includes(x)),
    minutes: z.int().min(10).max(25),
  })
  .refine(
    (p) =>
      p.slots.length === programs[p.kind].ids.length &&
      p.slots.every((s, i) => s.base === programs[p.kind].ids[i]) &&
      p.rest.length === (p.kind === 'C' ? 1 : 3),
  )
export type Plan = z.infer<typeof plan>
export type Slot = z.infer<typeof slot>
const step = z.object({
  phase: z.enum(['Aquecimento', 'Força', 'Circuito', 'Cardio', 'Mobilidade', 'Retorno à calma']),
  base: exercise,
  id: exercise,
  value: amount,
  set: count,
  sets: count,
  rest,
})
export type Step = z.infer<typeof step>
const stamp = z.number().nonnegative()
const timer = z.object({
  mode: z.enum(['rest', 'move']),
  seconds: z.number().nonnegative(),
  end: stamp.nullable(),
})
const session = z
  .object({
    kind: z.enum(['A', 'B', 'C', 'JJ']),
    lesson: z.enum(classes).optional(),
    steps: z.array(step).max(250),
    index: z.int().nonnegative(),
    started: stamp,
    paused: stamp.nullable(),
    timer: timer.nullable(),
    side: z.enum(['left', 'right']),
  })
  .refine((s) =>
    s.kind === 'JJ' ? s.index === 0 && !s.steps.length && !!s.lesson : s.index < s.steps.length,
  )
export type Session = z.infer<typeof session>
const planFor = (k: Gym) => plan.refine((p) => p.kind === k).optional()
export const schema = z.object({
  plans: z.object({ A: planFor('A'), B: planFor('B'), C: planFor('C') }),
  current: session.nullable(),
})
export type Data = z.infer<typeof schema>

// Only carry active settings and a runnable step across the v1 upgrade.
// Parsing the nested objects also drops free text, past sets and personal fields.
export function migrateTraining(previous: unknown): Data {
  const legacy = z
    .object({
      selected: z
        .object({ A: z.string().optional(), B: z.string().optional(), C: z.string().optional() })
        .catch({}),
      versions: z.array(z.object({ id: z.string(), plan: z.unknown() })).catch([]),
      current: z.record(z.string(), z.unknown()).nullable().catch(null),
    })
    .parse(previous)
  const plans: Data['plans'] = {}
  for (const k of gymKeys) {
    const active = legacy.versions.find((v) => v.id === legacy.selected[k])
    const parsed = plan.safeParse(active?.plan)
    if (parsed.success && parsed.data.kind === k) plans[k] = parsed.data
  }
  const s = legacy.current
  const current = session.safeParse(s?.kind === 'JJ' ? { ...s, lesson: s.label, steps: [] } : s)
  return { plans, current: current.success ? current.data : null }
}

export function original(k: Gym): Plan {
  return {
    kind: k,
    slots: programs[k].ids.map((id) => ({ base: id, id, sets: 3, value: catalog[id].value })),
    rest: k === 'C' ? [75] : [90, 90, 60],
    cardio: 'bike',
    minutes: k === 'C' ? 20 : 10,
  }
}
export const getPlan = (db: Data, k: Gym) => db.plans[k] ?? original(k)
export const warmups: Record<Gym, [string, number][]> = {
  A: [
    ['bike', 180],
    ['air', 10],
    ['hinge', 10],
    ['thorax', 8],
    ['bridge', 10],
  ],
  B: [
    ['bike', 210],
    ['hips', 45],
    ['arms', 90],
    ['spine', 90],
  ],
  C: [],
}
export const mobility: [string, number][] = [
  ['hips', 75],
  ['ankles', 75],
  ['arms', 150],
  ['spine', 150],
]
export const blocks = (k: Gym, i: number) =>
  k === 'C' ? String(i + 1) : `${'ABC'[Math.floor(i / 2)]}${(i % 2) + 1}`
export function stepsFor(p: Plan): Step[] {
  const { kind: k, slots } = p
  const steps: Step[] = []
  function single(phase: Step['phase'], id: string, value: number) {
    steps.push({ phase, id, base: id, value, set: 1, sets: 1, rest: 0 })
  }
  if (k === 'C') single('Cardio', p.cardio, p.minutes * 60)
  else for (const [id, value] of warmups[k]) single('Aquecimento', id, value)
  const width = k === 'C' ? slots.length : 2
  for (let i = 0; i < slots.length; i += width) {
    const block = slots.slice(i, i + width)
    const rounds = Math.max(...block.map((s) => s.sets))
    for (let set = 1; set <= rounds; set++) {
      for (const s of block) {
        if (s.sets >= set) steps.push({ ...s, set, phase: k === 'C' ? 'Circuito' : 'Força', rest: 0 })
      }
      if (i + width < slots.length || set < rounds) steps[steps.length - 1].rest = p.rest[i / width]
    }
  }
  if (k === 'C') for (const [id, value] of mobility) single('Mobilidade', id, value)
  else {
    single('Cardio', p.cardio, p.minutes * 60)
    single('Retorno à calma', 'cool', 300)
  }
  return steps
}
export function createSession(db: Data, k: Activity, day = ymd()): Session {
  return {
    kind: k,
    lesson: k === 'JJ' ? jjTitle(day) : undefined,
    steps: k === 'JJ' ? [] : stepsFor(getPlan(db, k)),
    started: Date.now(),
    paused: null,
    index: 0,
    timer: null,
    side: 'left',
  }
}
export const elapsed = (s: Session, now = Date.now()) =>
  Math.max(0, Math.floor(((s.paused ?? now) - s.started) / 1000))
export const remaining = (timer: Session['timer'], now = Date.now()) =>
  timer?.end ? Math.max(0, Math.ceil((timer.end - now) / 1000)) : (timer?.seconds ?? 0)
export function pause(s: Session, now = Date.now()): Session {
  if (s.paused !== null) return s
  return { ...s, paused: now }
}
export function resume(s: Session, now = Date.now()): Session {
  if (s.paused === null) return s
  const lag = now - s.paused
  return {
    ...s,
    started: s.started + lag,
    paused: null,
    timer: s.timer?.end ? { ...s.timer, end: s.timer.end + lag } : s.timer,
  }
}
// The same exercise can occur in a warm-up, a working block and cardio.
const samePosition = (a: Step, b: Step) => a.phase === b.phase && a.base === b.base
export function finishStep(s: Session, skip = false, now = Date.now()): Session | null {
  const item = s.steps[s.index]
  if (!item || s.timer?.mode === 'rest' || s.paused !== null) return s
  const ex = catalog[item.id]
  if (!skip && ex.timed && ex.unilateral && s.side === 'left') return { ...s, side: 'right', timer: null }
  const steps = skip ? s.steps.filter((t, i) => i <= s.index || !samePosition(t, item)) : s.steps
  if (s.index + 1 === steps.length) return null
  return {
    ...s,
    steps,
    index: s.index + 1,
    side: 'left',
    timer: !skip && item.rest ? { mode: 'rest', seconds: item.rest, end: now + item.rest * 1000 } : null,
  }
}
export function swap(s: Session, id: string): Session {
  const item = s.steps[s.index]
  if (!item || !choices(item.base).includes(id)) return s
  const steps = s.steps.map((t, i) =>
    i >= s.index && samePosition(t, item)
      ? { ...t, id, value: cardioIds.includes(id) ? t.value : catalog[id].value }
      : t,
  )
  return { ...s, steps, side: 'left', timer: null }
}
