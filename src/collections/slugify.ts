import type { FieldHook } from 'payload'

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const createSlugHook = (sourceField: string): FieldHook => ({ data, value }) => {
  if (typeof value === 'string' && value.trim()) {
    return slugify(value)
  }

  const source = data?.[sourceField]
  if (typeof source === 'string' && source.trim()) {
    return slugify(source)
  }

  return value
}
