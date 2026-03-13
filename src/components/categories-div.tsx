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

  const headingId = `category-group-${slug || title.replace(/\s+/g, '-').toLowerCase()}`
  return (
    <div
      className={className}
      aria-labelledby={headingId}
      {...props}
    >
      <div className="bg-katalog-gray flex items-start justify-between rounded-none p-6 sm:rounded-t-[24px] lg:items-center">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div
            className={`shrink-0 rounded-full ${groupColor} size-6 border-2 border-white`}
            aria-hidden="true"
          />
          <h3 id={headingId} className="paragraph-18 text-katalog-black/70 font-bold">
            {title}
          </h3>
        </div>
        <div className="flex h-full self-stretch">
          <span className="paragraph-18 font-bold">{categories.length}</span>
        </div>
      </div>
      <div className="bg-katalog-gray flex flex-col gap-2 rounded-none p-4 pt-0 sm:grid sm:grid-cols-2 sm:rounded-b-[24px] lg:gap-4 xl:grid-cols-3">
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
