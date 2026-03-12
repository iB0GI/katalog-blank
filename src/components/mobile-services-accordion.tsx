import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { ServiceSidebarNav } from '@/components/service-sidebar-nav'
import { CategoryWithGroup } from '@/collections/Categories/types'
import { ChevronDownIcon } from './icons/chevron-down'

interface Service {
  slug: string
  naziv: string
}

interface MobileServiceAccordionProps {
  cat: CategoryWithGroup
  services: Service[]
  activeServiceSlug: string
  groupColor: string
  groupLightColor: string
}

export function MobileServiceAccordion({
  cat,
  services,
  activeServiceSlug,
  groupColor,
  groupLightColor,
}: MobileServiceAccordionProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="services" className="rounded-[24px] border-none">
        <AccordionTrigger hideChevron className="group cursor-pointer p-0! hover:no-underline">
          <div className="flex w-full items-center justify-between">
            <div className="flex flex-row items-center gap-4 text-left">
              {cat.icon?.url && (
                <div
                  className={cn(
                    'shrink-0 rounded-md p-1 lg:p-2',
                    groupColor ?? 'bg-katalog-gray/20',
                  )}
                >
                  <Image
                    src={cat.icon.url}
                    alt={cat.icon.alt || 'Category icon'}
                    width={Number(cat.icon.width) || 24}
                    height={Number(cat.icon.height) || 24}
                    className="size-6 object-contain lg:size-8"
                  />
                </div>
              )}
              <h2 className="paragraph-16 lg:paragraph-18 leading-none font-bold">{cat.naziv}</h2>
            </div>
            <ChevronDownIcon className="text-katalog-black size-3.5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 lg:size-4" />
          </div>
        </AccordionTrigger>

        <AccordionContent className="pt-8 pb-0">
          <ServiceSidebarNav
            services={services}
            categorySlug={cat.slug}
            activeServiceSlug={activeServiceSlug}
            groupColor={groupColor}
            groupLightColor={groupLightColor}
          />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
