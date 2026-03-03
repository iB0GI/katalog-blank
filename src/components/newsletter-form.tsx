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
      className={`flex w-full max-w-2xl flex-col gap-2 sm:flex-row ${className}`}
      {...props}
    >
      <Input
        name="email"
        type="email"
        className="placeholder:text-katalog-black! shadow-large paragraph-20! h-14 px-8! font-medium!"
        placeholder="Tvoj email "
        required
      />
      <Button
        type="submit"
        size="lg"
        className="bg-katalog-blue-button hover:bg-katalog-blue-button/80! shadow-large! h-14 px-8! py-4.5! font-bold uppercase"
      >
        POŠALJI
      </Button>
    </form>
  )
}
