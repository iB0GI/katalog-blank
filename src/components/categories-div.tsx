import type { KategorijaWithServiceCount } from '@/collections/Categories/types'
import { CategoryItem } from '@/components/category-item'

interface CategoriesDivProps {
  title: string
  categories: KategorijaWithServiceCount[]
  className?: string
  groupColor?: string
  groupHoverColor?: string
}

export function CategoriesDiv({
  title,
  categories,
  className,
  groupColor = 'bg-katalog-blue',
  groupHoverColor = 'hover:bg-katalog-blue-hover',
  ...props
}: React.ComponentProps<'div'> & CategoriesDivProps) {
  return (
    <div className={className} {...props}>
      <div className="bg-katalog-gray flex items-center justify-between rounded-t-[24px] p-6">
        <div className="flex items-center gap-4">
          <div className={`rounded-full ${groupColor} size-6 border-2 border-white`}></div>
          <p className="paragraph-18 font-bold">{title}</p>
        </div>
        <span className="paragraph-18 font-bold">{categories.length}</span>
      </div>
      <div className="bg-katalog-gray grid grid-cols-3 gap-4 rounded-b-[24px] p-4">
        {categories.map((category) => (
          <CategoryItem
            key={category.id}
            category={category}
            groupColor={groupColor}
            groupHoverColor={groupHoverColor}
          />
        ))}
      </div>
    </div>
  )
}
