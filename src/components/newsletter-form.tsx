'use client'
import * as React from 'react'
import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function NewsletterForm({ className, ...props }: React.ComponentProps<'form'>) {
  const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (showSuccess) {
      timer = setTimeout(() => {
        setShowSuccess(false)
      }, 5000)
    }
    return () => clearTimeout(timer)
  }, [showSuccess])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        body: JSON.stringify({ email }),
        headers: { 'Content-Type': 'application/json' },
      })

      const data = await res.json()

      if (res.ok) {
        setShowSuccess(true)
        setMessage(null)
        // Reset the form values
        if (e.target instanceof HTMLFormElement) {
          e.target.reset()
        }
        return
      }

      const errorText =
        res.status === 400
          ? data.message || 'Korisnik već prijavljen.'
          : data.message || 'Došlo je do pogreške.'

      setMessage({ text: errorText, type: 'error' })
      setTimeout(() => setMessage(null), 5000)
    } catch (err) {
      setMessage({ text: 'Greška u povezivanju.', type: 'error' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex w-full flex-col gap-2">
      {showSuccess ? (
        <div className="text-katalog-black/70 bg-katalog-green-hover shadow-large animate-in fade-in zoom-in-95 flex flex-col gap-4 rounded-[16px] p-8 text-center font-medium duration-500">
          <p className="paragraph-20">Uspjeh!</p>
          <p className="paragraph-16 mx-auto line-clamp-2 max-w-[240px]">
            Ovom prijavom uspješno ste se pretplatili na naše e-obavijesti.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className={`flex w-full flex-col gap-2 sm:flex-row ${className}`}
          {...props}
        >
          <Input
            name="email"
            type="email"
            className="placeholder:text-katalog-black! shadow-large paragraph-16 lg:paragraph-20! h-14 w-full px-8! font-medium!"
            placeholder="Tvoj email"
            required
            disabled={loading}
          />
          <Button
            type="submit"
            size="lg"
            disabled={loading}
            className="bg-katalog-blue-button paragraph-16! lg:paragraph-18! hover:bg-katalog-blue-button/80! shadow-large! h-14 cursor-pointer px-8! py-4.5! font-bold uppercase"
          >
            {loading ? 'SLANJE...' : 'POŠALJI'}
          </Button>
        </form>
      )}

      {!showSuccess && message && (
        <div className="text-katalog-error paragraph-16 animate-in slide-in-from-top-1 line-clamp-2 flex flex-col gap-2 px-2">
          <p>{message.text} Probajte ponovo ili nam se javite za pomoć na suoikz@gmail.com</p>
        </div>
      )}
    </div>
  )
}
