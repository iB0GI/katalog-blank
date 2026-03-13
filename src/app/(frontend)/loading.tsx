import { Spinner } from '@/components/ui/spinner'

export default function Loading() {
  return (
    <div
      className="bg-katalog-white flex min-h-screen flex-col items-center justify-center"
      role="status"
      aria-live="polite"
      aria-label="Učitavanje kataloga"
    >
      <div className="flex flex-row items-center gap-4">
        <Spinner className="text-katalog-blue size-10" aria-hidden />
        <p className="paragraph-20 text-katalog-black font-medium">Učitavanje kataloga...</p>
      </div>
    </div>
  )
}
