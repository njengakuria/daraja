import { EMERGENCY_NUMBERS } from '@/lib/safety'

export const site = {
  founderName: 'Antonio Maxwell',
  founderRole: 'Founder',
  phoneDisplay: '+254 725 149 010',
  phoneTel: '+254725149010',
  whatsappNumber: '254725149010',
  lastUpdated: '2 December 2026',
  legalReviewed: false,
  emergencyNumbers: EMERGENCY_NUMBERS,
  // TODO(owner): Resolve Gemini API age terms before launch. This product is designed for users under 18.
} as const
