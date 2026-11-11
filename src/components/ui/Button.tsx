import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/**
 * The DARAJA button.
 * Variants: primary | accent | secondary | ghost
 * Sizes:    sm | md | lg
 * Pass `asChild` to render a link or other element with button styling:
 *   <Button asChild><a href="/learn">Explore Oral Health</a></Button>
 */
const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-deep-teal text-white shadow-soft hover:bg-teal-dark hover:shadow-lift active:scale-[0.98]',
        accent:
          'bg-terra-dark text-white shadow-soft hover:bg-terra-deep hover:shadow-lift active:scale-[0.98]',
        secondary:
          'bg-white text-deep-teal ring-1 ring-inset ring-deep-teal/25 hover:bg-deep-teal/5 hover:ring-deep-teal/50 active:scale-[0.98]',
        ghost: 'text-deep-teal hover:bg-deep-teal/10',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-sm',
        lg: 'h-13 px-8 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }