'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { ShareIcon } from '@/components/icons/share'
import { CopyIcon } from '@/components/icons/copy'
import { ArrowUpRightIcon } from '@/components/icons/arrow-up-right'
import { Check } from 'lucide-react'
import Link from 'next/link'

import { FacebookIcon } from '@/components/icons/facebook'
import { LinkedInIcon } from '@/components/icons/linkedin'
import { TwitterIcon } from '@/components/icons/twitter'
import { WhatsAppIcon } from '@/components/icons/whatsapp'
import { ViberIcon } from '@/components/icons/viber'
import { MailIcon } from '@/components/icons/mail'
import { XIcon } from '@/components/icons/x'

export function ShareDialog() {
  const [copied, setCopied] = useState(false)
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy!', err)
    }
  }

  const shareOptions = [
    {
      name: 'Facebook',
      icon: FacebookIcon,
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
    },
    {
      name: 'LinkedIn',
      icon: LinkedInIcon,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
    },
    {
      name: 'X (Twitter)',
      icon: TwitterIcon,
      href: `https://twitter.com/intent/tweet?url=${shareUrl}`,
    },
    { name: 'WhatsApp', icon: WhatsAppIcon, href: `https://wa.me/?text=${shareUrl}` },
    { name: 'Viber', icon: ViberIcon, href: `viber://forward?text=${shareUrl}` },
    { name: 'Email', icon: MailIcon, href: `mailto:?body=${shareUrl}` },
  ]

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="secondary"
          size="icon-sm"
          className="bg-katalog-gray hover:bg-katalog-black/20 rounded-full"
          aria-label="Podijeli"
        >
          <ShareIcon className="size-4.5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[528px] gap-0! rounded-[28px] p-8 sm:p-10 lg:rounded-[40px] lg:p-12 [&>button]:hidden">
        <DialogHeader className="gap-0">
          <DialogTitle className="h2! text-left font-bold">Podijeli</DialogTitle>
          <DialogClose>
            <XIcon
              data-slot="dialog-close"
              className="absolute top-7 right-7 size-4 cursor-pointer"
            />
            <span className="sr-only">Zatvori</span>
          </DialogClose>
        </DialogHeader>

        <div className="mt-6 flex flex-col gap-4">
          {shareOptions.map((option) => (
            <Link
              key={option.name}
              href={option.href}
              title={`Podijeli na ${option.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group hover:border-katalog-black border-katalog-black/30 flex items-center justify-between border-b pb-2"
            >
              <div className="flex items-center gap-2">
                <option.icon className="size-6" />
                <span className="paragraph-16 font-medium">{option.name}</span>
              </div>
              <ArrowUpRightIcon className="text-katalog-black/70 group-hover:text-katalog-black size-3" />
            </Link>
          ))}

          <button
            type="button"
            onClick={handleCopy}
            title="Kopiraj link"
            aria-label="Kopiraj link stranice"
            className="group hover:border-katalog-black border-katalog-black/30 flex cursor-pointer items-center justify-between border-b pb-2"
          >
            <div className="flex items-center gap-2">
              <div className="bg-katalog-black flex size-6 items-center justify-center rounded-full text-white">
                <CopyIcon className="size-3" />
              </div>
              <span className="paragraph-16 font-medium">Kopiraj link</span>
            </div>
            {copied ? (
              <Check className="size-4 text-green-600" />
            ) : (
              <CopyIcon className="text-katalog-black/70 group-hover:text-katalog-black size-3.5" />
            )}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
