import { useEffect } from 'react'
import { site } from '../content/site'

/** Sets the browser tab title, for example "Projects | Hakeem Kashif". */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.titleSuffix}` : site.homeTitle
  }, [title])
}
