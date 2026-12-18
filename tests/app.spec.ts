import { test, expect, type Page } from '@playwright/test'
import { createSession, original, pause } from '../src/domain.ts'

const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const click = (p: Page, name: string) => button(p, name).click()
async function open(p: Page, hash = 'semana') {
  await p.goto('./#' + hash)
  await p.locator('main').waitFor()
}
async function begin(p: Page, name: string) {
  await open(p, `treino/${name}`)
  await click(p, 'Iniciar treino')
  await expect(p.locator('.session')).toBeVisible()
}
async function complete(p: Page) {
  for (let n = 0; n < 50; n++) {
    const action = p.locator('.main-action, .rest .btn.w-full').first()
    const last = (await action.innerText()) === 'Concluir treino'
    await action.click()
    if (last) break
  }
  await expect(p.locator('.schedule')).toBeVisible()
}
async function localData(p: Page) {
  return p.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const req = indexedDB.open('bjj-training')
        req.onsuccess = () => {
          const read = req.result.transaction('state').objectStore('state').getAll()
          read.onsuccess = () => {
            req.result.close()
            resolve(read.result)
          }
          read.onerror = () => reject(read.error)
        }
        req.onerror = () => reject(req.error)
      }),
  )
}

test.beforeEach(({ page }) => {
  page.on('pageerror', (err) => {
    throw err
  })
})

for (const width of [360, 390, 430, 1280]) {
  test(`three training tabs, editor and exercise details fit ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    for (const [hash, text] of [
      ['semana', 'Semana'],
      ['treinos', 'Treino A · Força geral'],
      ['treino/C', 'Circuito funcional'],
      ['exercicios', 'Goblet Squat'],
    ]) {
      await open(page, hash)
      await expect(page.locator('main').getByText(text, { exact: true }).first()).toBeVisible()
      await expect(page.locator('nav a')).toHaveText(['Semana', 'Treinos', 'Exercícios'])
      if (hash === 'treino/C') await click(page, 'Editar')
      if (hash === 'exercicios') {
        await page.getByText('Goblet Squat', { exact: true }).first().click()
        const dialog = page.getByRole('dialog')
        await expect(dialog).toContainText('Posição inicial')
        await expect(dialog).not.toContainText('Histórico')
        expect(await dialog.evaluate((el) => el.clientWidth === el.scrollWidth)).toBe(true)
        await click(page, 'Fechar')
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
  })
}

test('removed pages fall back to the schedule and Sunday has no logging or session actions', async ({
  page,
}) => {
  for (const path of ['evolucao/consistencia', 'perfil', 'favoritos', 'inicio']) {
    await open(page, path)
    await expect(page.locator('.day')).toHaveCount(7)
    await expect(page.locator('nav [aria-current]')).toHaveText('Semana')
  }
  await click(page, 'Semana seguinte')
  await page.locator('.day').last().click()
  await expect(page.locator('h1')).toHaveText('Descanso')
  await expect(button(page, 'Iniciar treino')).toHaveCount(0)
  await click(page, 'Hoje')
  await expect(page.locator('.day[aria-pressed=true]')).toHaveAttribute('aria-current', 'date')
})

test('A works offline with temporary replacement, rest adjustment, pause and immediate reload', async ({
  page,
  baseURL,
}) => {
  await open(page)
  const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope)
  expect(scope).toBe(baseURL)
  await page.context().setOffline(true)
  await page.reload()
  await expect(page.locator('.brand img')).not.toHaveJSProperty('naturalWidth', 0)
  await expect(page.locator('.hero-image')).not.toHaveJSProperty('naturalWidth', 0)
  await begin(page, 'A')
  for (let i = 0; i < 5; i++) await click(page, 'Concluir etapa')
  await click(page, 'Ver técnica')
  await page.getByRole('dialog').getByText('Substituir exercício').click()
  await button(page, 'Usar').first().click()
  await expect(page.locator('h1')).toHaveText('Box Squat com halter')
  await expect(page.locator('.session .demo')).not.toHaveJSProperty('naturalWidth', 0)
  await click(page, 'Concluir série')
  await expect(page.locator('h1')).toContainText('Remada unilateral')
  await expect(page.getByText('10 rep. por lado')).toBeVisible()
  await click(page, 'Concluir série')
  await expect(page.getByRole('timer')).toHaveText(/01:(29|30)/)
  await click(page, 'Pausar')
  const first = await page.getByRole('timer').innerText()
  await click(page, '+15 s')
  await expect(page.getByRole('timer')).toHaveText(/01:(44|45)/)
  await click(page, '−15 s')
  await expect(page.getByRole('timer')).toHaveText(first)
  await click(page, 'Retomar')
  await click(page, 'Pausar e sair')
  await page.reload()
  await page.locator('.resume').click()
  await click(page, 'Terminar descanso')
  await expect(page.locator('h1')).toHaveText('Box Squat com halter')
  await complete(page)
  await page.reload()
  await expect(page.locator('.schedule')).toBeVisible()
  expect(await localData(page)).toEqual([{ plans: {}, current: null }])
  await open(page, 'treino/A')
  await expect(page.getByText('A1 · Goblet Squat')).toBeVisible()
})

for (const k of ['B', 'C']) {
  test(`finish ${k} with timers, without a summary or stored results`, async ({ page }) => {
    await begin(page, k)
    await click(page, 'Iniciar tempo')
    await click(page, 'Pausar')
    await click(page, 'Retomar')
    await complete(page)
    expect(await localData(page)).toEqual([{ plans: {}, current: null }])
    await expect(page.locator('.resume')).toHaveCount(0)
  })
}

test('exercise, automatic rest and cardio intervals advance with the clock', async ({ page }) => {
  await page.clock.install()
  await begin(page, 'A')
  await click(page, 'Iniciar tempo')
  await page.clock.fastForward(181000)
  await expect(page.getByRole('timer')).toHaveText('00:00')
  for (let i = 0; i < 5; i++) await click(page, 'Concluir etapa')
  await click(page, 'Concluir série')
  await click(page, 'Concluir série')
  await expect(page.getByRole('heading', { name: 'Descanso' })).toBeVisible()
  await page.clock.fastForward(91000)
  await expect(page.getByText('Série 2 de 3')).toBeVisible()
  for (let i = 0; i < 6; i++) await click(page, 'Saltar exercício')
  await expect(page.getByText(/Ciclo 1\/5 · Moderado/)).toBeVisible()
  await click(page, 'Iniciar tempo')
  await page.clock.fastForward(61000)
  await expect(page.getByText(/Ciclo 1\/5 · Leve/)).toBeVisible()
  await click(page, 'Terminar treino')
  await click(page, 'Cancelar')
  await expect(page.getByText(/Ciclo 1\/5 · Leve/)).toBeVisible()
  await click(page, 'Terminar treino')
  await click(page, 'Terminar')
  await expect(page.locator('.schedule')).toBeVisible()
  expect(await localData(page)).toEqual([{ plans: {}, current: null }])
})

test('BJJ timer uses the selected class and excludes a pause across a reload', async ({ page }) => {
  await page.clock.install()
  await open(page)
  await page.locator('.day').nth(3).click()
  await click(page, 'Iniciar treino')
  await expect(page.locator('h1')).toHaveText('Kimono duplo')
  await page.clock.fastForward(90000)
  await click(page, 'Pausar sessão')
  await page.clock.fastForward(3600000)
  await page.reload()
  await click(page, 'Retomar treino')
  await expect(page.getByRole('timer')).toHaveText(/01:3[01]/)
  await click(page, 'Concluir treino')
  await expect(page.locator('.schedule')).toBeVisible()
  expect(await localData(page)).toEqual([{ plans: {}, current: null }])
})

test('English search, filters, library substitution and plan settings persist independently of sessions', async ({
  page,
}) => {
  await open(page, 'exercicios')
  await page.getByRole('searchbox').fill('Single-Arm Cable Row')
  await click(page, 'Filtros')
  await page.getByLabel('Equipamento').selectOption('Polia')
  await click(page, 'Unilateral')
  await expect(page.locator('article')).toHaveCount(1)
  await page.locator('article button').click()
  await click(page, 'Substituir exercício')
  await page.getByRole('button', { name: /Usar / }).click()
  await open(page, 'treino/A')
  await click(page, 'Editar')
  await button(page, 'Aumentar Repetições').first().click()
  await button(page, 'Reduzir Séries').first().click()
  await button(page, 'Reduzir Descanso (s)').first().click()
  await click(page, 'Substituir Dead Bug')
  await button(page, 'Usar').first().click()
  await page.reload()
  await expect(page.getByText('C2 · Prancha frontal')).toBeVisible()
  await expect(page.getByText('2 × 11 rep.')).toBeVisible()
  await expect(page.getByText('Descanso · 75 s')).toBeVisible()
  await click(page, 'Iniciar treino')
  for (let i = 0; i < 5; i++) await click(page, 'Concluir etapa')
  await expect(page.getByText('Série 1 de 2')).toBeVisible()
  await expect(page.getByText('11 rep.')).toBeVisible()
  await click(page, 'Concluir série')
  await expect(page.locator('h1')).toContainText('polia')
  await click(page, 'Pausar sessão')
  await click(page, 'Terminar sessão')
  await open(page, 'treino/A')
  await click(page, 'Restaurar original')
  await click(page, 'Confirmar')
  await expect(page.getByText('C2 · Dead Bug')).toBeVisible()
  await page.reload()
  expect(await localData(page)).toEqual([{ plans: {}, current: null }])
})

test('upgrading v1 erases personal records, including pending fields, preserving active adjustments and paused session', async ({
  page,
}) => {
  await page.goto('./anatomia.txt')
  const plan = original('C')
  plan.minutes = 24
  const paused = pause(createSession({ plans: {}, current: null }, 'A'))
  paused.index = 5
  await page.evaluate(
    ({ plan, paused }) =>
      new Promise<void>((resolve, reject) => {
        const req = indexedDB.open('bjj-training', 1)
        req.onupgradeneeded = () => {
          req.result.createObjectStore('state').put(
            {
              name: 'private',
              profile: { belt: 'private' },
              history: [{ note: 'private' }],
              checks: [{}],
              favorites: ['box'],
              versions: [{ id: 'one', name: 'private', plan: { ...plan, note: 'private' } }],
              weights: [{ weight: 97 }],
              selected: {},
              current: null,
            },
            'profile',
          )
        }
        req.onsuccess = () => {
          req.result.close()
          localStorage.setItem(
            'bjj-training:pending',
            JSON.stringify({
              selected: { C: 'one' },
              name: 'private',
              current: { ...paused, id: 'private', note: 'private', results: [{}], rpe: 7 },
            }),
          )
          resolve()
        }
        req.onerror = () => reject(req.error)
      }),
    { plan, paused },
  )
  await open(page)
  expect(await localData(page)).toEqual([{ plans: { C: plan }, current: paused }])
  expect(await page.evaluate(() => localStorage.getItem('bjj-training:pending'))).toBeNull()
  await page.reload()
  await page.locator('.resume').click()
  await expect(page.locator('h1')).toHaveText('Goblet Squat')
  await click(page, 'Terminar treino')
  await click(page, 'Terminar')
  await expect(page.locator('.schedule')).toBeVisible()
  expect(await localData(page)).toEqual([{ plans: { C: plan }, current: null }])
})
