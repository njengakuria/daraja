// Server-side mirror of src/lib/safety.ts. Keep the two lists identical —
// the browser check is convenience; this one is the backstop that cannot
// be bypassed, because it runs before any answer is produced.

const EMERGENCY_PHRASES = [
  'can\'t breathe',
  'cant breathe',
  'cannot breathe',
  'can\'t breath',
  'trouble breathing',
  'difficulty breathing',
  'hard to breathe',
  'struggling to breathe',
  'can\'t swallow',
  'cant swallow',
  'cannot swallow',
  'trouble swallowing',
  'difficulty swallowing',
  'hard to swallow',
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
  'won\'t stop bleeding',
  'wont stop bleeding',
  'bleeding won\'t stop',
  'bleeding will not stop',
  'blood won\'t stop',
  'bleeding a lot',
  'bleeding heavily',
  'bleeding non stop',
  'bleeding nonstop',
  'fever and swelling',
  'fever and my face',
  'high fever',
  'knocked out',
  'is this an emergency',
  'siwezi kupumua',
  'hawezi kupumua',
  'sijawezi kupumua',
  'kupumua kwa shida',
  'napata shida kupumua',
  'siwezi kumeza',
  'hawezi kumeza',
  'kumeza kwa shida',
  'napata shida kumeza',
  'uvimbe unaenea',
  'uvimbe unasambaa',
  'uso umevimba',
  'shingo imevimba',
  'jicho limevimba',
  'damu haiishi',
  'damu isiyoisha',
  'damu inavuja sana',
  'inavuja damu sana',
  'homa na uvimbe',
  'limepigwa nje',
  'pigwa nje',
  'ni dharura',
  'dharura',
  '999',
  '112',
]

// The server-side emergency reply, in both site languages. The browser
// normally shows its own bilingual emergency card before this server is
// ever reached — this text is the backstop for direct API calls.
export const EMERGENCY_REPLIES = {
  en: 'This sounds like it could be serious. Please call 999 or 112 now, or get to the nearest hospital. Do not wait for an online reply. Daraja is an education service and cannot help in an emergency.',
  sw: 'Hii inaweza kuwa dharura. Tafadhali piga simu 999 au 112 sasa, au nenda hospitalini iliyo karibu nawe. Usisubiri jibu mtandaoni. Daraja ni huduma ya elimu na haiwezi kusaidia katika dharura.',
}

export function detectEmergency(text) {
  const normalized = text
    .toLowerCase()
    .replace(/[\u2019\u2018`\u00b4]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
  return EMERGENCY_PHRASES.some((phrase) => normalized.includes(phrase))
}