'use client'
import * as React from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function NewsletterForm({ className, ...props }: React.ComponentProps<'form'>) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        const email = new FormData(form).get('email')
        console.log(email)
      }}
      className={`flex flex-col sm:flex-row gap-2 w-full max-w-2xl ${className}`}
      {...props}
    >
      <Input name="email" type="email" placeholder="Tvoj email" required />
      <Button type="submit" size="lg" className="bg-katalog-blue-button font-bold uppercase">
        POŠALJI
      </Button>
    </form>
  )
}
