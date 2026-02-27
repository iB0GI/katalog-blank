export function highlightSearchQuery(text: string, query: string): React.ReactNode {
  if (!query?.trim() || !text) return text

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const regex = new RegExp(`(${escapedQuery})`, 'gi')
  const parts = text.split(regex)

  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return (
        <strong key={index} className="text-katalog-black font-bold">
          {part}
        </strong>
      )
    }
    return part
  })
}
