import type { HTMLAttributes, ReactNode } from 'react'

type CardTone = 'paper' | 'forest' | 'ink' | 'lime'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  tone?: CardTone
  shadow?: 'card' | 'panel' | 'primary' | 'none'
  padding?: 'sm' | 'md' | 'none'
}

const toneClasses: Record<CardTone, string> = {
  paper: 'bg-paper text-ink border-2 border-ink',
  forest: 'bg-forest text-on-dark border-2 border-ink',
  ink: 'bg-ink text-on-dark border-2 border-ink',
  lime: 'bg-lime text-ink border-2 border-ink',
}

const shadowClasses: Record<NonNullable<CardProps['shadow']>, string> = {
  card: 'shadow-card',
  panel: 'shadow-panel',
  primary: 'shadow-panel-primary',
  none: '',
}

const padClasses: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-5',
  md: 'p-6 md:p-8',
}

export function Card({
  children,
  tone = 'paper',
  shadow = 'card',
  padding = 'md',
  className = '',
  ...rest
}: CardProps) {
  return (
    <div
      className={`rounded-lg ${toneClasses[tone]} ${shadowClasses[shadow]} ${padClasses[padding]} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  )
}
