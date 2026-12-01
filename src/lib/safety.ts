// TODO(owner: qualified dentist must review before public launch): escalation wording and these phrases.
// Emergency phrase detection — Daraja's first line of medical safety.
//
// This is deliberately simple and honest: a fixed list of bilingual phrases
// that suggest a problem which cannot wait for an appointment. It is not AI
// and it will not catch every emergency — so when the backend arrives in
// Stage 8, the exact same check runs again on the server before any answer
// is produced. Two independent checks are safer than one.
//
// Design rules for this list:
//  - only phrases that mean "act now": breathing, swallowing, spreading
//    swelling, bleeding that will not stop, fever with facial swelling
//  - ordinary pain words like "hurts" or plain "damu" (blood) are NOT here
//    on purpose — gums that bleed a little when brushing are common and are
//    NOT an emergency. Over-triggers are acceptable; misses are not.

export const EMERGENCY_NUMBERS = ['999', '112'] as const

const EMERGENCY_PHRASES = [
  // Breathing — English
  "can't breathe",
  'cant breathe',
  'cannot breathe',
  "can't breath",
  'trouble breathing',
  'difficulty breathing',
  'hard to breathe',
  'struggling to breathe',

  // Swallowing — English
  "can't swallow",
  'cant swallow',
  'cannot swallow',
  'trouble swallowing',
  'difficulty swallowing',
  'hard to swallow',

  // Spreading swelling — English
  'swelling is spreading',
  'swelling is moving',
  'spreading to my eye',
  'spreading to my neck',
  'face is swollen',
  'swollen face',
  'neck is swollen',
  'swollen neck',
  'eye is swollen',
  'swollen shut',

  // Bleeding that will not stop — English
  "won't stop bleeding",
  'wont stop bleeding',
  "bleeding won't stop",
  'bleeding will not stop',
  "blood won't stop",
  'bleeding a lot',
  'bleeding heavily',
  'bleeding non stop',
  'bleeding nonstop',

  // Fever with swelling — English
  'fever and swelling',
  'fever and my face',
  'high fever',

  // A knocked-out tooth
  'knocked out',

  // The user is asking about emergencies directly
  'is this an emergency',

  // Breathing — Kiswahili
  'siwezi kupumua',
  'hawezi kupumua',
  'sijawezi kupumua',
  'kupumua kwa shida',
  'napata shida kupumua',
  'nashindwa kupumua',
  'napumua kwa shida',

  // Swallowing — Kiswahili
  'siwezi kumeza',
  'hawezi kumeza',
  'kumeza kwa shida',
  'napata shida kumeza',
  'nashindwa kumeza',

  // Spreading swelling — Kiswahili
  'uvimbe unaenea',
  'uvimbe unasambaa',
  'uso umevimba',
  'shingo imevimba',
  'jicho limevimba',
  'uvimbe unaenea usoni',
  'uvimbe unaenea shingoni',

  // Bleeding that will not stop — Kiswahili
  'damu haiishi',
  'damu isiyoisha',
  'damu inavuja sana',
  'inavuja damu sana',
  'damu haikomi',
  'kutokwa damu kusikokoma',

  // Fever with swelling — Kiswahili
  'homa na uvimbe',

  // A knocked-out tooth — Kiswahili
  'limepigwa nje',
  'pigwa nje',
  'jino la kudumu limetoka',
  'jino limengoka',

  // The user is asking about emergencies directly — Kiswahili
  'ni dharura',
  'dharura',

  // Kenya's emergency numbers, mentioned directly
  '999',
  '112',
]

/**
 * Normalises a question (lowercase, straight apostrophes, single spaces) and
 * returns true if any emergency phrase appears anywhere inside it.
 */
export function detectEmergency(text: string): boolean {
  const normalized = text
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()

  return EMERGENCY_PHRASES.some((phrase) => normalized.includes(phrase))
}
