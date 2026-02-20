import { AboutCatalog } from '@/components/about-catalog'
import { NewsletterDiv } from '@/components/newsletter-div'
import Link from 'next/link'

export function Footer({ className, ...props }: React.ComponentProps<'footer'>) {
  return (
    <footer className={`bg-katalog-gray py-16 mt-16 ${className}`} {...props}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col lg:flex-row gap-8 lg:items-stretch">
            <NewsletterDiv className="w-full lg:w-3/5 h-full" />
            <AboutCatalog className="w-full lg:w-2/5 h-full" />
          </div>
          <div className="flex flex-row justify-between">
            <p className="paragraph-16">
              &copy; SUOIKZ, {new Date().getFullYear()}. Sva prava pridržana.
            </p>
            <div className="space-x-4">
              <Link className="paragraph-16 hover:underline" href="/politika-privatnosti">
                Politika privatnosti
              </Link>
              <Link className="paragraph-16 hover:underline" href="/uvjeti-koristenja">
                Uvjeti korištenja
              </Link>
              <Link className="paragraph-16 hover:underline" href="/politika-kolacica">
                Politika kolačića
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
