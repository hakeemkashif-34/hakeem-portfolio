import { contact } from '../../content/contact'
import type { MessageFields } from './validateMessage'

export type SendResult = 'sent' | 'failed' | 'not-connected'

/** Sends the message through Web3Forms. Mail goes to the address the access key was made with. */
export async function sendMessage(fields: MessageFields, botcheck: boolean): Promise<SendResult> {
  const { accessKey, endpoint, subject } = contact.form
  if (!accessKey) return 'not-connected'
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: fields.name.trim(),
        name: fields.name.trim(),
        email: fields.email.trim(),
        message: fields.message.trim(),
        botcheck,
      }),
    })
    const data: { success?: boolean } = await response.json().catch(() => ({}))
    return response.ok && data.success !== false ? 'sent' : 'failed'
  } catch {
    return 'failed'
  }
}
