export function extractMatchText(text: string, query: string): string {
  if (!text || !query?.trim()) return text

  const words = text.split(/\s+/).filter((w) => w.length > 0)

  const queryLower = query.toLowerCase()
  let matchIndex = -1

  for (let i = 0; i < words.length; i++) {
    if (words[i].toLowerCase().includes(queryLower)) {
      matchIndex = i
      break
    }
  }

  if (matchIndex === -1) return text

  const startIndex = Math.max(0, matchIndex - 2)
  const endIndex = Math.min(words.length, matchIndex + 24)

  const contextWords = words.slice(startIndex, endIndex)
  let context = contextWords.join(' ')

  if (startIndex > 0) context = '...' + context
  if (endIndex < words.length) context = context + '...'

  return context
}
