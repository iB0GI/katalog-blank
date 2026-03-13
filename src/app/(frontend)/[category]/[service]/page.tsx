import { getTextForService } from '@/collections/Texts/fetchers'
import { getServicesForCategory } from '@/collections/Services/fetchers'
import { getSingleCategory } from '@/collections/Categories/fetchers'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { TextContactCard } from '@/components/text-contact-card'
import { getProvidersForText } from '@/collections/Providers/fetchers'
import { RichText } from '@/lib/payload/components/rich-text'
import { getGroupColors } from '@/utils/group-colors'
import { notFound } from 'next/navigation'
import { PhoneIcon } from '@/components/icons/phone'
import { ExternalLinkIcon } from '@/components/icons/external-link'
import { ServiceSidebarNav } from '@/components/service-sidebar-nav'
import { ShareDialog } from '@/components/share-dialog'
import { PrintButton } from '@/components/print-button'
import { cn } from '@/lib/utils'
import { MobileServiceAccordion } from '@/components/service-mobile-accordion'
import { CategoryIcon } from '@/components/ui/category-icon'
import type { Metadata } from 'next'

interface ServicePageProps {
  params: Promise<{
    category: string
    service: string
  }>
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { category, service } = await params
  const cat = await getSingleCategory(category)

  if (!cat) {
    return {
      title: 'Usluga nije pronađena',
      robots: { index: false, follow: false },
    }
  }

  const allServices = await getServicesForCategory(cat.id)
  const currentService = allServices.find((s) => s.slug === service)

  if (!currentService) {
    return {
      title: 'Usluga nije pronađena',
      robots: { index: false, follow: false },
    }
  }

  const text = await getTextForService(currentService.id)

  const title = text?.naslov ? text.naslov : currentService.naziv
  const description = `Detalji o pravu/usluzi "${currentService.naziv}" u kategoriji "${cat.naziv}".`
  const canonical = `/${cat.slug}/${currentService.slug}`

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
    },
    twitter: {
      title,
      description,
    },
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { category, service } = await params
  const cat = await getSingleCategory(category)

  if (!cat) {
    notFound()
  }

  const {
    bg: groupColor,
    light: groupLightColor,
    border: groupBorderColor,
  } = getGroupColors(cat?.grupacija_slug)

  const allServices = await getServicesForCategory(cat.id)
  const currentService = allServices.find((s) => s.slug === service)

  if (!currentService) {
    notFound()
  }
  const text = await getTextForService(currentService.id)
  const providers = text ? await getProvidersForText(text.id) : []

  return (
    <section className="bg-katalog-white">
      <div className="mx-auto max-w-[1440px] pt-8 pb-16 sm:px-6 lg:px-16 lg:pt-16">
        <div className="flex flex-col gap-8 xl:flex-row xl:gap-4">
          <div className="hidden w-full flex-col gap-8 px-5 sm:px-0 xl:flex xl:max-w-[416px]">
            <div className="flex flex-row items-center gap-4">
              <CategoryIcon icon={cat.icon} groupColor={groupColor} variant="responsive" />
              <h2 className="paragraph-16 lg:paragraph-18 font-bold">{cat.naziv}</h2>
            </div>

            <ServiceSidebarNav
              services={allServices}
              categorySlug={cat.grupacija_slug}
              activeServiceSlug={service}
              groupColor={groupColor}
              groupLightColor={groupLightColor}
            />
          </div>

          <div className="flex w-full flex-col gap-8 px-5 sm:px-2 xl:hidden">
            <MobileServiceAccordion
              cat={cat}
              services={allServices}
              activeServiceSlug={service}
              groupColor={groupColor}
              groupLightColor={groupLightColor}
            />
          </div>

          <article
            className={cn(
              'bg-katalog-white flex flex-1 flex-col gap-8 rounded-none border-t-8 border-b-8 p-5',
              'sm:rounded-[24px] sm:border-8 sm:px-6 sm:py-8',
              'lg:rounded-[32px] lg:px-12 lg:py-10',
              'xl:px-16 xl:py-12',
              groupBorderColor,
            )}
          >
            <div className="bg-katalog-gray hidden rounded-[16px] p-4 print:block">
              <p className="paragraph-14 font-semibold">
                Katalog prava i usluga za osobe s invaliditetom Karlovačke županije
              </p>
            </div>
            {(text && (
              <div className="w-full">
                <div className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-6 lg:flex-row">
                  <Breadcrumb>
                    <BreadcrumbList className="paragraph-12! lg:paragraph-14! text-katalog-black/70 font-semibold">
                      <BreadcrumbItem>
                        <BreadcrumbLink href="/">Katalog</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink href={`/${category}`}>{cat.naziv}</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem className="text-katalog-black/70 font-bold">
                        {currentService.naziv}
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                  <div className="flex flex-row gap-3">
                    <PrintButton />
                    <ShareDialog />
                  </div>
                </div>

                {text && (
                  <section className="mt-8 flex flex-col gap-8">
                    <h2 className="h3 lg:h2">{text.naslov}</h2>
                    {(providers.length > 0 || text.link) && (
                      <div className="flex flex-wrap gap-x-4 gap-y-4 lg:flex-row print:hidden">
                        {providers.length > 0 && (
                          <a href="#kontakt">
                            <Button
                              variant="secondary"
                              className={`${groupLightColor} hover:bg-katalog-blue paragraph-12 lg:paragraph-14 w-fit cursor-pointer gap-2 rounded-[12px] px-4 py-2 font-semibold`}
                            >
                              <PhoneIcon className="size-3 lg:size-3.5" />
                              Kontakt za više informacija
                            </Button>
                          </a>
                        )}

                        {text.link && (
                          <Button
                            asChild
                            variant="secondary"
                            className={`${groupLightColor} hover:bg-katalog-blue paragraph-12 lg:paragraph-14 w-fit gap-2 rounded-[12px] px-4 py-2 font-semibold`}
                          >
                            <Link href={text.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLinkIcon className="size-3 lg:size-3.5" />
                              Službeni članak
                            </Link>
                          </Button>
                        )}
                      </div>
                    )}


                    {text.tekst && <RichText lexicalData={text.tekst} />}
                    {/*//TODO - type*/}
                    <div id="kontakt" className="flex scroll-mt-10 flex-col gap-6">
                      {providers &&
                        providers.map((p) => (
                          <TextContactCard
                            key={p.id}
                            institucija={p.institucija}
                            adresa={p.adresa}
                            mjesto={p.mjesto}
                            predsjednik={p.predsjednik}
                            tajnik={p.tajnica}
                            postanskiBroj={p['postanski-broj']}
                            uvjetiPružanjaUsluge={p['uvjeti-pruzanja-usluge']}
                            radnoVrijemeTekst={p['radno-vrijeme-tekst']}
                            telefon={p.telefon}
                            telefon2={p['telefon-2']}
                            fax={p.fax}
                            mail={p.mail}
                            link={p.link}
                          />
                        ))}
                    </div>
                  </section>
                )}
              </div>
            )) || (
              <p className="paragraph-18 text-katalog-black/80">Tekst za ovu uslugu ne postoji.</p>
            )}
            <div className="bg-katalog-gray hidden rounded-[16px] p-4 text-center print:block">
              <p className="paragraph-14 font-semibold">katalog.suoikz.hr</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
