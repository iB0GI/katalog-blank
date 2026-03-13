type LexicalFormat = '' | 'left' | 'start' | 'center' | 'right' | 'end' | 'justify'

/** Lexical richText structure compatible with Payload's richText fields. */
export type LexicalRichText = {
  root: {
    type: 'root'
    children: Array<{ type: string; version: number; [k: string]: unknown }>
    direction: 'ltr' | 'rtl' | null
    format: LexicalFormat
    indent: number
    version: number
  }
}

const paragraphNode = (text: string, format: LexicalFormat) => ({
  type: 'paragraph',
  children: [{ type: 'text', text }],
  direction: 'ltr' as const,
  format,
  indent: 0,
  tag: 'p',
  version: 1,
})

/**
 * Creates minimal Lexical richText JSON from plain text for seeding.
 */
export function createLexicalFromText(text: string): LexicalRichText {
  const format: LexicalFormat = ''
  return {
    root: {
      type: 'root',
      children: [paragraphNode(text, format)],
      direction: 'ltr' as const,
      format,
      indent: 0,
      version: 1,
    },
  }
}

/**
 * Creates Lexical richText with multiple paragraphs. Splits by blank lines.
 */
export function createLexicalFromParagraphs(paragraphs: string[]): LexicalRichText {
  const format: LexicalFormat = ''
  return {
    root: {
      type: 'root',
      children: paragraphs.map((p) => paragraphNode(p, format)),
      direction: 'ltr' as const,
      format,
      indent: 0,
      version: 1,
    },
  }
}
