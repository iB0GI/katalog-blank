'use client'

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import { Check, Copy } from 'lucide-react'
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
    <div className="bg-katalog-white rounded-[8px] p-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {children}
        <span className="paragraph-14 font-semibold">{value}</span>
      </div>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy}>
            {copied ? <Check className="size-3.5 text-green-600" /> : <Copy className="size-3.5" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{copied ? 'Kopirano!' : 'Kopiraj'}</TooltipContent>
      </Tooltip>
    </div>
  )
}
