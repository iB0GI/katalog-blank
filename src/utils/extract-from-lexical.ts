//Helper to extract text from Lexical JSON structure
export function extractTextFromLexical(lexicalJson: unknown): string {
  const json = lexicalJson as { root?: { type?: string; text?: string; children?: unknown[] } }
  if (!json?.root) return ''

  const texts: string[] = []

  function traverse(n: unknown) {
    const node = n as { type?: string; text?: string; children?: unknown[] }
    if (!node) return

    if (node.type === 'text' && node.text) {
      texts.push(node.text)
    }

    if (node.type === 'linebreak') {
      texts.push(' ')
    }

    if (Array.isArray(node.children)) {
      node.children.forEach(traverse)
    }
  }

  traverse(json.root)
  return texts.join('')
}
