import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  title: string
  lede?: ReactNode
  align?: 'left' | 'center'
  id?: string
}

export function SectionHeading({ title, lede, align = 'left', id }: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'

  return (
    <div className={`flex flex-col gap-4 ${alignClass} max-w-2xl`}>
      <Reveal>
        <h2 id={id} className="text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.15] tracking-[-0.01em] text-ink">
          {title}
        </h2>
      </Reveal>
      {lede ? (
        <Reveal delay={0.08}>
          <p className="text-[1.0625rem] leading-relaxed text-muted">{lede}</p>
        </Reveal>
      ) : null}
    </div>
  )
}
