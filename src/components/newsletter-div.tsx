import * as React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { NewsletterForm } from './newsletter-form'
import Link from 'next/link'

export function NewsletterDiv({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={className} {...props}>
      <Card className="bg-katalog-white h-full rounded-[40px] p-0">
        <CardContent className="flex flex-col gap-8 p-8 lg:p-12">
          <div className="space-y-4">
            <h2 className="h2">Prvi saznaj za nova prava i usluge</h2>
            <p className="paragraph-16 font-medium">
              Ostavi nam email adresu i obavijesti ćemo te o promjenama i novostima u katalogu.
            </p>
          </div>
          <div className="space-y-4">
            <NewsletterForm />
            <p className="paragraph-16 text-katalog-black/70 font-medium">
              Pretplatom dajete privolu za primanje e-novosti. Odjaviti se možete bilo kada klikom
              na link za odjavu u našim mailovima. Više informacija pogledajte{' '}
              <Link href="/politika-kolacica" className="underline">
                ovdje
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
