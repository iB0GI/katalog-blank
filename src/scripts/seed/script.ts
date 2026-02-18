import { seedAdmin } from './seeders/admin-seeder'
import { seedCategories } from './seeders/categories-seeder'
import { seedGroups } from './seeders/groups-seeder'
import { seedPersonStatuses } from './seeders/person-statuses-seeder'

async function main() {
  try {
    await seedAdmin()
    await seedGroups()
    await seedCategories()
    await seedPersonStatuses()
    process.exit(0)
  } catch (error) {
    console.error('Error running seed script:', error)
    process.exit(1)
  }
}

void main()
