import { Spinner } from '@/components/ui/spinner'

export default function Loading() {
  return (
    <section
      className="bg-katalog-white flex min-h-screen items-center justify-center"
      role="status"
      aria-live="polite"
      aria-label="Učitavanje prava i usluge"
    >
      <div className="flex flex-row items-center justify-center gap-3">
        <Spinner className="text-katalog-blue size-10" aria-hidden />
        <p className="text-katalog-black paragraph-20 font-medium">Učitavanje prava i usluga...</p>
      </div>
    </section>
  )
}
