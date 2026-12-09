import { contact } from '../../content/contact'

export type MessageFields = { name: string; email: string; message: string }
export type FieldErrors = Partial<Record<keyof MessageFields, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Returns the error for one field, or undefined if it's fine. */
export function validateField(field: keyof MessageFields, value: string): string | undefined {
  const e = contact.form.errors
  const v = value.trim()
  if (field === 'name') return v ? undefined : e.nameRequired
  if (field === 'email') return !v ? e.emailRequired : EMAIL.test(v) ? undefined : e.emailInvalid
  if (!v) return e.messageRequired
  return v.length < contact.form.minMessageLength ? e.messageShort : undefined
}

export function validateAll(fields: MessageFields): FieldErrors {
  const errors: FieldErrors = {}
  for (const key of Object.keys(fields) as (keyof MessageFields)[]) {
    const error = validateField(key, fields[key])
    if (error) errors[key] = error
  }
  return errors
}
