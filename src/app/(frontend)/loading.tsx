import { Spinner } from '@/components/ui/spinner'

export default function Loading() {
  return (
    <div className="bg-katalog-white flex min-h-screen flex-col items-center justify-center">
      <div className="flex flex-row items-center gap-4">
        <Spinner className="text-katalog-blue size-10" />
        <p className="paragraph-20 text-katalog-black font-medium">Učitavanje kataloga...</p>
      </div>
    </div>
  )
}
