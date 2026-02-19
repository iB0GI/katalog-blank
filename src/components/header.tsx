import Link from 'next/link'
import { NavMenu } from '@/components/nav-menu'
import { Button } from '@/components/ui/button'

export function Header({ className, ...props }: React.ComponentProps<'nav'>) {
  return (
    // <nav className={`sticky top-0 z-50 bg-katalog-white shadow-sm ${className}`} {...props}>
    <nav className={className} {...props}>
      <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-16 lg:py-4">
        <div className="flex items-center justify-between">
          <NavMenu />
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="outline" size="lg" className="text-sm font-semibold">
              <Link href="/o-katalogu">O katalogu</Link>
            </Button>
            <Button variant="outline" size="lg" className="text-sm font-semibold">
              <Link href="/kontakt">Kontakt</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
