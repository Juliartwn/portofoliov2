import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'alt' | 'outline' | 'lime'
type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
  className?: string
}

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined
  }

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string
  }

export type ButtonProps = ButtonAsButton | ButtonAsLink

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-on-dark border-2 border-ink shadow-btn-ink',
  alt: 'bg-sun text-ink border-2 border-ink shadow-btn-sun',
  outline: 'bg-paper text-ink border-2 border-ink shadow-btn-outline',
  lime: 'bg-lime text-ink border-2 border-ink shadow-btn-sun',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs min-h-9',
  md: 'px-5 py-3 text-sm min-h-11',
  lg: 'px-6 py-3.5 text-sm md:text-base min-h-12',
}

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-md font-sans font-bold uppercase tracking-wide leading-none whitespace-nowrap cursor-pointer select-none transition-[transform,box-shadow,background-color] duration-150 ease-out disabled:opacity-50 disabled:pointer-events-none'

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
  } = props

  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim()

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...linkProps } = rest as Omit<ButtonAsLink, keyof BaseProps>
    return (
      <a href={href} className={classes} {...linkProps}>
        {children}
      </a>
    )
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof BaseProps>
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  )
}
