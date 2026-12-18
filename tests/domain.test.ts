import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { catalog, choices, options } from '../src/catalog.ts'
import {
  createSession,
  elapsed,
  finishStep,
  gymKeys,
  jjTitle,
  migrateTraining,
  monday,
  offset,
  original,
  pause,
  planned,
  programs,
  remaining,
  resume,
  schema,
  stepsFor,
  swap,
  type Data,
  type Session,
} from '../src/domain.ts'

const empty: Data = { plans: {}, current: null }

test('all 17 slots offer three alternatives and all exercise media work offline', () => {
  assert.equal(Object.keys(options).length, 17)
  assert.equal(Object.keys(catalog).length, 77)
  for (const k of gymKeys)
    for (const id of programs[k].ids) {
      assert.equal(new Set(choices(id)).size, 4)
      for (const choice of choices(id)) assert.ok(catalog[choice]?.move)
    }
  for (const ex of Object.values(catalog)) {
    if (ex.image) assert.ok(existsSync(`public/media/${ex.image}.webp`), ex.image)
    assert.ok(ex.care && ex.breath && ex.bjj && ex.setup && ex.target && ex.english)
  }
})

test('weekly schedule wraps across years and keeps each class type', () => {
  const first = monday('2027-01-03')
  assert.equal(first, '2026-12-28')
  const days = Array.from({ length: 7 }, (_, i) => offset(first, i))
  assert.deepEqual(days.map(planned), ['A', 'JJ', 'B', 'JJ', 'C', 'JJ', 'D'])
  assert.deepEqual(days.filter((d) => planned(d) === 'JJ').map(jjTitle), [
    'No-Gi + Kimono',
    'Kimono duplo',
    'Treino livre',
  ])
})

test('original workouts have three rounds without any progression cap', () => {
  for (const k of ['A', 'B'] as const) {
    const work = stepsFor(original(k)).filter((s) => s.phase === 'Força')
    assert.deepEqual(
      work.slice(0, 6).map((s) => s.id),
      Array(3).fill(programs[k].ids.slice(0, 2)).flat(),
    )
    assert.deepEqual(
      work.map((s) => s.rest),
      [0, 90, 0, 90, 0, 90, 0, 90, 0, 90, 0, 90, 0, 60, 0, 60, 0, 0],
    )
  }
  const c = stepsFor(original('C'))
  assert.equal(c[0].phase, 'Cardio')
  assert.equal(c.filter((s) => s.phase === 'Circuito').length, 15)
  assert.deepEqual(
    c.filter((s) => s.rest).map((s) => s.rest),
    [75, 75],
  )
  assert.equal(
    c
      .filter((s) => s.phase === 'Mobilidade')
      .reduce((n, s) => n + s.value * (catalog[s.id].unilateral ? 2 : 1), 0),
    600,
  )
})

test('customized durations, sets and rest reach the live steps', () => {
  const plan = original('C')
  plan.slots[0].sets = 1
  plan.slots[4].value = 37
  plan.cardio = 'erg'
  plan.minutes = 23
  plan.rest = [0]
  const { steps } = createSession({ ...empty, plans: { C: plan } }, 'C')
  assert.equal(steps[0].value, 23 * 60)
  assert.equal(steps[0].id, 'erg')
  assert.equal(steps.filter((t) => t.id === 'sit').length, 1)
  assert.equal(steps.find((t) => t.id === 'plank')?.value, 37)
  assert.ok(steps.every((t) => !t.rest))
})

function at(s: Session, id: string, set = 1): Session {
  const index = s.steps.findIndex((t) => t.id === id && t.set === set)
  assert.ok(index >= 0)
  return { ...s, index }
}
test('swaps and skips affect remaining rounds of a single position; timed sides advance separately', () => {
  const s = at(createSession(empty, 'B'), 'suit', 2)
  const changed = swap(s, 'lateral')
  assert.deepEqual(
    changed.steps.filter((t) => t.base === 'suit').map((t) => t.id),
    ['suit', 'lateral', 'lateral'],
  )
  assert.equal(s.steps[s.index].id, 'suit')
  const right = finishStep(changed)!
  assert.equal(right.index, changed.index)
  assert.equal(right.side, 'right')
  const next = finishStep(right)!
  assert.equal(next.index, changed.index + 1)
  assert.equal(next.side, 'left')
  const skipped = finishStep(s, true)!
  assert.equal(skipped.steps.filter((t) => t.id === 'suit').length, 2)
  const a = createSession(empty, 'A')
  const walking = swap(a, 'walk')
  assert.equal(walking.steps[0].value, 180)
  assert.equal(walking.steps.at(-2)?.id, 'bike')
  assert.equal(finishStep(a, true)?.steps.at(-2)?.id, 'bike')
  assert.equal(finishStep(at(a, 'cool')), null)
})

test('pause and resume preserve elapsed and rest times even after a long interruption', () => {
  const first = at(createSession(empty, 'A'), 'goblet')
  const next = finishStep({ ...first, started: 1000 })!
  const s = finishStep(next, false, 31000)!
  assert.equal(remaining(s.timer, 41000), 80)
  const p = pause(s, 41000)
  const r = resume(p, 9041000)
  assert.equal(remaining(r.timer, 9041000), 80)
  assert.equal(elapsed(r, 9041000), 40)
  assert.equal(remaining(r.timer, 9241000), 0)
  assert.equal(finishStep(r), r)
})

test('migration allows only active settings and resumable training fields', () => {
  const plan = original('A')
  plan.slots[0].value = 17
  const session = at(createSession(empty, 'B'), 'suit')
  const result = migrateTraining({
    name: 'private',
    profile: { belt: 'private' },
    history: [{}],
    checks: [{}],
    weights: [{}],
    favorites: ['box'],
    selected: { A: 'active' },
    versions: [
      { id: 'active', name: 'private', plan: { ...plan, note: 'private' } },
      { id: 'other', name: 'private', plan: original('C') },
    ],
    current: {
      ...session,
      id: 'private',
      date: 'private',
      label: 'private',
      target: 'private',
      results: [{}],
      note: 'private',
      draft: ['10', '12'],
      rpe: 6,
      steps: session.steps.map((t) => ({ ...t, code: 'private', cue: 'private' })),
    },
  })
  assert.deepEqual(result, { plans: { A: plan }, current: session })
  assert.ok(schema.safeParse(result).success)
  assert.deepEqual(migrateTraining({ current: { ...session, index: session.steps.length } }), empty)
  assert.deepEqual(migrateTraining({ versions: [{ id: 'bad', plan: {} }], selected: { A: 'bad' } }), empty)
})

test('legacy BJJ session keeps its timer and class without previous personal fields', () => {
  const jj = pause(createSession(empty, 'JJ', '2026-12-17'))
  const legacy = {
    ...jj,
    label: jj.lesson,
    steps: [{ phase: 'Jiu-jitsu' }],
    note: 'private',
    lesson: undefined,
  }
  assert.deepEqual(migrateTraining({ current: legacy }).current, jj)
})
