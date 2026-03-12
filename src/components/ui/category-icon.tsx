import Image from 'next/image'
import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const iconVariants = cva('flex shrink-0 items-center justify-center transition-colors', {
  variants: {
    variant: {
      sm: 'rounded-[4px] p-1',
      md: 'rounded-[8px] p-2',
      responsive: 'rounded-md p-1 lg:p-2',
    },
  },
  defaultVariants: {
    variant: 'md',
  },
})

const imageVariants = cva('object-contain', {
  variants: {
    variant: {
      sm: 'size-3.5',
      md: 'size-8',
      responsive: 'size-6 lg:size-8',
    },
  },
  defaultVariants: {
    variant: 'md',
  },
})

interface CategoryIconProps extends VariantProps<typeof iconVariants> {
  icon?: {
    url?: string | null
    alt?: string | null
    width?: number | string | null
    height?: number | string | null
  } | null
  naziv?: string
  groupColor?: string
  className?: string
}

export function CategoryIcon({ icon, naziv, groupColor, variant, className }: CategoryIconProps) {
  const hasIcon = icon?.url && icon.url.trim() !== ''
  const imgSrc = hasIcon ? icon.url! : '/placeholder.png'

  return (
    <div className={cn(iconVariants({ variant }), groupColor ?? 'bg-katalog-gray/20', className)}>
      <Image
        key={imgSrc}
        src={imgSrc}
        alt={icon?.alt || naziv || 'Category icon'}
        width={Number(icon?.width) || 32}
        height={Number(icon?.height) || 32}
        className={cn(imageVariants({ variant }))}
      />
    </div>
  )
}
