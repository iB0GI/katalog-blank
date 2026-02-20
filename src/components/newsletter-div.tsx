import * as React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { NewsletterForm } from './newsletter-form'

export function NewsletterDiv({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={className} {...props}>
      <Card className="bg-katalog-white h-full rounded-[40px] p-0">
        <CardContent className="lg:p-12 p-8 flex flex-col gap-8">
          <div className="space-y-4">
            <h2 className="h2">Prvi saznaj za nova prava i usluge</h2>
            <p className="paragraph-16">
              Ostavi nam email adresu i obavijesti ćemo te o promjenama i novostima u katalogu.
            </p>
          </div>
          <div className="space-y-4">
            <NewsletterForm />
            <p className="text-xs text-muted-foreground">GDPR tekst...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
