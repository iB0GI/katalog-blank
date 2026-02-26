//Helper to extract text from Lexical JSON structure
export function extractTextFromLexical(lexicalJson: any): string {
  if (!lexicalJson || !lexicalJson.root) return ''

  const texts: string[] = []

  function traverse(node: any) {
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

  traverse(lexicalJson.root)
  return texts.join('')
}
