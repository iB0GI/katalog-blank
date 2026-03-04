import { getSingleCategory } from '@/collections/Categories/fetchers'
import { getServicesForCategory } from '@/collections/Services/fetchers'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { RichText } from '@/lib/payload/components/rich-text'
import Link from 'next/link'
import Image from 'next/image'
import React from 'react'
import { notFound } from 'next/navigation'
import { ArrowRightIcon } from '@/components/icons/arrow-right'
import { getGroupColors } from '@/utils/group-colors'
interface CategoryPageProps {
  params: Promise<{
    category: string
  }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params
  const cat = await getSingleCategory(category)

  if (!cat) {
    notFound()
  }

  const { bg: groupColor } = getGroupColors(cat?.grupacija_slug)
  const services = await getServicesForCategory(cat.id)

  return (
    <section className="bg-katalog-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-16 lg:px-16">
        <div className="w-full lg:px-16">
          <div className="flex max-w-[840px] flex-col gap-12">
            <div className="flex flex-col gap-8">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/">Katalog</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem className="paragraph-14 text-katalog-black/70 font-semibold">
                    {cat.naziv}
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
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
                <h1 className="h2">{cat.naziv}</h1>
              </div>
              {cat.opis && <RichText lexicalData={cat.opis} />}
            </div>
            <div className="flex flex-col gap-2">
              {services.length > 0 ? (
                services.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${category}/${item.slug}`}
                    className="paragraph-16 bg-katalog-gray hover:bg-accent flex flex-row items-center gap-2 rounded-[16px] border border-transparent p-4 font-medium"
                  >
                    <ArrowRightIcon className="size-3" />
                    {item.naziv}
                  </Link>
                ))
              ) : (
                <p className="text-katalog-black/70 paragraph-20 font-medium">
                  Trenutno nema dostupnih prava i usluga u ovoj kategoriji.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
