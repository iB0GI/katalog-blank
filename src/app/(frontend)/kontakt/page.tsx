import React from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ContactItem } from '@/components/contact-item'
import { Button } from '@/components/ui/button'
import { ExternalLink, MapPin, Clock, Phone, Printer, Mail, Copy, Check } from 'lucide-react'

export default function ContactPage() {
  return (
    <section className="bg-katalog-katalog-bg-katalog-white w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 pt-16">
        <div className="flex flex-col lg:flex-row gap-16 lg:px-16">
          {/* LEFT */}
          <div className="flex flex-col gap-8 lg:min-w-[560px]">
            <div className="flex flex-col gap-4">
              <h1 className="h1">Kontakt</h1>
              <p className="paragraph-16">
                Za bilo kakve upite ili prijedloge slobodno nam se obratite.
              </p>
            </div>
            <TooltipProvider>
              <div className="bg-katalog-gray rounded-[16px] p-6 w-full">
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="paragraph-16">
                    Savez Udruga osoba sa invaliditetom Karlovačke županije
                  </h3>
                  {/* //TODO implement share */}
                  <Button variant="ghost" size="icon-xs" className="shrink-0 p-0">
                    <ExternalLink className="size-4" />
                  </Button>
                </div>
                <div className="space-y-3 mb-27">
                  <div className="flex items-center gap-2">
                    <MapPin className="size-3.5" />
                    <span>Banjavčićeva 20, 47000 Karlovac</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="size-3.5" />
                    <span>Radno vrijeme: Pon - pet: 7:00 do 15:00h</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ContactItem value="047/615-062">
                    <Phone className="size-3.5" />
                  </ContactItem>
                  <ContactItem value="047/612- 820">
                    <Phone className="size-3.5" />
                  </ContactItem>
                  <ContactItem value="047/615-062">
                    <Printer className="size-3.5" />
                  </ContactItem>
                  <ContactItem value="suoikz@gmail.com">
                    <Mail className="size-3.5" />
                  </ContactItem>
                </div>
              </div>
            </TooltipProvider>
          </div>

          {/* RIGHT */}
          <div className="flex flex-1 rounded-[16px] overflow-hidden">
            <div className="embed-map-responsive ">
              <div className="embed-map-container">
                <iframe
                  className="embed-map-frame"
                  src="https://maps.google.com/maps?width=560&height=466&hl=en&q=Ul.%20Ivana%20Banjav%C4%8Di%C4%87a%2020&t=&z=17&ie=UTF8&iwloc=B&output=embed"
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
