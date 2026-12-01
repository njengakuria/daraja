import test from 'node:test'
import assert from 'node:assert/strict'
import { detectEmergency } from './safety.js'

test('detects English emergency wording', () => {
  for (const question of [
    "I can't breathe because my face is swelling.",
    'I have difficulty swallowing.',
    'The swelling is spreading to my neck.',
    'The bleeding will not stop.',
  ]) {
    assert.equal(detectEmergency(question), true, question)
  }
})

test('detects Kiswahili emergency wording', () => {
  for (const question of [
    'Nashindwa kupumua.',
    'Nashindwa kumeza.',
    'Uvimbe unaenea shingoni.',
    'Damu haikomi.',
    'Jino la kudumu limetoka.',
  ]) {
    assert.equal(detectEmergency(question), true, question)
  }
})

test('does not treat routine oral-health questions as emergencies', () => {
  for (const question of [
    'My gums bleed a little when I brush.',
    'Why do my gums bleed when I floss?',
    'What is a root canal?',
    'Nina maumivu ya jino.',
    'Nina damu kidogo nikisafisha meno.',
  ]) {
    assert.equal(detectEmergency(question), false, question)
  }
})
