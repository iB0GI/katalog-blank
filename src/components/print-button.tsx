'use client'

import { Button } from '@/components/ui/button'
import { PrinterIcon } from '@/components/icons/printer'

export function PrintButton() {
  return (
    <Button
      variant="secondary"
      size="icon-sm"
      onClick={() => window.print()}
      aria-label="Ispiši stranicu"
      className="bg-katalog-gray hover:bg-katalog-black/20 rounded-full print:hidden"
    >
      <PrinterIcon className="size-4.5" />
    </Button>
  )
}
