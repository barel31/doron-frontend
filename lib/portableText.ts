import type {RichTextValue} from './types'

/** Plain text of the first text block, used as a page description. */
export function firstText(value?: RichTextValue, maxLength = 160): string {
  for (const block of value ?? []) {
    if (block._type !== 'block' || !('children' in block) || !Array.isArray(block.children)) continue
    const text = block.children
      .map((child) => ('text' in child && typeof child.text === 'string' ? child.text : ''))
      .join('')
      .trim()
    if (text) return text.length > maxLength ? `${text.slice(0, maxLength - 1).trimEnd()}…` : text
  }
  return ''
}
