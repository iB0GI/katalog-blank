import * as React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { NewsletterForm } from '@/components/newsletter-form'
import Link from 'next/link'

export function NewsletterDiv({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={className} {...props}>
      <Card className="bg-katalog-white h-full rounded-[40px] p-0 shadow-none! border-none!">
        <CardContent className="flex flex-col gap-8 px-6 py-8 lg:p-12">
          <div className="space-y-4 text-center sm:text-left">
            <h2 className="h3 lg:h2">Prvi saznaj za nova prava i usluge</h2>
            <p className="paragraph-14 lg:paragraph-16 font-medium">
              Ostavi nam email adresu i obavijesti ćemo te o promjenama i novostima u katalogu.
            </p>
          </div>
          <div className="flex w-full flex-col gap-4">
            <NewsletterForm />
            <p className="paragraph-14 lg:paragraph-16 text-katalog-black/70 font-medium">
              Pretplatom dajete privolu za primanje e-novosti. Odjaviti se možete bilo kada klikom
              na link za odjavu u našim mailovima. Više informacija pogledajte{' '}
              <Link href="/politika-kolacica" className="underline" aria-label="Politika kolačića">
                ovdje
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
