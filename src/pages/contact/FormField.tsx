import type { ChangeEvent, FocusEvent } from 'react'

type FormFieldProps = {
  id: string
  name: string
  label: string
  placeholder: string
  value: string
  error?: string
  type?: 'text' | 'email'
  multiline?: boolean
  autoComplete?: string
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onBlur: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

/** A labelled input or text area, with its error message linked for screen readers. */
function FormField({ id, label, error, multiline, type = 'text', ...input }: FormFieldProps) {
  const errorId = `${id}-error`
  const shared = {
    id,
    className: `field__input${error ? ' field__input--error' : ''}`,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    required: true,
    ...input,
  }
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {multiline ? <textarea rows={6} {...shared} /> : <input type={type} {...shared} />}
      {error && (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
