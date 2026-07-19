import { BANNED_WORDS } from '../data/bannedWords'

export const MAX_NAME_LENGTH = 20
const NAME_PATTERN = /^[A-Za-z][A-Za-z \-']{1,29}$/
const THAI_PATTERN = /[฀-๿]/
// Covers the common emoji ranges without pulling in a dependency.
const EMOJI_PATTERN =
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}️]/gu

const LEET_MAP: Record<string, string> = {
  '0': 'o',
  '1': 'i',
  '3': 'e',
  '4': 'a',
  '5': 's',
  '7': 't',
  '8': 'b',
  '@': 'a',
  $: 's',
}

function normalizeForBannedCheck(input: string): string {
  const leeted = input
    .toLowerCase()
    .split('')
    .map((ch) => LEET_MAP[ch] ?? ch)
    .join('')
  return leeted.replace(/[^a-z]/g, '')
}

export interface NameValidationResult {
  valid: boolean
  error?: string
}

export function validateRiderName(rawInput: string): NameValidationResult {
  const trimmed = rawInput.trim().slice(0, MAX_NAME_LENGTH)

  if (trimmed.length === 0) {
    return { valid: false, error: 'Every rider needs a name to begin the quest.' }
  }

  if (EMOJI_PATTERN.test(trimmed)) {
    return { valid: false, error: "Riders' names use English letters only — no symbols or emoji." }
  }

  if (THAI_PATTERN.test(trimmed)) {
    return { valid: false, error: 'Please enter your rider name using English letters.' }
  }

  if (!NAME_PATTERN.test(trimmed)) {
    return {
      valid: false,
      error: "Riders' names use English letters only, at least 2 characters, with just spaces, hyphens, or apostrophes allowed.",
    }
  }

  const normalized = normalizeForBannedCheck(trimmed)
  const hitsBannedWord = BANNED_WORDS.some((word) => normalized.includes(word))
  if (hitsBannedWord) {
    return { valid: false, error: "That name isn't allowed — please choose another." }
  }

  return { valid: true }
}

export function sanitizeNameInput(rawInput: string): string {
  return rawInput.slice(0, MAX_NAME_LENGTH)
}
