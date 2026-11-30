import Asterisk from 'lucide-react/dist/esm/icons/asterisk.mjs'
import type { ReactNode } from 'react'

const TitleIcon = Asterisk

export interface SectionTitleProps {
  level: 1 | 2
  children: ReactNode
  className?: string
}

export function SectionTitle({ level, children, className = '' }: SectionTitleProps) {
  const Tag = level === 1 ? 'h1' : 'h2'

  return (
    <Tag
      className={`group flex items-baseline gap-2 font-titre text-encre ${
        level === 1 ? 'text-h1' : 'text-h2'
      } ${className}`}
    >
      <TitleIcon
        aria-hidden="true"
        className="shrink-0 text-vert-cap transition-transform duration-200 group-hover:rotate-45"
        size={level === 1 ? 28 : 22}
        strokeWidth={1.5}
      />
      <span>{children}</span>
    </Tag>
  )
}
