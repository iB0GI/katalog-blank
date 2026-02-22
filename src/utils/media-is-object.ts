import { Media } from '@/payload-types'

export function mediaIsObject(media: number | Media | null | undefined): media is Media {
  return typeof media !== 'number' && media !== null && media !== undefined
}
