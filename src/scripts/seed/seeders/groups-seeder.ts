import { getPayload } from 'payload'
import config from '@/payload.config'

export async function seedGroups() {
  const payload = await getPayload({ config })

  const groups = [
    { naziv: 'Institucionalna i zakonska prava na temelju invaliditeta' },
    { naziv: 'Prava i usluge u zajednici' },
    { naziv: 'Udruge osoba s invaliditetom u KAŽUP' },
  ]

  try {
    for (const group of groups) {
      const created = await payload.create({
        collection: 'grupacija',
        data: group,
      })

      console.log('Created group:', created.naziv)
    }

    console.log('Groups seeded successfully')
  } catch (error) {
    console.error('Error seeding groups:', error)
  }
}
