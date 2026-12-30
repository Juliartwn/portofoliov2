import type { ReactNode } from 'react'

export type TagVariant = 'lime' | 'primary' | 'teal' | 'sun' | 'coral' | 'ink' | 'paper'

interface TagProps {
  variant?: TagVariant
  children: ReactNode
  className?: string
}

const variantClasses: Record<TagVariant, string> = {
  lime: 'bg-lime text-ink border-2 border-ink',
  primary: 'bg-primary text-ink border-2 border-ink',
  teal: 'bg-teal text-ink border-2 border-ink',
  sun: 'bg-sun text-ink border-2 border-ink',
  coral: 'bg-coral text-ink border-2 border-ink',
  ink: 'bg-ink text-on-dark border-2 border-ink',
  paper: 'bg-paper text-ink border-2 border-ink',
}

export function Tag({ variant = 'lime', children, className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-xs font-bold leading-none whitespace-nowrap ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  )
}
