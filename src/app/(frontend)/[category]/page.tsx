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
import React from 'react'
import { notFound } from 'next/navigation'
import { ArrowRightIcon } from '@/components/icons/arrow-right'
import { getGroupColors } from '@/utils/group-colors'
import { CategoryIcon } from '@/components/ui/category-icon'
import type { Metadata } from 'next'
interface CategoryPageProps {
  params: Promise<{
    category: string
  }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params
  const cat = await getSingleCategory(category)

  if (!cat) {
    return {
      title: 'Kategorija nije pronađena',
      robots: { index: false, follow: false },
    }
  }

  const title = cat.naziv

  return {
    title,
    description: `Pregled prava i usluga u kategoriji "${cat.naziv}".`,
    alternates: {
      canonical: `/${cat.slug}`,
    },
    openGraph: {
      title,
      description: `Pregled prava i usluga u kategoriji "${cat.naziv}".`,
      url: `/${cat.slug}`,
    },
    twitter: {
      title,
      description: `Pregled prava i usluga u kategoriji "${cat.naziv}".`,
    },
  }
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
      <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-16 sm:px-6 lg:px-16 lg:pt-16">
        <div className="w-full sm:px-6 lg:px-16">
          <div className="flex max-w-[640px] flex-col gap-8 lg:gap-12">
            <div className="flex flex-col gap-8">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      className="paragraph-12 lg:paragraph-14 text-katalog-black/70 font-medium"
                      href="/"
                    >
                      Katalog
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem className="paragraph-12 lg:paragraph-14 text-katalog-black/70 font-bold">
                    {cat.naziv}
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <div className="flex flex-col gap-4 lg:gap-8">
                <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center">
                  <CategoryIcon icon={cat.icon} groupColor={groupColor} variant="md" />

                  <h1 className="h3 lg:h2">{cat.naziv}</h1>
                </div>
                {cat.opis && <RichText lexicalData={cat.opis} />}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {services.length > 0 ? (
                services.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${category}/${item.slug}`}
                    className="paragraph-14 lg:paragraph-16 bg-katalog-gray hover:bg-accent flex flex-row items-center gap-2 rounded-[16px] border border-transparent p-3.5 font-medium lg:p-4"
                  >
                    <ArrowRightIcon className="size-2.5 lg:size-3" />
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
