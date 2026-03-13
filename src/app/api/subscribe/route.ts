import { NextResponse } from 'next/server'
import { env } from '@/lib/env'
import z from 'zod'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const schema = z.object({
      email: z.email('Neispravan format email adrese.'),
    })

    const validation = schema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json({ message: validation.error.message }, { status: 400 })
    }

    const { email } = validation.data

    const API_KEY = env.MAILCHIMP_API_KEY
    const AUDIENCE_ID = env.MAILCHIMP_AUDIENCE_ID
    const DATACENTER = env.MAILCHIMP_API_SERVER

    if (!API_KEY || !AUDIENCE_ID || !DATACENTER) {
      return NextResponse.json(
        { message: 'Newsletter nije konfiguriran. Molimo kontaktirajte administratora.' },
        { status: 503 },
      )
    }

    const url = `https://${DATACENTER}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members/`

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `apikey ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email_address: email,
        status: 'subscribed',
      }),
    })

    const data = await response.json()

    if (response.ok) {
      return NextResponse.json({ message: 'Uspješno ste se prijavili!' }, { status: 200 })
    }

    if (data.title === 'Member Exists') {
      return NextResponse.json({ message: 'Ovaj email je već prijavljen.' }, { status: 400 })
    }

    return NextResponse.json(
      { message: data.detail || 'Greška kod Mailchimpa.' },
      { status: response.status || 500 },
    )
  } catch (err) {
    console.error('Newsletter Error:', err)
    return NextResponse.json({ message: 'Interna greška servera.' }, { status: 500 })
  }
}
