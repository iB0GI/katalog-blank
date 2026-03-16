import { AboutCatalog } from '@/components/about-catalog'
import { NewsletterDiv } from '@/components/newsletter-div'
import Link from 'next/link'

export function Footer({ className, ...props }: React.ComponentProps<'footer'>) {
  return (
    <footer aria-label="Podnožje" className={`bg-katalog-gray mt-0 py-16 ${className}`} {...props}>
      <div className="mx-auto max-w-[1440px] sm:px-6 lg:px-16">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-4 lg:gap-8 xl:grid xl:grid-cols-[3fr_2fr] xl:items-stretch">
            <NewsletterDiv className="w-full xl:h-full" />
            <AboutCatalog className="w-full xl:h-full" />
          </div>
          <div className="flex flex-col justify-between gap-4 px-5 lg:flex-row lg:gap-0 lg:px-0">
            <p className="paragraph-16 font-medium">
              &copy; SUOIKZ, {new Date().getFullYear()}. Sva prava pridržana.
            </p>
            <div className="paragraph-16 flex flex-col gap-4 font-medium lg:flex-row">
              <Link className="hover:underline" href="/politika-privatnosti">
                Politika privatnosti
              </Link>
              <Link className="hover:underline" href="/uvjeti-koristenja">
                Uvjeti korištenja
              </Link>
              <Link className="hover:underline" href="/politika-kolacica">
                Politika kolačića
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
