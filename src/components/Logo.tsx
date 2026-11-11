import darajaMark from '@/assets/daraja-mark.png'
import { cn } from '@/lib/utils'

const sizes = {
  sm: { mark: 'h-8', wordmark: 'text-base' },
  md: { mark: 'h-10', wordmark: 'text-lg' },
  lg: { mark: 'h-16', wordmark: 'text-2xl' },
} as const

interface LogoProps {
  size?: keyof typeof sizes
  withTagline?: boolean
  /** Override the default English tagline with a translated one. */
  tagline?: string
  className?: string
}

export function Logo({ size = 'md', withTagline = false, tagline, className }: LogoProps) {
  const s = sizes[size]
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <img src={darajaMark} alt="DARAJA logo" className={cn(s.mark, 'w-auto')} />
      <div className="text-left leading-none">
        <span
          className={cn(s.wordmark, 'block font-extrabold tracking-tight text-forest-green')}
        >
          DARAJA
        </span>
        {withTagline && (
          <span className="mt-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-terra-dark">
            {tagline ?? 'Bridging the gap to better oral health'}
          </span>
        )}
      </div>
    </div>
  )
}