import { seedAdmin } from './seeders/admin-seeder'
import { seedCategories } from './seeders/categories-seeder'
import { seedGroups } from './seeders/groups-seeder'
import { seedLegal } from './seeders/legal-seeder'
import { seedPersonStatuses } from './seeders/person-statuses-seeder'
import { seedProviderTextLinks } from './seeders/provider-text-links-seeder'
import { seedProviders } from './seeders/providers-seeder'
import { seedServices } from './seeders/services-seeder'
import { seedTextLinks, seedTexts, seedTextStatusLinks } from './seeders/texts-seeder'

async function main() {
  try {
    await seedAdmin()
    await seedGroups()
    await seedCategories()
    await seedPersonStatuses()
    await seedServices()
    await seedProviders()
    await seedTexts()
    await seedTextLinks()
    await seedTextStatusLinks()
    await seedProviderTextLinks()
    await seedLegal()
    process.exit(0)
  } catch (error) {
    console.error('Error running seed script:', error)
    process.exit(1)
  }
}

void main()
