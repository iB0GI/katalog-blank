import { ArrowRightIcon } from '@/components/icons/arrow-right'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface Service {
  slug: string
  naziv: string
}

interface ServiceSidebarNavProps {
  services: Service[]
  categorySlug: string
  activeServiceSlug: string
  groupColor: string
  groupLightColor: string
}

export function ServiceSidebarNav({
  services,
  categorySlug,
  activeServiceSlug,
  groupColor,
  groupLightColor,
}: ServiceSidebarNavProps) {
  return (
    <nav aria-label="Navigacija usluga" className="flex flex-col gap-2">
      {services.length > 0 ? (
        services.map((item) => {
          const href = `/${categorySlug}/${item.slug}`
          const isActive = item.slug === activeServiceSlug

          return (
            <Link
              key={item.slug}
              href={href}
              className={cn(
                'paragraph-14 lg:paragraph-16 items-center gap-2 rounded-[16px] border p-4 font-medium transition-colors',
                isActive
                  ? `${groupLightColor} flex flex-row-reverse justify-between border-transparent`
                  : 'bg-katalog-gray hover:bg-accent flex flex-row border-transparent',
              )}
            >
              {isActive ? (
                <div className={`${groupColor} rounded-full p-1`}>
                  <ArrowRightIcon className="size-3 shrink-0" />
                </div>
              ) : (
                <ArrowRightIcon className="size-3 shrink-0" />
              )}

              {item.naziv}
            </Link>
          )
        })
      ) : (
        <p className="text-katalog-black/70 paragraph-20 font-medium">
          Trenutno nema dostupnih prava i usluga.
        </p>
      )}
    </nav>
  )
}
