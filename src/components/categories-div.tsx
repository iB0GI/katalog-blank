import type { KategorijaWithGrupacijaNaziv } from '@/collections/Categories/types'
import { CategoryItem } from '@/components/category-item'

interface CategoriesDivProps {
  title: string
  categories: KategorijaWithGrupacijaNaziv[]
  className?: string
  groupColor?: string
}

export function CategoriesDiv({
  title,
  categories,
  className,
  groupColor = 'bg-katalog-blue',
  ...props
}: React.ComponentProps<'div'> & CategoriesDivProps) {
  return (
    <div className={className} {...props}>
      <div className="flex items-center justify-between p-6 rounded-t-[24px] bg-katalog-gray">
        <div className="flex items-center gap-4">
          <div className={`rounded-full ${groupColor} size-6 border-2 border-white`}></div>
          <p className="paragraph-18 font-bold">{title}</p>
        </div>
        <span className="paragraph-18 font-bold">{categories.length}</span>
      </div>
      <div className="grid grid-cols-3 gap-4 p-4 bg-katalog-gray rounded-b-[24px]">
        {categories.map((category) => (
          <CategoryItem key={category.id} category={category} groupColor={groupColor} />
        ))}
      </div>
    </div>
  )
}
