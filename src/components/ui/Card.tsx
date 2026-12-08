import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

type CardProps<T extends ElementType> = {
  as?: T
  className?: string
  children: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>

/** A soft, rounded content card. */
function Card<T extends ElementType = 'section'>({ as, className, children, ...rest }: CardProps<T>) {
  const Tag: ElementType = as ?? 'section'
  return (
    <Tag className={className ? `card ${className}` : 'card'} {...rest}>
      {children}
    </Tag>
  )
}

export default Card
