/** An emoji before a heading, as real text at the heading's size. Hidden from screen readers so the heading reads as just its words. */
function HeadingIcon({ icon }: { icon: string }) {
  return (
    <span className="heading-icon" aria-hidden="true">
      {icon}
    </span>
  )
}

export default HeadingIcon
