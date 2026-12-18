import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { migrateTraining, schema, type Data } from './domain'

interface Repository {
  load(): Promise<Data>
  save(data: Data): Promise<void>
}
const legacyKey = 'bjj-training:pending'
const pendingKey = 'bjj-training:training-pending'
function readPending(key: string) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

class Local implements Repository {
  db: Promise<IDBDatabase>
  constructor(blocked: () => void) {
    this.db = new Promise((resolve, reject) => {
      const request = indexedDB.open('bjj-training', 2)
      request.onblocked = blocked
      request.onupgradeneeded = (event) => {
        const store =
          event.oldVersion === 0
            ? request.result.createObjectStore('state')
            : request.transaction!.objectStore('state')
        // A failed upgrade rolls back both the write and the deletion.
        const old = store.get('profile')
        old.onsuccess = () => {
          const training = migrateTraining({ ...old.result, ...readPending(legacyKey) })
          store.put(training, 'training')
          store.delete('profile')
        }
      }
      request.onsuccess = () => {
        request.result.onversionchange = () => request.result.close()
        resolve(request.result)
      }
      request.onerror = () => reject(request.error)
    })
  }
  async load() {
    const db = await this.db
    try {
      localStorage.removeItem(legacyKey)
    } catch {
      // Storage may be disabled. Retry cleanup on the next launch.
    }
    const saved = await new Promise<unknown>((resolve, reject) => {
      const req = db.transaction('state').objectStore('state').get('training')
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
    const pending = schema.safeParse(readPending(pendingKey))
    if (!pending.success) return schema.parse(saved)
    await this.save(pending.data)
    return pending.data
  }
  async save(data: Data) {
    // A refresh can interrupt a write, including the final session removal.
    const raw = JSON.stringify(data)
    try {
      localStorage.setItem(pendingKey, raw)
    } catch {
      // Storage policies or quota may permit only IndexedDB.
      try {
        localStorage.removeItem(pendingKey)
      } catch {
        /* blocked */
      }
    }
    const db = await this.db
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('state', 'readwrite')
      tx.objectStore('state').put(data, 'training')
      tx.oncomplete = () => resolve()
      tx.onabort = () => reject(tx.error)
      tx.commit?.()
    })
    try {
      if (localStorage.getItem(pendingKey) === raw) localStorage.removeItem(pendingKey)
    } catch {
      /* blocked */
    }
  }
}
type Update = Partial<Data>
type Store = { db: Data; update: (change: Update) => void; notify: (msg: string) => void }
const Context = createContext<Store | null>(null)
export const useStore = () => useContext(Context)!
export function Provider({ children }: { children: ReactNode }) {
  const [db, set] = useState<Data>()
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')
  const timeout = useRef(0)
  const latest = useRef<Data>(undefined)
  const repo = useRef<Repository>(undefined)
  function notify(s: string) {
    setMsg(s)
    clearTimeout(timeout.current)
    timeout.current = window.setTimeout(() => setMsg(''), 3000)
  }
  function update(change: Update) {
    const next = { ...latest.current!, ...change }
    latest.current = next
    set(next)
    repo
      .current!.save(next)
      .then(() => setError(''))
      .catch(() =>
        setError('Não foi possível guardar o treino. Verifica o espaço disponível no dispositivo.'),
      )
  }
  useEffect(() => {
    repo.current = new Local(() =>
      setError('Fecha os outros separadores da aplicação para concluir a atualização.'),
    )
    repo.current
      .load()
      .then((saved) => {
        latest.current = saved
        setError('')
        set(saved)
      })
      .catch(() =>
        setError(
          'Não foi possível abrir os dados locais. Verifica as permissões de armazenamento e volta a tentar.',
        ),
      )
  }, [])
  if (!db)
    return (
      <div className="p-6 text-white">
        {error || 'A abrir o plano…'}
        {error && (
          <button className="btn" onClick={() => location.reload()}>
            Tentar novamente
          </button>
        )}
      </div>
    )
  return (
    <Context.Provider value={{ db, update, notify }}>
      <div className="app">
        {error && (
          <div role="alert" className="warning">
            {error}
          </div>
        )}
        {children}
        {msg && (
          <div className="toast" role="status">
            {msg}
          </div>
        )}
      </div>
    </Context.Provider>
  )
}
