import { seedAdmin } from './seeders/admin-seeder'
import { seedGroups } from './seeders/groups-seeder'

async function main() {
  try {
    await seedAdmin()
    await seedGroups()
    process.exit(0)
  } catch (error) {
    console.error('Error running seed script:', error)
    process.exit(1)
  }
}

void main()
