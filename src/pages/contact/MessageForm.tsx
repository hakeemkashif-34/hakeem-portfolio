import { useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import { contact } from '../../content/contact'
import Card from '../../components/ui/Card'
import Icon from '../../components/ui/Icon'
import FormField from './FormField'
import { sendMessage, type SendResult } from './sendMessage'
import { validateAll, validateField, type FieldErrors, type MessageFields } from './validateMessage'

type Status = 'idle' | 'sending' | SendResult

const EMPTY: MessageFields = { name: '', email: '', message: '' }

/** Name, email and message, checked on blur and on submit, then sent through Web3Forms. */
function MessageForm() {
  const f = contact.form
  const [fields, setFields] = useState(EMPTY)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const botcheckRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const key = e.target.name as keyof MessageFields
    setFields((prev) => ({ ...prev, [key]: e.target.value }))
    // Once a field shows an error, clear it as soon as the value is fixed.
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: validateField(key, e.target.value) }))
  }

  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const key = e.target.name as keyof MessageFields
    // Don't complain about a field the visitor tabbed past without typing.
    if (!e.target.value) return
    setErrors((prev) => ({ ...prev, [key]: validateField(key, e.target.value) }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validateAll(fields)
    setErrors(found)
    const first = (Object.keys(found) as (keyof MessageFields)[])[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    const result = await sendMessage(fields, botcheckRef.current?.checked ?? false)
    setStatus(result)
    if (result === 'sent') setFields(EMPTY)
  }

  const message =
    status === 'sent' ? f.success : status === 'failed' ? f.failure : status === 'not-connected' ? f.notConnected : ''
  const sending = status === 'sending'

  return (
    <Card className="message-card" aria-labelledby="message-title">
      <h2 className="section-title" id="message-title">
        {f.title}
      </h2>
      <form ref={formRef} className="message-form" noValidate onSubmit={onSubmit}>
        <FormField id="contact-name" name="name" label={f.labels.name} placeholder={f.placeholders.name} value={fields.name} error={errors.name} autoComplete="name" onChange={onChange} onBlur={onBlur} />
        <FormField id="contact-email" name="email" type="email" label={f.labels.email} placeholder={f.placeholders.email} value={fields.email} error={errors.email} autoComplete="email" onChange={onChange} onBlur={onBlur} />
        <FormField id="contact-message" name="message" multiline label={f.labels.message} placeholder={f.placeholders.message} value={fields.message} error={errors.message} onChange={onChange} onBlur={onBlur} />
        {/* Honeypot: hidden from people, ticked by simple spam bots. Web3Forms drops those messages. */}
        <input ref={botcheckRef} type="checkbox" name="botcheck" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="submit" className="button button--primary button--block" disabled={sending}>
          <Icon name="send" />
          {sending ? f.sending : f.send}
        </button>
        <p className={`form-status${status === 'sent' ? ' form-status--ok' : message ? ' form-status--error' : ''}`} role="status" aria-live="polite">
          {message}
        </p>
      </form>
    </Card>
  )
}

export default MessageForm
