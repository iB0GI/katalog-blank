import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pravo ili usluga nije pronađena',
  description: 'Tražena stranica ne postoji.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section
      className="bg-katalog-white"
      aria-labelledby="service-not-found-heading"
      aria-describedby="service-not-found-desc"
    >
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h1 id="service-not-found-heading" className="h2 mb-4">
          Pravo ili usluga nije pronađena
        </h1>
        <p id="service-not-found-desc" className="paragraph-20 text-katalog-black/80 mb-8">
          Tražena stranica ne postoji.
        </p>
        <Button asChild className="rounded-lg" variant="default" size="lg">
          <Link href="/" className="paragraph-20 font-bold" aria-label="Vrati se na početnu stranicu">
            Povratak na početnu
          </Link>
        </Button>
      </div>
    </section>
  )
}
