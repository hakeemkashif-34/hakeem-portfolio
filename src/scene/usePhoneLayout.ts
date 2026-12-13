import { useEffect, useState } from 'react'

/** Screens under 768px wide get the phone layout of the home scene. */
export const PHONE_QUERY = '(max-width: 767.98px)'

/** True while the window is phone-sized. Updates when the window is resized or the phone is turned. */
export function usePhoneLayout(): boolean {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE_QUERY).matches)
  useEffect(() => {
    const query = window.matchMedia(PHONE_QUERY)
    const onChange = () => setPhone(query.matches)
    onChange()
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])
  return phone
}
