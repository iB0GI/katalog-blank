'use client'
import { AboutCatalog } from '@/components/about-catalog'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d697.3159874747859!2d15.5560823!3d45.494309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47643c30547d2b79%3A0xd1c3e8aa95bd288f!2sUdruga%20invalida%20rada%20grada%20Karlovca!5e0!3m2!1shr!2shr!4v1730851200000!5m2!1shr!2shr'

export function Footer({ className, ...props }: React.ComponentProps<'footer'>) {
  const pathname = usePathname()
  const showMap = pathname !== '/kontakt'

  return (
    <footer aria-label="Podnožje" className={`bg-katalog-gray mt-0 py-16 ${className}`} {...props}>
      <div className="mx-auto max-w-[1440px] sm:px-6 lg:px-16">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-4 lg:flex-row">
            {showMap && (
              <div className="relative min-h-[300px] w-full overflow-hidden rounded-[40px] lg:min-h-0 lg:min-w-0 lg:flex-3 lg:basis-0">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  title="Karta - Udruga invalida rada grada Karlovca"
                  src={MAP_EMBED_SRC}
                  loading="lazy"
                  width="600"
                  height="400"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
            <div className="w-full lg:min-w-0 lg:flex-2 lg:basis-0">
              <AboutCatalog />
            </div>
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
