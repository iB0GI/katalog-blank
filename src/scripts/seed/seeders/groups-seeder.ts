import { getPayload } from 'payload'
import config from '@/payload.config'
import { isDuplicateError } from '../lib/is-duplicate-error'

export async function seedGroups() {
  const payload = await getPayload({ config })

  const groups = [
    {
      naziv: 'Institucionalna i zakonska prava na temelju invaliditeta',
      slug: 'institucionalna-i-zakonska-prava',
    },
    { naziv: 'Prava i usluge u zajednici', slug: 'prava-i-usluge-u-zajednici' },
    { naziv: 'Udruge osoba s invaliditetom u KAŽUP', slug: 'udruge-osoba-s-invaliditetom' },
  ]

  for (const group of groups) {
    try {
      await payload.create({
        collection: 'grupacija',
        data: group,
      })

      console.log('Created group:', group.naziv)
    } catch (err) {
      if (isDuplicateError(err, 'naziv')) {
        console.log('Group already exists:', group.naziv)
      } else {
        console.error('Error seeding group:', group.naziv, JSON.stringify(err, null, 2))
      }
    }
  }

  console.log('✅ All groups processed')
}
