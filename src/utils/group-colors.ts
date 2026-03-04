import { GROUP_SLUGS } from '@/collections/Groups/constants'

export const getGroupColors = (groupSlug: string) => {
  switch (groupSlug) {
    case GROUP_SLUGS.ZAKON:
      return {
        bg: 'bg-katalog-blue',
        light: 'bg-katalog-blue-hover',
        hover: 'hover:!bg-katalog-blue-hover',
        border: 'border-katalog-blue-hover',
      }
    case GROUP_SLUGS.PRAVA:
      return {
        bg: 'bg-katalog-green',
        light: 'bg-katalog-green-hover',
        hover: 'hover:!bg-katalog-green-hover',
        border: 'border-katalog-green-hover',
      }
    case GROUP_SLUGS.UDRUGE:
      return {
        bg: 'bg-katalog-orange',
        light: 'bg-katalog-orange-hover',
        hover: 'hover:!bg-katalog-orange-hover',
        border: 'border-katalog-orange-hover',
      }
    default:
      return {
        bg: 'bg-katalog-gray/20',
        light: 'bg-katalog-gray/30',
        hover: 'hover:bg-accent',
        border: 'border-transparent',
        text: 'text-katalog-black',
      }
  }
}
