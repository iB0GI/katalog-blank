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
import { mediaIsObject } from '@/utils/media-is-object'
interface CategoryPageProps {
  params: Promise<{
    category: string
  }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params

  const cat = await getSingleCategory(category)

  if (!cat) return <p>Kategorija nije pronađena</p>
  const icon = mediaIsObject(cat.icon) ? cat.icon : null
  const services = await getServicesForCategory(cat.id)
  return (
    <section className="bg-katalog-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 pt-16">
        <div className="lg:px-16 w-full">
          <div className="flex flex-col gap-12 max-w-[640px]">
            <div className="flex flex-col gap-8">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/">Katalog</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>{cat.naziv}</BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <div className="flex flex-row gap-4 items-center">
                {icon && (
                  <div className={`p-2 bg-katalog-blue rounded-md`}>
                    <Image
                      src={icon.url || '/placeholder-icon.png'}
                      alt={icon.alt || cat.naziv}
                      width={icon.width || 24}
                      height={icon.height || 24}
                      className="size-8"
                    />
                  </div>
                )}
                <h1 className="h2">{cat.naziv}</h1>
              </div>
              {cat.opis && <RichText lexicalData={cat.opis} />}
            </div>
            <div className="flex flex-col gap-2">
              {services.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${category}/${item.slug}`}
                  className="block paragraph-16 font-medium bg-katalog-gray rounded-xl p-4 hover:bg-blue-50 hover:text-blue-700 transition-colors border border-transparent hover:border-blue-200"
                >
                  {item.naziv}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
