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

export default function ContactPage() {
  return (
    <section className="bg-katalog-katalog-bg-katalog-white w-full">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 sm:px-6 lg:px-16">
        <div className="flex flex-col gap-16 lg:flex-row lg:px-16">
          {/* LEFT */}
          <div className="flex flex-col gap-8 lg:min-w-[560px]">
            <div className="flex flex-col gap-4">
              <h1 className="h1">Kontakt</h1>
              <p className="paragraph-16">
                Za bilo kakve upite ili prijedloge slobodno nam se obratite.
              </p>
            </div>
            <TooltipProvider>
              <div className="bg-katalog-gray w-full rounded-[16px] p-6">
                <div className="mb-4 flex items-center">
                  <h3 className="paragraph-16">
                    Savez Udruga osoba sa invaliditetom Karlovačke županije
                  </h3>
                  <Button variant="ghost" size="icon-sm" className="shrink-0" asChild>
                    <Link href="https://suoikz.hr" target="_blank" rel="noopener noreferrer">
                      <ExternalLinkIcon className="fill-katalog-black size-3.5" />
                    </Link>
                  </Button>
                </div>
                <div className="mb-27 space-y-3">
                  <div className="flex items-center gap-2">
                    <MapPinIcon className="size-3.5" />
                    <span>Banjavčićeva 20, 47000 Karlovac</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ClockIcon className="size-3.5" />
                    <span>Radno vrijeme: Pon - pet: 7:00 do 15:00h</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <ContactItem value="047/615-062">
                    <PhoneIcon className="size-3.5" />
                  </ContactItem>
                  <ContactItem value="047/612- 820">
                    <PhoneIcon className="size-3.5" />
                  </ContactItem>
                  <ContactItem value="047/615-062">
                    <PrinterIcon className="size-3.5" />
                  </ContactItem>
                  <ContactItem value="suoikz@gmail.com">
                    <MailIcon className="size-3.5" />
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
                  src="https://maps.google.com/maps?width=560&height=466&hl=en&q=Banjav%C4%8Di%C4%87eva%2020%2C%2047000%20Karlovac&t=&z=17&ie=UTF8&iwloc=B&output=embed"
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
