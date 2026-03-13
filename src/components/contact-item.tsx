'use client'

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import { CopyIcon } from '@/components/icons/copy'
import { Check } from 'lucide-react'
import { useState } from 'react'
interface ContactItemProps {
  children: React.ReactNode
  value: string
}

export function ContactItem({ children, value }: ContactItemProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy!', err)
    }
  }

  return (
    <div className="bg-katalog-white flex items-center justify-between rounded-[8px] p-4">
      <div className="flex items-center gap-2">
        {children}
        <span className="paragraph-12 lg:paragraph-14 line-clamp-2 font-semibold">{value}</span>
      </div>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            className="size-3! cursor-pointer p-0 lg:size-3.5!"
            onClick={handleCopy}
            aria-label={copied ? 'Kopirano' : `Kopiraj ${value}`}
          >
            {copied ? (
              <Check className="size-3 text-green-600 lg:size-3.5" />
            ) : (
              <CopyIcon className="size-3 lg:size-3.5" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{copied ? 'Kopirano!' : 'Kopiraj'}</TooltipContent>
      </Tooltip>
    </div>
  )
}
