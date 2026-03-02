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
import { mediaIsObject } from '@/utils/media-is-object'
import { Phone, Printer, Share } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TextContactCard } from '@/components/text-contact-card'
import { getProvidersForText } from '@/collections/Providers/fetchers'
import { RichText } from '@/lib/payload/components/rich-text'

interface ServicePageProps {
  params: Promise<{
    category: string
    service: string
  }>
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { category, service } = await params

  // 1. Get category to find the ID
  const cat = await getSingleCategory(category)
  if (!cat) return <p>Kategorija nije pronađena</p>
  const icon = mediaIsObject(cat.icon) ? cat.icon : null
  // 2. Get services for this category and find the one matching the URL slug
  const allServices = await getServicesForCategory(cat.id)
  const currentService = allServices.find((s) => s.slug === service)

  if (!currentService) {
    return <p className="text-gray-500">Odaberite uslugu s lijeve strane ili usluga ne postoji.</p>
  }
  const text = await getTextForService(currentService.id)
  const providers = text ? await getProvidersForText(text.id) : []
  return (
    <section className="bg-katalog-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-16 lg:px-16">
        <div className="flex flex-row gap-4">
          <div className="flex min-w-[416px] flex-col gap-8">
            <div className="flex flex-row items-center gap-4">
              {icon && (
                <div className={`bg-katalog-blue rounded-md p-2`}>
                  <Image
                    src={icon.url || '/placeholder-icon.png'}
                    alt={icon.alt || cat.naziv}
                    width={icon.width || 24}
                    height={icon.height || 24}
                    className="size-8"
                  />
                </div>
              )}
              <h2 className="paragraph-18 font-bold">{cat.naziv}</h2>
            </div>

            <div className="flex flex-col gap-2">
              {allServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${category}/${item.slug}`}
                  className="bg-katalog-gray block rounded-xl border border-transparent p-4 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  {item.naziv}
                </Link>
              ))}
            </div>
          </div>

          <article className="bg-katalog-white border-katalog-blue-light flex flex-1 flex-col gap-8 rounded-[32px] border-8 px-16 py-12">
            {(text && (
              <div className="w-full">
                <div className="flex w-full flex-row justify-between">
                  <Breadcrumb>
                    <BreadcrumbList>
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
                    {/*//TODO - add print functionality*/}
                    <Printer className="size-4" />
                    <Share className="size-4" />
                  </div>
                </div>

                {text && (
                  <section className="space-y-8">
                    <h2 className="h2">{text.naslov}</h2>
                    <div className="flex flex-row gap-4">
                      <Button
                        variant="secondary"
                        className="bg-katalog-blue-light paragraph-14 w-fit gap-2 rounded-[12px] px-4 py-2 font-bold"
                      >
                        <Phone className="size-4" />
                        Kontakt za više informacija
                      </Button>

                      {/* Official article link */}
                      {text.link && (
                        <Button
                          asChild
                          variant="secondary"
                          className="bg-katalog-blue-light paragraph-14 w-fit gap-2 rounded-[12px] px-4 py-2 font-bold"
                        >
                          <Link href={text.link} target="_blank" rel="noopener noreferrer">
                            <Share className="size-4" />
                            Službeni članak
                          </Link>
                        </Button>
                      )}
                    </div>

                    {text.tekst && <RichText lexicalData={text.tekst} />}
                    {/*//TODO - type*/}
                    {providers &&
                      providers.map((p) => (
                        <TextContactCard
                          key={p.id}
                          institucija={p.institucija || ''}
                          adresa={p.adresa || ''}
                          mjesto={p.mjesto || ''}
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
                  </section>
                )}
              </div>
            )) || <p className="paragraph-18 text-gray-500">Tekst za ovu uslugu ne postoji.</p>}
          </article>
        </div>
      </div>
    </section>
  )
}
