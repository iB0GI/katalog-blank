import { seedAdmin } from './seeders/admin-seeder'
import { seedCategories } from './seeders/categories-seeder'
import { seedGroups } from './seeders/groups-seeder'
import { seedLegal } from './seeders/legal-seeder'
import { seedPersonStatuses } from './seeders/person-statuses-seeder'
import { seedProviders } from './seeders/providers-seeder'
import { seedServices } from './seeders/services-seeder'
import { seedTexts } from './seeders/texts-seeder'

async function main() {
  try {
    await seedAdmin()
    await seedGroups()
    await seedCategories()
    await seedPersonStatuses()
    await seedServices()
    await seedProviders()
    await seedTexts()
    await seedLegal()
    process.exit(0)
  } catch (error) {
    console.error('Error running seed script:', error)
    process.exit(1)
  }
}

void main()
