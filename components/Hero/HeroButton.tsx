'use client'

import React, { ReactNode, ElementType } from 'react'

interface HeroButtonProps {
  href: string
  children: ReactNode
  Icon?: ElementType
  ariaLabel?: string
  primary?: boolean
}

const HeroButton: React.FC<HeroButtonProps> = ({ href, children, Icon, ariaLabel, primary }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={ariaLabel}
    className={`inline-flex items-center justify-center gap-2.5 h-12 px-3 rounded-lg border whitespace-nowrap text-[15px] leading-none font-semibold transition-colors duration-200 ${
      primary
        ? 'bg-steel-50 text-steel-800 border-steel-50 hover:bg-steel-200 hover:border-steel-200'
        : 'bg-transparent text-steel-100 border-steel-500 hover:bg-steel-700 hover:border-steel-400'
    }`}
  >
    {Icon && <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />}
    <span className="leading-none translate-y-px">{children}</span>
  </a>
)

export default HeroButton