import { Button } from '@/components/ui/button'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ExternalLink, MapPin, Phone, Mail, Printer } from 'lucide-react'
import { ContactItem } from '@/components/contact-item'
import { RichText } from '@/lib/payload/components/rich-text'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

interface TextContactCardProps {
  institucija?: string
  adresa?: string
  mjesto?: string
  postanskiBroj?: string
  uvjetiPružanjaUsluge?: SerializedEditorState | null
  radnoVrijemeTekst?: SerializedEditorState | null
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
      <div className="bg-katalog-gray w-full space-y-4 rounded-[16px] p-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <h3 className="paragraph-18 font-bold">{institucija}</h3>

          {link && (
            <Button variant="ghost" size="icon" className="shrink-0" asChild>
              <a href={link} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-4" />
              </a>
            </Button>
          )}
        </div>

        {/* Address */}
        {fullAddress && (
          <div className="flex items-center gap-2">
            <MapPin className="size-4" />
            <span className="paragraph-14">{fullAddress}</span>
          </div>
        )}

        {/* Working hours / description */}
        {uvjetiPružanjaUsluge && <RichText lexicalData={uvjetiPružanjaUsluge} />}
        {radnoVrijemeTekst && <RichText lexicalData={radnoVrijemeTekst} />}

        {/* Contact items */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {telefon && (
            <ContactItem value={telefon}>
              <Phone className="size-3.5" />
            </ContactItem>
          )}

          {telefon2 && (
            <ContactItem value={telefon2}>
              <Phone className="size-3.5" />
            </ContactItem>
          )}

          {fax && (
            <ContactItem value={fax}>
              <Printer className="size-3.5" />
            </ContactItem>
          )}

          {mail && (
            <ContactItem value={mail}>
              <Mail className="size-3.5" />
            </ContactItem>
          )}
        </div>
      </div>
    </TooltipProvider>
  )
}
