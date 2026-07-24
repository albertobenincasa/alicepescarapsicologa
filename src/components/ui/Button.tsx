import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-9 py-4 text-[0.95rem] font-medium transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] disabled:opacity-50 disabled:pointer-events-none'

const variants = {
  primary: 'bg-terracotta text-white hover:bg-terracotta-hover hover:-translate-y-0.5 active:translate-y-0',
  ghost: 'border border-ink/20 text-ink hover:border-ink/40 hover:bg-ink/[0.03]',
  onImage: 'border border-white/70 text-white hover:bg-white/10 hover:-translate-y-0.5',
}

type CommonProps = {
  variant?: keyof typeof variants
  children: ReactNode
  className?: string
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type ButtonProps = ButtonAsButton | ButtonAsLink

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorProps } = props as ButtonAsLink
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    )
  }

  const buttonProps = props as ButtonAsButton
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
