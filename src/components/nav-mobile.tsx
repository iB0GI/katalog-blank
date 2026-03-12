'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { MenuIcon } from '@/components/icons/menu'
import { XIcon } from '@/components/icons/x'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function MobileNav() {
  const [openValue, setOpenValue] = useState<string>('')
  const [lastScrollY, setLastScrollY] = useState(0)
  const pathname = usePathname()
  const isOpen = openValue === 'mobile-menu'

  useEffect(() => {
    setOpenValue('')
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (isOpen && currentScrollY > lastScrollY && currentScrollY > 50) {
        setOpenValue('')
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isOpen, lastScrollY])

  return (
    <Accordion
      type="single"
      collapsible
      value={openValue}
      onValueChange={setOpenValue}
      className="w-full border-none lg:hidden"
    >
      <AccordionItem value="mobile-menu" className="border-none">
        <AccordionTrigger className="p-0 hover:no-underline [&>svg]:hidden">
          <Button
            variant="outline"
            size="icon"
            asChild
            className={`shadow-large size-9 rounded-[8px] transition-all duration-300 sm:size-11.5 ${
              isOpen
                ? 'bg-katalog-black border-katalog-black hover:bg-katalog-black/80 hover:border-katalog-black/80'
                : 'bg-katalog-white hover:bg-katalog-gray'
            }`}
          >
            <div className="relative flex items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <XIcon className="text-katalog-white size-3 shrink-0 sm:size-3.5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MenuIcon className="text-katalog-black size-3 shrink-0 sm:size-3.5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Button>
        </AccordionTrigger>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="shadow-large absolute top-full left-0 w-full overflow-hidden"
            >
              <div className="bg-katalog-gray border-katalog-gray/50 flex flex-col gap-6 rounded-b-[32px] border-t px-8 pt-13 pb-8">
                <div className="flex flex-col gap-3">
                  <Button
                    asChild
                    variant="outline"
                    className="shadow-small bg-katalog-white h-11 w-full rounded-[8px] font-semibold transition-transform active:scale-95"
                  >
                    <Link href="/o-katalogu">O katalogu</Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="shadow-small bg-katalog-white h-11 w-full rounded-[8px] font-semibold transition-transform active:scale-95"
                  >
                    <Link href="/kontakt">Kontakt</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </AccordionItem>
    </Accordion>
  )
}
