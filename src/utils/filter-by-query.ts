import { extractTextFromLexical } from './extract-from-lexical'
import { textContains } from './text-contains'
interface FilterConfig<T> {
  directField: keyof T
  textField: keyof T
}

export function filterByQuery<T>(items: T[], query: string, config: FilterConfig<T>): T[] {
  return items
    .filter((item) => {
      const directValue = String(item[config.directField] || '')
      const directMatch = textContains(directValue, query)

      const textValue = item[config.textField]
      const textMatch = textContains(extractTextFromLexical(textValue as any), query)

      return directMatch || textMatch
    })
    .slice(0, 1000)
}
