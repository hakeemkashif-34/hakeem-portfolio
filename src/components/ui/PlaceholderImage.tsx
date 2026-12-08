/**
 * A real image when a path is given, otherwise a soft block in the accent colour with the first letter.
 * `shape` picks a logo tile, a wide preview, or a round photo.
 */
function PlaceholderImage({
  src,
  name,
  alt = '',
  shape,
  text,
  fill = false,
}: {
  src?: string
  name: string
  alt?: string
  shape: 'logo' | 'preview' | 'photo'
  /** Letters to show instead of the first letter of the name. */
  text?: string
  /** A photo that fills the logo tile edge to edge (cropped), instead of a logo shown whole. */
  fill?: boolean
}) {
  const className = `placeholder-image placeholder-image--${shape}${fill ? ' placeholder-image--fill' : ''}`
  if (src) return <img className={className} src={src} alt={alt} loading="lazy" />
  return (
    <div className={`${className} placeholder-image--empty`} aria-hidden="true">
      <span>{text ?? name.trim().charAt(0).toUpperCase()}</span>
    </div>
  )
}

export default PlaceholderImage
