import { getPayload } from 'payload'
import config from '@/payload.config'
import { isDuplicateError } from '../lib/is-duplicate-error'

export async function seedPersonStatuses() {
  const payload = await getPayload({ config })

  const personStatuses = [
    { naziv: 'Osoba s invaliditetom' },
    { naziv: 'Osoba oštećena vida' },
    { naziv: 'Osoba oštećena sluha' },
    { naziv: 'Osoba s tjelesnim invaliditetom' },
    { naziv: 'Osoba s intelektualnim teškoćama' },
    { naziv: 'Dijete s teškoćama u razvoju' },
    { naziv: 'Roditelj njegovatelj' },
    { naziv: 'Član obitelji osobe s invaliditetom' },
  ]

  for (const personStatus of personStatuses) {
    try {
      await payload.create({
        collection: 'status-osobe',
        data: personStatus,
      })

      console.log('Created personStatus:', personStatus.naziv)
    } catch (err) {
      if (isDuplicateError(err, 'naziv')) {
        console.log('Person status already exists:', personStatus.naziv)
      } else {
        console.error(
          'Error seeding person status:',
          personStatus.naziv,
          JSON.stringify(err, null, 2),
        )
      }
    }
  }

  console.log('✅ All person statuses processed')
}
