import type { PravaUsluge } from '@/payload-types'
export type PravaUslugeSummary = Pick<PravaUsluge, 'id' | 'naziv' | 'slug'>
