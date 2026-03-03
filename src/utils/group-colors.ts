import { GROUP_SLUGS } from '@/collections/Groups/constants'

export const getGroupColors = (groupSlug: string) => {
  switch (groupSlug) {
    case GROUP_SLUGS.ZAKON:
      return {
        bg: 'bg-katalog-blue',
        hover: 'hover:!bg-katalog-blue-hover',
      }
    case GROUP_SLUGS.PRAVA:
      return {
        bg: 'bg-katalog-green',
        hover: 'hover:!bg-katalog-green-hover',
      }
    case GROUP_SLUGS.UDRUGE:
      return {
        bg: 'bg-katalog-orange',
        hover: 'hover:!bg-katalog-orange-hover',
      }
    default:
      return {
        bg: 'bg-katalog-gray/20',
        hover: 'hover:bg-accent',
        border: 'border-transparent',
        text: 'text-katalog-black',
      }
  }
}
