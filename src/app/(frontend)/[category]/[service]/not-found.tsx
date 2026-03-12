import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="bg-katalog-white">
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="h2 mb-4">Pravo ili usluga nije pronađena</h2>
        <p className="paragraph-20 text-katalog-black/80 mb-8">Tražena stranica ne postoji.</p>
        <Button asChild className="rounded-lg" variant="default" size="lg">
          <Link href="/" className="paragraph-20 font-bold">
            Povratak na početnu
          </Link>
        </Button>
      </div>
    </section>
  )
}
