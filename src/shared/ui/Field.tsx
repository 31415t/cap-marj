import { useId } from 'react'
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react'

type CommonProps = {
  label: string
  help?: string
  error?: string
  className?: string
}

type InputProps = CommonProps & InputHTMLAttributes<HTMLInputElement> & { as?: 'input' }
type TextareaProps = CommonProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { as: 'textarea' }
type SelectProps = CommonProps & SelectHTMLAttributes<HTMLSelectElement> & {
  as: 'select'
  children: ReactNode
}

export type FieldProps = InputProps | TextareaProps | SelectProps

export function Field(props: FieldProps) {
  const reactId = useId()
  const { label, help, error, className = '' } = props
  const id = props.id ?? reactId
  const helpId = help ? `${id}-help` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined
  const baseControlCls =
    'w-full h-12 px-3 rounded-[var(--rayon-controle)] border bg-papier text-encre ' +
    (error ? 'border-erreur' : 'border-[var(--bordure-champ)]') +
    ' focus:outline-none focus:ring-2 focus:ring-marine focus:border-marine'

  const messages = (
    <>
      {help && !error && (
        <p id={helpId} className="text-petit text-encre-douce">{help}</p>
      )}
      {error && (
        <p id={errorId} className="text-petit text-erreur" role="alert">{error}</p>
      )}
    </>
  )

  if (props.as === 'textarea') {
    // Les propriétés de présentation sont retirées avant de transmettre les attributs natifs.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { label: _, help: __, error: ___, className: ____, as: _____, id: ______, ...rest } = props
    return (
      <div className={`space-y-1 ${className}`}>
        <label htmlFor={id} className="block text-petit font-semibold text-encre">{label}</label>
        <textarea
          id={id}
          className={`${baseControlCls} h-auto min-h-32 py-3`}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
        {messages}
      </div>
    )
  }

  if (props.as === 'select') {
    // Les propriétés de présentation sont retirées avant de transmettre les attributs natifs.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { label: _, help: __, error: ___, className: ____, as: _____, id: ______, children, ...rest } = props
    return (
      <div className={`space-y-1 ${className}`}>
        <label htmlFor={id} className="block text-petit font-semibold text-encre">{label}</label>
        <select
          id={id}
          className={baseControlCls}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...(rest as SelectHTMLAttributes<HTMLSelectElement>)}
        >
          {children}
        </select>
        {messages}
      </div>
    )
  }

  // Les propriétés de présentation sont retirées avant de transmettre les attributs natifs.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { label: _, help: __, error: ___, className: ____, as: _____, id: ______, ...rest } = props
  return (
    <div className={`space-y-1 ${className}`}>
      <label htmlFor={id} className="block text-petit font-semibold text-encre">{label}</label>
      <input
        id={id}
        className={baseControlCls}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...(rest as InputHTMLAttributes<HTMLInputElement>)}
      />
      {messages}
    </div>
  )
}