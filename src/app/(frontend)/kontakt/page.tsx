import React from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ContactItem } from '@/components/contact-item'
import { Button } from '@/components/ui/button'
import { ExternalLinkIcon } from '@/components/icons/external-link'
import { ClockIcon } from '@/components/icons/clock'
import { PrinterIcon } from '@/components/icons/printer'
import { MailIcon } from '@/components/icons/mail'
import { PhoneIcon } from '@/components/icons/phone'
import { MapPinIcon } from '@/components/icons/map-pin'
import Link from 'next/link'
import type { Metadata } from 'next'

const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d697.3159874747859!2d15.5560823!3d45.494309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47643c30547d2b79%3A0xd1c3e8aa95bd288f!2sUdruga%20invalida%20rada%20grada%20Karlovca!5e0!3m2!1shr!2shr!4v1730851200000!5m2!1shr!2shr'

export const metadata: Metadata = {
  title: 'Kontakt',
  description: 'Kontakt informacije Saveza udruga osoba s invaliditetom Karlovačke županije.',
  alternates: {
    canonical: '/kontakt',
  },
  openGraph: {
    title: 'Kontakt',
    description: 'Kontakt informacije Saveza udruga osoba s invaliditetom Karlovačke županije.',
    url: '/kontakt',
  },
  twitter: {
    title: 'Kontakt',
    description: 'Kontakt informacije Saveza udruga osoba s invaliditetom Karlovačke županije.',
  },
}

export default function ContactPage() {
  return (
    <section className="bg-katalog-katalog-bg-katalog-white w-full">
      <div className="mx-auto max-w-[1440px] px-5 pt-5 pb-16 sm:px-6 lg:px-16 lg:pt-16">
        <div className="flex flex-col gap-4 lg:gap-8 lg:px-16 xl:flex-row xl:gap-16">
          {/* LEFT */}
          <div className="flex flex-col gap-8 lg:min-w-[560px]">
            <div className="flex flex-col gap-4">
              <h1 className="h2 lg:h1">Kontakt</h1>
              <p className="paragraph-14 lg:paragraph-16 text-katalog-black/70 font-medium">
                Za bilo kakve upite ili prijedloge slobodno nam se obratite.
              </p>
            </div>
            <TooltipProvider>
              <div className="bg-katalog-gray w-full rounded-[16px] p-6">
                <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-2">
                  <h3 className="paragraph-14 lg:paragraph-16 font-medium">
                    Savez Udruga osoba sa invaliditetom Karlovačke županije
                  </h3>
                  <Button
                    variant="ghost"
                    className="size-4.5! cursor-pointer p-0!"
                    asChild
                    aria-label="Otvori web stranicu SUOIKZ"
                  >
                    <Link href="https://suoikz.hr" target="_blank" rel="noopener noreferrer">
                      <ExternalLinkIcon className="size-3.5" />
                    </Link>
                  </Button>
                </div>
                <div className="text-katalog-black/70 mb-8 space-y-3 font-semibold lg:mb-27">
                  <div className="flex items-center gap-2">
                    <MapPinIcon className="size-3.5" />
                    <span>Banjavčićeva 20, 47000 Karlovac</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ClockIcon className="size-3.5" />
                    <span>Radno vrijeme: Pon - pet: 7:00 do 15:00h</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:gap-4">
                  <ContactItem value="047/615-062">
                    <PhoneIcon className="size-3 lg:size-3.5" />
                  </ContactItem>
                  <ContactItem value="047/612- 820">
                    <PhoneIcon className="size-3 lg:size-3.5" />
                  </ContactItem>
                  <ContactItem value="047/615-062">
                    <PrinterIcon className="size-3 lg:size-3.5" />
                  </ContactItem>
                  <ContactItem value="suoikz@gmail.com">
                    <MailIcon className="size-3 lg:size-3.5" />
                  </ContactItem>
                </div>
              </div>
            </TooltipProvider>
          </div>

          {/* RIGHT */}
          <div className="flex flex-1 overflow-hidden rounded-[16px]">
            <div className="embed-map-responsive">
              <div className="embed-map-container">
                <iframe
                  className="embed-map-frame"
                  title="Karta - Udruga invalida rada grada Karlovca"
                  src={MAP_EMBED_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <style>{`.embed-map-responsive{position:relative;text-align:right;width:100%;height:100%;padding-bottom:66.66666666666666%;}.embed-map-container{overflow:hidden;background:none!important;width:100%;height:100%;position:absolute;top:0;left:0;}.embed-map-frame{width:100%!important;height:100%!important;position:absolute;top:0;left:0;}`}</style>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
