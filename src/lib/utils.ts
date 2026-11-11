import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merges Tailwind class lists intelligently.
// Example: cn('px-4 text-sm', condition && 'px-6') -> 'text-sm px-6'
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}