import Link from 'next/link'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

export function NavMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="lg" className="px-6! font-semibold">
          <Menu className="h-6 w-6" />
          Katalog
        </Button>
      </SheetTrigger>
      <SheetContent
        className="w-full bg-katalog-white text-black ml-[calc((100vw-1440px)/2+30px)] mt-4"
        side="left"
      >
        <SheetHeader>
          <SheetTitle className="text-left">Katalog</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-3">
          <Link
            className="block px-3 py-2 rounded-md text-20px-semibold transition-colors"
            href="/"
          >
            Katalog
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  )
}
