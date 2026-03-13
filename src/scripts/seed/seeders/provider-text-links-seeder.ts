import { getPayload } from 'payload'
import config from '@/payload.config'

/**
 * Map: provider institucija -> service naziv[]
 * Used to link generated providers to texts (texts are 1:1 with services).
 */
const PROVIDER_SERVICE_NAZIV: Record<string, string[]> = {
  'Centar za socijalnu skrb Karlovac': [
    'Centar za socijalnu skrb',
    'Usluge osobne asistencije',
    'Dopunski doplatak za skrb',
    'Naknada za pomoć i njegu',
  ],
  'Hrvatski zavod za zapošljavanje': ['Kvota za zapošljavanje', 'Profesionalna rehabilitacija'],
  'Hrvatski zavod za mirovinsko osiguranje': ['Invalidska mirovina', 'Dopunska mirovina'],
  'Porezna uprava': ['Porezne olakšice za osobe s invaliditetom'],
  'Udruga osoba s invaliditetom Karlovačke županije': [
    'Informacije i zagovaranje prava',
  ],
  'Hrvatski zavod za zdravstveno osiguranje': [
    'Lijekovi i medicinska pomagala',
    'Zdravstvena rehabilitacija',
    'Invalidna kolica i pomagala',
  ],
  'Općinski sud u Karlovcu': ['Besplatna pravna pomoć'],
  'Gradski muzej Karlovac': [
    'Besplatni ulaz u muzeje i kulturno-umjetničke ustanove',
    'Kulturne aktivnosti prilagođene invaliditetu',
  ],
  'Turistička zajednica Karlovačke županije': [
    'Pristupačni smještaj',
    'Turističke olakšice',
  ],
  'Sportsko rekreativni centar LABRADOR': [
    'Rekreacijski programi',
    'Sportske aktivnosti za osobe s invaliditetom',
  ],
}

/**
 * Links providers to texts. The join table (pruzatelji_rels) and app queries use
 * the provider → tekstovi direction. We update provider.tekstovi so connections
 * appear in the admin panel and getProvidersForText() works.
 */
export async function seedProviderTextLinks() {
  const payload = await getPayload({ config })

  const { docs: providers } = await payload.find({
    collection: 'pruzatelji',
    limit: 500,
    depth: 0,
  })

  const { docs: texts } = await payload.find({
    collection: 'tekst',
    limit: 500,
    depth: 1,
    overrideAccess: true,
  })

  // Build service naziv -> text ids
  const serviceToTextIds = new Map<string, number[]>()
  for (const t of texts) {
    const rel = t['prava-i-usluge']
    let serviceNaziv: string | null =
      typeof rel === 'object' && rel && 'naziv' in rel
        ? (rel as { naziv: string }).naziv
        : null
    if (!serviceNaziv) {
      const serviceId =
        typeof rel === 'object' && rel ? (rel as { id: number }).id : (rel as number)
      const svc = await payload.findByID({
        collection: 'prava-usluge',
        id: serviceId,
        depth: 0,
      })
      serviceNaziv = svc?.naziv ?? null
    }
    if (!serviceNaziv) continue
    const ids = serviceToTextIds.get(serviceNaziv) ?? []
    ids.push(t.id)
    serviceToTextIds.set(serviceNaziv, ids)
  }

  // Build service naziv -> provider ids
  const serviceToProviderIds = new Map<string, number[]>()
  for (const p of providers) {
    const serviceNazivi = PROVIDER_SERVICE_NAZIV[p.institucija]
    if (!serviceNazivi) continue
    for (const naziv of serviceNazivi) {
      const ids = serviceToProviderIds.get(naziv) ?? []
      ids.push(p.id)
      serviceToProviderIds.set(naziv, ids)
    }
  }

  // Update each provider with its tekstovi (populates pruzatelji_rels, admin Provider view)
  let linkedCount = 0
  for (const p of providers) {
    const serviceNazivi = PROVIDER_SERVICE_NAZIV[p.institucija]
    if (!serviceNazivi) continue

    const textIds = new Set<number>()
    for (const naziv of serviceNazivi) {
      for (const id of serviceToTextIds.get(naziv) ?? []) {
        textIds.add(id)
      }
    }
    if (textIds.size === 0) continue

    const newTekstovi = [...textIds]
    await payload.update({
      collection: 'pruzatelji',
      id: p.id,
      data: { tekstovi: newTekstovi },
    })
    linkedCount++
    console.log(`Linked ${newTekstovi.length} text(s) to provider: ${p.institucija}`)
  }

  // Also update text.pruzatelji so the Text edit page shows providers in admin
  let textsUpdated = 0
  for (const t of texts) {
    const rel = t['prava-i-usluge']
    let serviceNaziv: string | null =
      typeof rel === 'object' && rel && 'naziv' in rel
        ? (rel as { naziv: string }).naziv
        : null
    if (!serviceNaziv) {
      const serviceId =
        typeof rel === 'object' && rel ? (rel as { id: number }).id : (rel as number)
      const svc = await payload.findByID({
        collection: 'prava-usluge',
        id: serviceId,
        depth: 0,
      })
      serviceNaziv = svc?.naziv ?? null
    }
    if (!serviceNaziv) continue
    const providerIds = serviceToProviderIds.get(serviceNaziv)
    if (!providerIds?.length) continue
    const existingIds: number[] =
      (t.pruzatelji as (number | { id: number })[] | null)?.map((x) =>
        typeof x === 'object' ? x.id : x,
      ) ?? []
    const toAdd = providerIds.filter((id) => !existingIds.includes(id))
    if (toAdd.length === 0) continue
    await payload.update({
      collection: 'tekst',
      id: t.id,
      data: { pruzatelji: [...existingIds, ...toAdd] },
    })
    textsUpdated++
  }

  console.log(
    `✅ Provider–text links processed (${linkedCount} providers, ${textsUpdated} texts updated)`,
  )
}
