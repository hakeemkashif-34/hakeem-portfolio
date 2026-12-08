import { Fragment } from 'react'
import type { RichText as RichTextValue } from '../../content/types'

/** Shows text where **word** is bold. Builds real elements, never raw HTML. */
function RichText({ text }: { text: RichTextValue }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))}
    </>
  )
}

export default RichText
