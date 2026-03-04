import { Spinner } from '@/components/ui/spinner'

export default function Loading() {
  return (
    <section className="bg-katalog-white flex min-h-screen items-center justify-center">
      <div className="flex flex-row items-center justify-center gap-3">
        <Spinner className="text-katalog-blue size-10" />
        <p className="text-katalog-black paragraph-20 font-medium">Učitavanje prava i usluga...</p>
      </div>
    </section>
  )
}
