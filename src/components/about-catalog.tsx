import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowUpRight } from 'lucide-react'

export function AboutCatalog({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={className} {...props}>
      <Card className="bg-katalog-white h-full rounded-[40px] border-none! p-0 shadow-none!">
        <CardContent className="flex flex-col gap-6 px-6 py-8 lg:p-12">
          <h2 className="h3 lg:h2">O katalogu</h2>
          <p className="paragraph-14 lg:paragraph-16 font-medium">
            Ovaj katalog smo izradili kako bismo vam olakšali potragu za informacijama. Ovdje su na
            jednom mjestu prikupljena sva prava i usluge, s ciljem da budu nadohvat ruke svakome tko
            ih treba.
          </p>
          <Link
            href="/o-katalogu"
            className="group paragraph-14 lg:paragraph-16 border-katalog-black flex items-center justify-between border-b pb-2 font-medium transition hover:opacity-80"
          >
            <span>Pročitaj više</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
