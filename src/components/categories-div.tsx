import type { CategoryWithServiceCount } from '@/collections/Categories/types'
import { CategoryItem } from '@/components/category-item'
import { getGroupColors } from '@/utils/group-colors'

interface CategoriesDivProps {
  title: string
  categories: CategoryWithServiceCount[]
  className?: string
}

export function CategoriesDiv({
  title,
  categories,
  className,
  ...props
}: React.ComponentProps<'div'> & CategoriesDivProps) {
  const slug = categories[0]?.grupacija_slug || ''
  const { bg: groupColor, hover: groupHoverColor } = getGroupColors(slug)

  return (
    <div className={className} {...props}>
      <div className="bg-katalog-gray flex items-center justify-between rounded-t-[24px] p-6">
        <div className="flex items-center gap-4">
          <div className={`rounded-full ${groupColor} size-6 border-2 border-white`}></div>
          <p className="paragraph-18 font-bold">{title}</p>
        </div>
        <span className="paragraph-18 font-bold">{categories.length}</span>
      </div>
      <div className="bg-katalog-gray grid grid-cols-3 gap-4 rounded-b-[24px] p-4 pt-0">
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
