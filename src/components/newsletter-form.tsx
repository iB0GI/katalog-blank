'use client'

import * as React from 'react'
import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const formSchema = z.object({
  email: z.email({
    message: 'Molimo unesite valjanu e-mail adresu.',
  }),
})

export function NewsletterForm({ className, ...props }: React.ComponentProps<'div'>) {
  const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true)
    setServerError(null)

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        body: JSON.stringify(values),
        headers: { 'Content-Type': 'application/json' },
      })

      const data = await res.json()

      if (res.ok) {
        setShowSuccess(true)
        form.reset()
        setTimeout(() => setShowSuccess(false), 5000)
        return
      }

      const errorText =
        res.status === 400
          ? data.message || 'Korisnik već prijavljen.'
          : data.message || 'Došlo je do pogreške.'

      setServerError(errorText)
    } catch (err) {
      setServerError('Greška u povezivanju.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex w-full flex-col gap-2" {...props}>
      {showSuccess ? (
        <div className="text-katalog-black/70 bg-katalog-green-hover shadow-large animate-in fade-in zoom-in-95 flex flex-col gap-4 rounded-[16px] p-8 text-center font-medium duration-500">
          <p className="paragraph-20 font-medium">Uspjeh!</p>
          <p className="paragraph-16 mx-auto line-clamp-2 max-w-[240px]">
            Ovom prijavom uspješno ste se pretplatili na naše e-obavijesti.
          </p>
        </div>
      ) : (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className={`flex w-full flex-col gap-2 sm:flex-row ${className}`}
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="w-full space-y-0" hasDescription={false}>
                  <Label htmlFor="newsletter-email" className="sr-only">
                    E-mail adresa
                  </Label>
                  <FormControl>
                    <Input
                      id="newsletter-email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="Tvoj email"
                      disabled={loading}
                      className="placeholder:text-katalog-black! shadow-large paragraph-16 lg:paragraph-20! h-[54px] w-full px-8! font-medium! lg:h-[60px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-katalog-error px-2 pt-1" />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="bg-katalog-blue-button paragraph-16! lg:paragraph-18! hover:bg-katalog-blue-button/80! shadow-large! h-[54px]! cursor-pointer px-8! py-4.5! font-bold uppercase lg:h-[60px]!"
            >
              {loading ? 'SLANJE...' : 'POŠALJI'}
            </Button>
          </form>
        </Form>
      )}

      {!showSuccess && serverError && (
        <div className="text-katalog-error paragraph-16 animate-in slide-in-from-top-1 flex flex-col gap-2 px-2">
          <p>
            {serverError} Probajte ponovo ili nam se javite za pomoć na{' '}
            <span className="underline">suoikz@gmail.com</span>
          </p>
        </div>
      )}
    </div>
  )
}
