import { Button } from '@/components/ui/button'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ContactItem } from '@/components/contact-item'
import { RichText } from '@/lib/payload/components/rich-text'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { MapPinIcon } from '@/components/icons/map-pin'
import { ExternalLinkIcon } from '@/components/icons/external-link'
import { PhoneIcon } from '@/components/icons/phone'
import { PrinterIcon } from '@/components/icons/printer'
import { MailIcon } from '@/components/icons/mail'
import { UserIcon } from '@/components/icons/user'

interface TextContactCardProps {
  institucija?: string
  adresa?: string
  mjesto?: string
  postanskiBroj?: string
  predsjednik: string
  tajnik: string
  uvjetiPružanjaUsluge: SerializedEditorState | null
  radnoVrijemeTekst: SerializedEditorState | null
  telefon?: string
  telefon2?: string
  fax?: string
  mail?: string
  link?: string
}

export function TextContactCard({
  institucija,
  adresa,
  mjesto,
  postanskiBroj,
  predsjednik,
  tajnik,
  uvjetiPružanjaUsluge,
  radnoVrijemeTekst,
  telefon,
  telefon2,
  fax,
  mail,
  link,
}: TextContactCardProps) {
  const fullAddress = [adresa, postanskiBroj, mjesto].filter(Boolean).join(', ')

  return (
    <TooltipProvider>
      <div className="bg-katalog-gray flex w-full flex-col gap-6 rounded-[16px] p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <h3 className="paragraph-18 font-bold">{institucija}</h3>

            {link && (
              <Button variant="ghost" size="icon" className="shrink-0" asChild>
                <a href={link} target="_blank" rel="noopener noreferrer">
                  <ExternalLinkIcon className="size-3.5" />
                </a>
              </Button>
            )}
          </div>

          <div className="flex flex-row gap-4">
            {fullAddress && (
              <div className="text-katalog-black/70 flex items-center gap-2">
                <MapPinIcon className="size-3" />
                <span className="paragraph-14 font-semibold">{fullAddress}</span>
              </div>
            )}
            {predsjednik && (
              <div className="text-katalog-black/70 flex items-center gap-2">
                <UserIcon className="size-3" />
                <span className="paragraph-14 font-semibold">{predsjednik}</span>
              </div>
            )}
            {tajnik && (
              <div className="text-katalog-black/70 flex items-center gap-2">
                <UserIcon className="size-3" />
                <span className="paragraph-14 font-semibold">{tajnik}</span>
              </div>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {telefon && (
            <ContactItem value={telefon}>
              <PhoneIcon className="size-3.5" />
            </ContactItem>
          )}

          {telefon2 && (
            <ContactItem value={telefon2}>
              <PhoneIcon className="size-3.5" />
            </ContactItem>
          )}

          {fax && (
            <ContactItem value={fax}>
              <PrinterIcon className="size-3.5" />
            </ContactItem>
          )}

          {mail && (
            <ContactItem value={mail}>
              <MailIcon className="size-3.5" />
            </ContactItem>
          )}
        </div>

        {uvjetiPružanjaUsluge && (
          <div className="flex flex-col gap-2.5">
            <span className="text-katalog-black/70 paragraph-16 font-bold">Uvjeti:</span>
            <RichText lexicalData={uvjetiPružanjaUsluge} />
          </div>
        )}
        {radnoVrijemeTekst && (
          <div className="flex flex-col gap-2.5">
            <span className="text-katalog-black/70 paragraph-16 font-bold">Radno vrijeme:</span>
            <RichText lexicalData={radnoVrijemeTekst} />
          </div>
        )}
      </div>
    </TooltipProvider>
  )
}
