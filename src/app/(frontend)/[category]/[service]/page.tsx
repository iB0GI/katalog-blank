import { getTextForService } from '@/collections/Texts/fetchers'
import { getServicesForCategory } from '@/collections/Services/fetchers'
import { getSingleCategory } from '@/collections/Categories/fetchers'
import Image from 'next/image'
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

interface ServicePageProps {
  params: Promise<{
    category: string
    service: string
  }>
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
      <div className="mx-auto max-w-[1440px] px-6 pt-16 lg:px-16">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="flex min-w-[416px] flex-col gap-8">
            <div className="flex flex-row items-center gap-4">
              {cat.icon && (
                <div className={`${groupColor ?? 'bg-katalog-gray/20'} shrink-0 rounded-md p-2`}>
                  {/* TODO : add placeholder */}
                  <Image
                    src={cat.icon.url || ''}
                    alt={cat.icon.alt || 'Category icon'}
                    width={Number(cat.icon.width) || 24}
                    height={Number(cat.icon.height) || 24}
                    className="size-8 object-contain"
                  />
                </div>
              )}
              <h2 className="paragraph-18 font-bold">{cat.naziv}</h2>
            </div>

            <ServiceSidebarNav
              services={allServices}
              category={category}
              activeServiceSlug={service}
              groupColor={groupColor}
              groupLightColor={groupLightColor}
            />
          </div>

          <article
            className={`bg-katalog-white ${groupBorderColor} flex flex-1 flex-col gap-8 rounded-[32px] border-8 px-16 py-12`}
          >
            <div className="bg-katalog-gray hidden rounded-[16px] p-4 print:block">
              <p className="paragraph-14 font-semibold">
                Katalog prava i usluga za osobe s invaliditetom Karlovačke županije
              </p>
            </div>
            {(text && (
              <div className="w-full">
                <div className="flex w-full flex-row items-center justify-between">
                  <Breadcrumb>
                    <BreadcrumbList className="paragraph-14 text-katalog-black/70 font-semibold">
                      <BreadcrumbItem>
                        <BreadcrumbLink href="/">Katalog</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink href={`/${category}`}>{cat.naziv}</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>{currentService.naziv}</BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                  <div className="flex flex-row gap-3">
                    <PrintButton />
                    <ShareDialog />
                  </div>
                </div>

                {text && (
                  <section className="mt-8 space-y-8">
                    <h2 className="h2">{text.naslov}</h2>
                    <div className="flex flex-row gap-4 print:hidden">
                      {/* TODO - Add scroll to contact */}
                      {providers.length > 0 && (
                        <a href="#kontakt">
                          <Button
                            variant="secondary"
                            className={`${groupLightColor} hover:bg-katalog-blue paragraph-14 w-fit cursor-pointer gap-2 rounded-[12px] px-4 py-2 font-semibold`}
                          >
                            <PhoneIcon className="size-3.5" />
                            Kontakt za više informacija
                          </Button>
                        </a>
                      )}

                      {text.link && (
                        <Button
                          asChild
                          variant="secondary"
                          className={`${groupLightColor} hover:bg-katalog-blue paragraph-14 w-fit gap-2 rounded-[12px] px-4 py-2 font-semibold`}
                        >
                          <Link href={text.link} target="_blank" rel="noopener noreferrer">
                            <ExternalLinkIcon className="size-3.5" />
                            Službeni članak
                          </Link>
                        </Button>
                      )}
                    </div>

                    {text.tekst && <RichText lexicalData={text.tekst} />}
                    {/*//TODO - type*/}
                    <div id="kontakt" className="flex scroll-mt-10 flex-col gap-6">
                      {providers &&
                        providers.map((p) => (
                          <TextContactCard
                            key={p.id}
                            institucija={p.institucija || ''}
                            adresa={p.adresa || ''}
                            mjesto={p.mjesto || ''}
                            predsjednik={p.predsjednik || ''}
                            tajnik={p.tajnica || ''}
                            postanskiBroj={p['postanski-broj'] || ''}
                            uvjetiPružanjaUsluge={p['uvjeti-pruzanja-usluge'] || null}
                            radnoVrijemeTekst={p['radno-vrijeme-tekst'] || null}
                            telefon={p.telefon || ''}
                            telefon2={p['telefon-2'] || ''}
                            fax={p.fax || ''}
                            mail={p.mail || ''}
                            link={p.link || ''}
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
