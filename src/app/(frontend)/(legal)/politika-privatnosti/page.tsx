import { getLegalContent } from '@/collections/Legal/fetchers'
import { RichText } from '@/lib/payload/components/rich-text'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const content = await getLegalContent('privacy')
  const title = content?.naziv || 'Politika privatnosti'
  const description = 'Politika privatnosti Kataloga prava i usluga.'

  return {
    title,
    description,
    alternates: { canonical: '/politika-privatnosti' },
    openGraph: { title, description, url: '/politika-privatnosti' },
    twitter: { title, description },
  }
}

export default async function PolitkaPrivatnostiPage() {
  const content = await getLegalContent('privacy')

  if (!content) {
    notFound()
  }

  const formattedDate = new Date(content.updatedAt).toLocaleDateString('hr-HR')

  return (
    <section className="bg-katalog-white w-full">
      <div className="mx-auto max-w-[1440px] px-5 pt-5 pb-16 sm:px-6 lg:px-16 lg:pt-16">
        <div className="flex w-full justify-center">
          <div className="flex max-w-[840px] flex-col gap-10">
            <div className="flex flex-col gap-4">
              <h1 className="h2 lg:h1">{content.naziv}</h1>
              <p className="paragraph-14 font-medium">Zadnje izmjene: {formattedDate}</p>
            </div>

            {content.tekst && <RichText lexicalData={content.tekst} />}
          </div>
        </div>
      </div>
    </section>
  )
}
