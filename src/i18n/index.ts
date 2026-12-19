import { en, type Dictionary } from './en'

/**
 * English only for now. To add a language: write a file with the same shape as
 * `en.ts`, add it here, and set `<html lang>` from the chosen code.
 */
const dictionaries = { en } satisfies Record<string, Dictionary>

export type LanguageCode = keyof typeof dictionaries

export const languages: { code: LanguageCode; name: string }[] = [{ code: 'en', name: 'English' }]

export const language: LanguageCode = 'en'

/** The words for the current language. */
export const t: Dictionary = dictionaries[language]
