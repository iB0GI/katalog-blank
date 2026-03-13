import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { ServiceSidebarNav } from '@/components/service-sidebar-nav'
import { CategoryWithGroup } from '@/collections/Categories/types'
import { ChevronDownIcon } from '@/components/icons/chevron-down'
import { CategoryIcon } from '@/components/ui/category-icon'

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
        <AccordionTrigger
          hideChevron
          aria-label={`${cat.naziv} – proširi ili zatvori`}
          className="group cursor-pointer p-0! hover:no-underline"
        >
          <div className="flex w-full items-center justify-between">
            <div className="flex flex-row items-center gap-4 text-left">
              <CategoryIcon icon={cat.icon} groupColor={groupColor} variant="responsive" />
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
