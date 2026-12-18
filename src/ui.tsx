import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowLeft, Minus, Plus, X } from 'lucide-react'

export function Modal({
  title,
  close,
  children,
  wide = false,
}: {
  title: string
  close: () => void
  children: ReactNode
  wide?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={wide ? 'wide' : ''}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="sheet">
        <header className="row between">
          <h2>{title}</h2>
          <button className="icon" aria-label="Fechar" onClick={close}>
            <X />
          </button>
        </header>
        <div className="stack">{children}</div>
      </div>
    </dialog>
  )
}
export function PageTitle({ title, sub, back }: { title: string; sub?: string; back?: () => void }) {
  return (
    <div className="page-title row">
      {back && (
        <button className="icon" aria-label="Voltar" onClick={back}>
          <ArrowLeft />
        </button>
      )}
      <div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </div>
  )
}
export function Confirm({
  title,
  text,
  close,
  yes,
  button = 'Confirmar',
}: {
  title: string
  text: string
  close: () => void
  yes: () => void
  button?: string
}) {
  return (
    <Modal title={title} close={close}>
      <p>{text}</p>
      <div className="row">
        <button className="btn secondary flex-1" onClick={close}>
          Cancelar
        </button>
        <button className="btn danger flex-1" onClick={yes}>
          {button}
        </button>
      </div>
    </Modal>
  )
}
export function NumberField({
  label,
  value,
  min = 1,
  max,
  set,
  step = 1,
}: {
  label: string
  value: number
  min?: number
  max: number
  set: (n: number) => void
  step?: number
}) {
  return (
    <label className="num">
      {label}
      <span className="counter">
        <button
          type="button"
          aria-label={`Reduzir ${label}`}
          disabled={value <= min}
          onClick={() => set(Math.max(min, value - step))}
        >
          <Minus size={16} />
        </button>
        <input
          aria-label={label}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value || ''}
          placeholder="0"
          onFocus={(e) => e.target.select()}
          onChange={(e) => set(Math.min(max, Math.max(0, Math.floor(+e.target.value))))}
          onBlur={() => {
            if (value < min) set(min)
          }}
        />
        <button
          type="button"
          aria-label={`Aumentar ${label}`}
          disabled={value >= max}
          onClick={() => set(Math.min(max, value + step))}
        >
          <Plus size={16} />
        </button>
      </span>
    </label>
  )
}
