import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Pruzatelji } from '@/payload-types'
import { isDuplicateError } from '../lib/is-duplicate-error'
import { createLexicalFromText } from '../lib/lexical'

type PruzateljiCreateData = Required<Pick<Pruzatelji, 'institucija'>> &
  Partial<Omit<Pruzatelji, 'id' | 'institucija' | 'updatedAt' | 'createdAt'>>

/**
 * Sample providers (pružatelji). institucija is required.
 */
const PROVIDERS = [
  {
    institucija: 'Centar za socijalnu skrb Karlovac',
    naziv: 'Centar za socijalnu skrb Karlovac',
    adresa: 'Vladimira Nazora 12',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '+385 47 615 000',
    mail: 'css.karlovac@czss.hr',
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Hrvatski zavod za zapošljavanje',
    naziv: 'Poslovnica Karlovac',
    adresa: 'Strossmayerova 1',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '+385 47 611 200',
    mail: null,
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Hrvatski zavod za mirovinsko osiguranje',
    naziv: 'Poslovnica Karlovac',
    adresa: 'Strossmayerova 10',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: null,
    mail: null,
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Porezna uprava',
    naziv: 'Ured Karlovac',
    adresa: 'Trg hrvatskih velikana 1',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: null,
    mail: null,
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Udruga osoba s invaliditetom Karlovačke županije',
    naziv: 'Udruga osoba s invaliditetom Karlovačke županije',
    adresa: 'Frane Petrića 1',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '+385 47 612 345',
    mail: 'suoikz@gmail.com',
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Hrvatski zavod za zdravstveno osiguranje',
    naziv: 'Područna služba Karlovac',
    adresa: 'Vladimira Nazora 14',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '+385 47 491 100',
    mail: null,
    link: 'https://www.hzzo.hr',
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Ministarstvo mora, prometa i infrastrukture',
    naziv: 'Ministarstvo mora, prometa i infrastrukture',
    adresa: 'Prisavlje 14',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    telefon: '+385 1 378 1111',
    mail: 'info@mppi.hr',
    link: 'https://mmpi.gov.hr',
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Općinski sud u Karlovcu',
    naziv: 'Općinski sud u Karlovcu',
    adresa: 'Strossmayerova 16',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '+385 47 615 800',
    mail: 'opcinski.sud.karlovac@pravosudje.hr',
    link: 'https://www.pravosudje.hr',
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Gradski muzej Karlovac',
    naziv: 'Gradski muzej Karlovac',
    adresa: 'Strossmayerova 7',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '+385 47 615 980',
    mail: 'info@gmka.hr',
    link: 'https://www.gmka.hr',
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Turistička zajednica Karlovačke županije',
    naziv: 'Turistička zajednica Karlovačke županije',
    adresa: 'Kralja Tomislava 9',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '+385 47 615 310',
    mail: 'info@karlovac-tourism.hr',
    link: 'https://www.karlovac-tourism.hr',
    predsjednik: null,
    tajnica: null,
  },
  {
    institucija: 'Sportsko rekreativni centar LABRADOR',
    naziv: 'Sportsko rekreativni centar LABRADOR',
    adresa: 'Šetalište kneza Branimira 2',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '+385 47 615 200',
    mail: 'labrador@labrador.hr',
    predsjednik: null,
    tajnica: null,
  },
]

export async function seedProviders() {
  const payload = await getPayload({ config })

  for (const item of PROVIDERS) {
    try {
      const existing = await payload.find({
        collection: 'pruzatelji',
        where: { institucija: { equals: item.institucija } },
        limit: 1,
      })

      if (existing.docs[0]) {
        console.log('Provider already exists:', item.institucija)
        continue
      }

      const data: PruzateljiCreateData = {
        institucija: item.institucija,
        adresa: item.adresa ?? undefined,
        mjesto: item.mjesto ?? undefined,
        'postanski-broj': item['postanski-broj'] ?? undefined,
        telefon: item.telefon ?? undefined,
        mail: item.mail ?? undefined,
        'uvjeti-pruzanja-usluge': createLexicalFromText(
          'Obratite se izravno u ustanovu za detalje o uvjetima pružanja usluge.',
        ),
        'radno-vrijeme-tekst': createLexicalFromText('Pon–Pet 8–16h'),
      }
      if (item.naziv != null) data.naziv = item.naziv
      if (item.predsjednik != null) data.predsjednik = item.predsjednik
      if (item.tajnica != null) data.tajnica = item.tajnica
      if ((item as { link?: string }).link != null) data.link = (item as { link: string }).link

      await payload.create({
        collection: 'pruzatelji',
        data,
      })

      console.log('Created provider:', item.institucija)
    } catch (err) {
      if (isDuplicateError(err, 'institucija')) {
        console.log('Provider already exists:', item.institucija)
      } else {
        console.error(
          'Error seeding provider:',
          item.institucija,
          JSON.stringify(err, null, 2),
        )
      }
    }
  }

  console.log('✅ All providers processed')
}
