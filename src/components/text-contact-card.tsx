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
import { cn } from '@/lib/utils'
import { extractTextFromLexical } from '@/utils/extract-from-lexical'

interface TextContactCardProps {
  institucija?: string | null
  adresa?: string | null
  mjesto?: string | null
  postanskiBroj?: string | null
  predsjednik?: string | null
  tajnik?: string | null
  uvjetiPružanjaUsluge?: SerializedEditorState | null
  radnoVrijemeTekst?: SerializedEditorState | null
  telefon?: string | null
  telefon2?: string | null
  fax?: string | null
  mail?: string | null
  link?: string | null
}

export function TextContactCard({
  institucija = '',
  adresa = '',
  mjesto = '',
  postanskiBroj = '',
  predsjednik = '',
  tajnik = '',
  uvjetiPružanjaUsluge = null,
  radnoVrijemeTekst = null,
  telefon = '',
  telefon2 = '',
  fax = '',
  mail = '',
  link = '',
}: TextContactCardProps) {
  const fullAddress = [adresa, postanskiBroj, mjesto]
    .filter((val): val is string => Boolean(val))
    .join(', ')

  const hasUvjeti =
    uvjetiPružanjaUsluge != null && extractTextFromLexical(uvjetiPružanjaUsluge).trim() !== ''
  const hasRadnoVrijeme =
    radnoVrijemeTekst != null && extractTextFromLexical(radnoVrijemeTekst).trim() !== ''

  return (
    <TooltipProvider>
      <div className="bg-katalog-gray flex w-full flex-col gap-6 rounded-[16px] p-6">
        <div className="flex flex-col gap-4">
          <div
            className={cn(
              'flex flex-wrap items-center gap-x-2 gap-y-2',
              'lg:flex-row lg:items-center',
            )}
          >
            {institucija && (
              <h3 className="paragraph-16 lg:paragraph-18 leading-tight font-bold">
                {institucija}
              </h3>
            )}

            {link && (
              <Button
                variant="ghost"
                className="size-4.5! cursor-pointer p-0!"
                asChild
                aria-label={`Otvori web stranicu ${institucija || 'pružatelja'}`}
              >
                <a href={link} target="_blank" rel="noopener noreferrer">
                  <ExternalLinkIcon className="size-3.5" />
                </a>
              </Button>
            )}
          </div>

          <div className={cn('flex flex-wrap items-center gap-x-4 gap-y-2 lg:gap-x-6')}>
            {fullAddress && (
              <div className="text-katalog-black/70 flex items-center gap-2">
                <MapPinIcon className="size-2.5 shrink-0 lg:size-3" />
                <span className="paragraph-12 lg:paragraph-14 font-semibold">{fullAddress}</span>
              </div>
            )}

            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {predsjednik && (
                <div className="text-katalog-black/70 flex items-center gap-2">
                  <UserIcon className="size-2.5 shrink-0 lg:size-3" />
                  <span className="paragraph-12 lg:paragraph-14 font-semibold">
                    Predsjednik: {predsjednik}
                  </span>
                </div>
              )}

              {tajnik && (
                <div className="text-katalog-black/70 flex items-center gap-2">
                  <UserIcon className="size-2.5 shrink-0 lg:size-3" />
                  <span className="paragraph-12 lg:paragraph-14 font-semibold">
                    Tajnik: {tajnik}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:gap-4">
          {telefon && (
            <ContactItem value={telefon}>
              <PhoneIcon className="size-3 lg:size-3.5" />
            </ContactItem>
          )}

          {telefon2 && (
            <ContactItem value={telefon2}>
              <PhoneIcon className="size-3 lg:size-3.5" />
            </ContactItem>
          )}

          {fax && (
            <ContactItem value={fax}>
              <PrinterIcon className="size-3 lg:size-3.5" />
            </ContactItem>
          )}

          {mail && (
            <ContactItem value={mail}>
              <MailIcon className="size-3 lg:size-3.5" />
            </ContactItem>
          )}
        </div>

        {hasUvjeti && uvjetiPružanjaUsluge && (
          <div className="flex flex-col gap-2.5">
            <span className="text-katalog-black/70 paragraph-16 font-bold">Uvjeti:</span>
            <RichText lexicalData={uvjetiPružanjaUsluge} />
          </div>
        )}
        {hasRadnoVrijeme && radnoVrijemeTekst && (
          <div className="flex flex-col gap-2.5">
            <span className="text-katalog-black/70 paragraph-16 font-bold">Radno vrijeme:</span>
            <RichText lexicalData={radnoVrijemeTekst} />
          </div>
        )}
      </div>
    </TooltipProvider>
  )
}
