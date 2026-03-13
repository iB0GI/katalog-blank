import React from 'react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getLegalContent } from '@/collections/Legal/fetchers'
import { RichText } from '@/lib/payload/components/rich-text'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const content = await getLegalContent('about')

  const title = content?.naziv || 'O Katalogu'
  const description = 'Informacije o projektu i svrsi Kataloga prava i usluga.'

  return {
    title,
    description,
    alternates: { canonical: '/o-katalogu' },
    openGraph: { title, description, url: '/o-katalogu' },
    twitter: { title, description },
  }
}

export default async function AboutPage() {
  const content = await getLegalContent('about')

  if (!content) {
    notFound()
  }

  return (
    <section className="bg-katalog-white w-full">
      <div className="mx-auto max-w-[1440px] px-5 pt-5 pb-16 sm:px-6 lg:px-16 lg:pt-16">
        <div className="flex flex-col-reverse gap-12 lg:flex-row lg:px-12 xl:gap-32 xl:px-16">
          {/* LEFT */}
          <div className="flex w-full flex-1 flex-col gap-6 lg:max-w-[528px]">
            <h1 className="h2 lg:h1">O Katalogu</h1>

            {content.tekst && <RichText lexicalData={content.tekst} />}
          </div>

          {/* RIGHT */}
          <div className="flex flex-1 overflow-hidden rounded-[16px]">
            <Image
              src="/api/media/file/contact.png"
              alt="Ilustracija – Katalog prava i usluga za osobe s invaliditetom"
              width={529}
              height={634}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
