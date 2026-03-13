import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Tekst } from '@/payload-types'
import { slugify } from '@/utils/slugify'
import { isDuplicateError } from '../lib/is-duplicate-error'
import { createLexicalFromParagraphs, createLexicalFromText } from '../lib/lexical'

type TekstCreateData = Required<Pick<Tekst, 'prava-i-usluge' | 'naslov' | 'slug'>> &
  Partial<Omit<Tekst, 'id' | 'prava-i-usluge' | 'naslov' | 'slug' | 'tekstSearch' | 'updatedAt' | 'createdAt'>>

/** Service naziv -> content paragraphs. Used when seeding texts. */
const SERVICE_TEXTS: Record<string, string[]> = {
  // Grupa 1 — Institucionalna prava
  'Evakuacija u katastrofama': [
    'Osobe s invaliditetom imaju pravo na posebne mjere zaštite i evakuacije u slučaju izvanrednih situacija i katastrofa.',
    'Lokalne jedinice i ustanove zaštite i spašavanja dužne su voditi evidenciju o osobama s invaliditetom na svom području kako bi im pružile adekvatnu pomoć. Prijavite se u Općinsku/tgradu upravu ili Hrvatsku udrugu za civilnu zaštitu.',
    'Za informacije obratite se Centru za socijalnu skrb, Hrvatskom crvenom križu ili nadležnoj općini/gradu.',
  ],
  'Hitna pomoć i upozorenja': [
    'Osobe s invaliditetom mogu se prijaviti u sustav upozorenja na opasnosti (SMS, e-mail, aplikacije) kako bi primile hitne obavijesti prilagođene njihovim potrebama.',
    'Prijava se obavlja kod općine/grada u sklopu evidencije za civilnu zaštitu. Navedite potrebna prilagodbe (npr. slikovne poruke za osobe s oštećenjem sluha).',
  ],
  'Invalidna kolica i pomagala': [
    'Prema Zakonu o potvrđivanju invaliditeta, osobe s invaliditetom imaju pravo na financijsku potporu za nabavu pomagala, uključujući invalidska kolica, štake i ostale pomoćne naprave.',
    'Zahtjev se podnosi preko HZZO-a nakon što vam liječnik specijalist izda preporuku. Ovisno o stupnju invaliditeta i vrsti pomagala, moguća je potpuna ili djelomična isplata.',
    'Za detalje obratite se svom liječniku i Zavodu za mirovinsko osiguranje.',
  ],
  'Pristupačnost objekata': [
    'Zakon o izbjegavanju diskriminacije propisuje obvezu pristupačnosti javnih objekata za osobe s invaliditetom. To uključuje rampe, lifte, prilagodljive sanitarije i oznake u Brailleovu pismu.',
    'Ako naiđete na nepristupačan objekt koji je javne namjene, možete zatražiti prilagodbe od vlasnika ili podnijeti pritužbu Povjerenstvu za ravnopravnost.',
  ],
  'Invalidska mirovina': [
    'Invalidska mirovina se isplaćuje osobama koje su trajno smanjene radne sposobnosti. Razlikuju se invalidska mirovina zbog općeg invaliditeta i invalidska mirovina zbog rada.',
    'Zahtjev se podnosi Hrvatskom zavodu za mirovinsko osiguranje. Potrebna je doktorska dokumentacija o stupnju invaliditeta i radnom stažu.',
    'Za savjetovanje obratite se HZMO poslovnici ili Centru za socijalnu skrb.',
  ],
  'Dopunska mirovina': [
    'Dopunska mirovina moguća je kroz dobrovoljno dopunsko mirovinsko osiguranje. Osobe s invaliditetom mogu koristiti porezne olakšice prilikom uplate doprinosa.',
    'Informacije možete dobiti u HZMO-u te kod registriranih dopunskih fondova.',
  ],
  'Inkluzivno obrazovanje': [
    'Zakon o odgoju i obrazovanju u osnovnoj i srednjoj školi jamči pravo na inkluzivno obrazovanje djeci i mladima s teškoćama u razvoju.',
    'Škola je dužna osigurati asistenta u nastavi, prilagodbe nastavnog plana i pristupačnost prostora. Individualni obrazovni plan sastavlja se uz stručnjake i roditelje.',
    'Za upis i prilagodbe obratite se školi i Središtu za odgoj i obrazovanje.',
  ],
  'Poticaji za obrazovanje': [
    'Osobe s invaliditetom mogu ostvariti različite poticaje za obrazovanje: stipendije, besplatne udžbenike, povlastice pri upisu na fakultete i besplatnu prijevoz do ustanove.',
    'Zahtjevi se podnose preko škole, Ministarstva znanosti i obrazovanja ili Nacionalne zaklade za razvoj civilnog društva.',
  ],
  'Porezne olakšice za osobe s invaliditetom': [
    'Osobe s invaliditetom i njihovi skrbnici imaju pravo na osobni odbitak i dodatne porezne olakšice. Iznos ovisi o stupnju invaliditeta.',
    'Za ostvarenje potrebna je potvrda o invaliditetu iz HZMO-a. Prijavite se poreznom savjetniku ili u Poreznu upravu.',
  ],
  'Besplatna pravna pomoć': [
    'Zakon o besplatnoj pravnoj pomoći jamči besplatnu pravnu pomoć osobama u financijskoj nevolji, uključujući osobe s invaliditetom.',
    'Zahtjev se podnosi centru za besplatnu pravnu pomoć pri Općinskom/gradskom sudu. Pruža se savjetovanje i zastupanje u parnicama.',
  ],
  'Kvota za zapošljavanje': [
    'Poslodavci s 20 i više zaposlenika dužni su zaposliti određen postotak osoba s invaliditetom (kvota). Ako to ne učine, uplaćuju mjesečni doprinos.',
    'Osobe s invaliditetom mogu se prijaviti na HZZ burzu rada i koristiti programe zapošljavanja. Za informacije obratite se HZZ poslovnici.',
  ],
  'Profesionalna rehabilitacija': [
    'Profesionalna rehabilitacija obuhvaća procjenu radne sposobnosti, osposobljavanje i pomoć pri zapošljavanju osoba s invaliditetom.',
    'Programe vode HZZ i specijalizirane ustanove. Za upis i plan rehabilitacije obratite se svom socijalnom radniku ili HZZ-u.',
  ],
  'Dopunski doplatak za skrb': [
    'Obitelji koje skrbe osobu s teškim invaliditetom mogu ostvariti dopunski doplatak za skrb prema Zakonu o socijalnoj skrbi.',
    'Zahtjev se podnosi Centru za socijalnu skrb. Potrebna je doktorska potvrda o stupnju invaliditeta i dokaz o skrbi.',
  ],
  'Naknada za pomoć i njegu': [
    'Osobe s invaliditetom koje trebaju trajnu pomoć i njegu imaju pravo na mjesečnu naknadu. Iznos ovisi o stupnju potrebe za skrbi.',
    'Zahtjev se podnosi Centru za socijalnu skrb uz dokaze o invaliditetu i procjenu stručnjaka.',
  ],
  'Zdravstvena rehabilitacija': [
    'Zdravstvena rehabilitacija uključuje fizikalnu terapiju, radnu terapiju i druge oblike rehabilitacije u zdravstvenim ustanovama.',
    'Na rehabilitaciju se upućuje nakon procjene liječnika specijalista. Pravo na besplatnu rehabilitaciju imaju osiguranici HZZO-a prema propisima.',
  ],
  'Lijekovi i medicinska pomagala': [
    'Osobe s invaliditetom imaju pravo na subvencionirane ili besplatne lijekove i medicinska pomagala prema Katalogu HZZO-a.',
    'Za nabavu potrebna je recept od liječnika. Dio lijekova može biti u potpunosti pokriven, ovisno o indikaciji i stupnju invaliditeta.',
  ],
  // Grupa 2 — Zajednica
  'Besplatni ulaz u muzeje i kulturno-umjetničke ustanove': [
    'Osobe s invaliditetom i njihovi pratitelji često imaju pravo na besplatnu ili sniženu ulaznicu u muzeje, galerije i kulturne ustanove u Karlovačkoj županiji.',
    'Uvjeti se razlikuju po ustanovi. Obratite se ustanovi prije posjeta i predočite potvrdu o invaliditetu.',
  ],
  'Kulturne aktivnosti prilagođene invaliditetu': [
    'Različite kulturne ustanove nude programe prilagođene osobama s invaliditetom: audiodeskripciju, predstave u znakovnom jeziku, pristupačne prostorije.',
    'Za aktualnu ponudu obratite se Gradskom muzeju Karlovac, kazalištima i centrima za kulturu u županiji.',
  ],
  'Sportske aktivnosti za osobe s invaliditetom': [
    'U Karlovačkoj županiji djeluju brojni sportski klubovi i udruge koji nude sportske aktivnosti za osobe s tjelesnim, intelektualnim ili drugim invaliditetom.',
    'Aktivnosti uključuju atletiku, stolni tenis, kuglanje, bocu i druge sportske discipline. Za upis i raspored obratite se udrugama navedenim u katalogu.',
  ],
  'Rekreacijski programi': [
    'Rekreacijski programi za osobe s invaliditetom obuhvaćaju rekreativne aktivnosti, izlete, radionice i društvene događaje u pristupačnim okruženjima.',
    'Za raspored i uvjete sudjelovanja obratite se Sportsko-rekreativnom centru LABRADOR ili drugim udrugama u katalogu.',
  ],
  'Pristupačni smještaj': [
    'Turistička ponuda Karlovačke županije uključuje smještaj prilagođen osobama s invaliditetom. Mnogi objekti imaju prilagodljive sobe i pristupačne zajedničke prostore.',
    'Pri rezervaciji navedite potrebne prilagodbe. Za preporuke obratite se Turističkoj zajednici Karlovačke županije.',
  ],
  'Turističke olakšice': [
    'Osobe s invaliditetom i njihovi pratitelji često imaju pravo na snižene cijene ulaznica u turističke atrakcije, parkove prirode i muzeje.',
    'Predočite potvrdu o invaliditetu pri ulasku. Ponuda se razlikuje po objektu.',
  ],
  'Centar za socijalnu skrb': [
    'Centar za socijalnu skrb pruža savjetovanje, pomoć u ostvarivanju prava i usluge za osobe s invaliditetom i njihove obitelji.',
    'U Karlovačkoj županiji djeluju CSS Karlovac i područni uredi. Za termin i usluge obratite se telefonom ili osobno.',
  ],
  'Usluge osobne asistencije': [
    'Usluga osobne asistencije omogućuje osobama s invaliditetom samostalan život u zajednici. Asistent pomaže u svakodnevnim aktivnostima prema individualnom planu.',
    'Pravo na asistenciju ostvaruje se preko Centra za socijalnu skrb. Broj sati ovisi o procjeni potreba.',
  ],
  // Grupa 3 — Udruge
  'Članstvo i atletske aktivnosti': [
    'Atletski klub osoba s invaliditetom Karlovac nudi atletske treninge i natjecanja za osobe s invaliditetom. Članstvo uključuje redovite treninge i mogućnost sudjelovanja na natjecanjima.',
    'Za uvjete članstva i raspored obratite se klubu direktno.',
  ],
  'Informacije i podrška za osobe s MS': [
    'Društvo multiple skleroze Karlovačke županije pruža informacije, savjetovanje i grupnu podršku osobama s MS i njihovim obiteljima.',
    'Kontaktirajte društvo za termine sastanaka i aktualne aktivnosti.',
  ],
  'Potpora spinalno ozlijeđenima': [
    'Karlovačka udruga spinalno ozlijeđenih KaSpin pruža savjetovanje, rehabilitacijske aktivnosti i zagovaranje prava za spinalno ozlijeđene.',
  ],
  'Kuglanje za osobe s invaliditetom': [
    'Klub viseće kuglane osoba s invaliditetom Karlovac nudi treninge i natjecanja u kuglanju. Aktivnost je prilagođena osobama s različitim vrstama invaliditeta.',
    'Za članstvo i raspored obratite se klubu.',
  ],
  'Potpora osobama s intelektualnim teškoćama': [
    'Udruga Rajska ptica pruža podršku, edukativne radionice i slobodno vrijeme osobama s intelektualnim teškoćama te pomoć obiteljima.',
  ],
  'Sport za osobe s oštećenjem vida': [
    'Sportsko društvo slijepih nudi sportske aktivnosti (goalball, atletika, šah) prilagođene osobama s oštećenjem vida.',
    'Za uvjete sudjelovanja i raspored obratite se društvu.',
  ],
  'Stolni tenis za osobe s invaliditetom': [
    'Stolnoteniski klub osoba s invaliditetom Karlovac organizira treninge i natjecanja u stolnom tenisu za osobe s tjelesnim invaliditetom.',
  ],
  'Potpora djeci i obiteljima': [
    'Udruga Zvončići pruža podršku djeci s teškoćama u razvoju i njihovim obiteljima kroz terapeutske aktivnosti, savjetovanje i grupnu podršku.',
  ],
  'Podrška i aktivnosti': [
    'Udruga Frendofon organizira društvene aktivnosti, savjetovanje i zagovaranje prava za osobe s invaliditetom u Karlovačkoj županiji.',
  ],
  'Potpora gluhoj i nagluhu zajednici': [
    'Udruga gluhih i nagluhih Karlovačke županije pruža informacije u znakovnom jeziku, savjetovanje i kulturne aktivnosti za gluhe i nagluhe osobe.',
  ],
  'Potpora invalidima rada': [
    'Udruga invalida rada pruža savjetovanje o pravima, pomoć u ostvarivanju naknada i društvenu podršku invalidima rada i njihovim obiteljima.',
  ],
  'Potpora invalidima rada u Dugi Resi': [
    'Udruga invalida rada i ostalih osoba s invaliditetom grada Duga Rese pruža savjetovanje i podršku invalidima rada na području Duge Rese.',
  ],
  'Potpora invalidima rada u županiji': [
    'Udruga invalida rada Karlovačke županije pruža savjetovanje, pomoć u ostvarivanju prava i društvenu podršku invalidima rada u cijeloj županiji.',
  ],
  'Informacije i zagovaranje prava': [
    'Udruga osoba s invaliditetom Karlovačke županije pruža informacije o pravima, savjetovanje i zagovaranje interesa osoba s invaliditetom pred nadležnim tijelima.',
    'Za savjetovanje i aktualne aktivnosti obratite se udruzi.',
  ],
}

/** Service naziv -> official link URL. Used when seeding text.link. */
const SERVICE_LINKS: Record<string, string> = {
  'Invalidska mirovina': 'https://www.mirovinsko.hr',
  'Dopunska mirovina': 'https://www.mirovinsko.hr',
  'Porezne olakšice za osobe s invaliditetom': 'https://www.porezna-uprava.gov.hr',
  'Besplatna pravna pomoć': 'https://www.pravosudje.hr',
  'Kvota za zapošljavanje': 'https://www.hzz.hr',
  'Profesionalna rehabilitacija': 'https://www.hzz.hr',
  'Lijekovi i medicinska pomagala': 'https://www.hzzo.hr',
  'Zdravstvena rehabilitacija': 'https://www.hzzo.hr',
  'Invalidna kolica i pomagala': 'https://www.hzzo.hr',
  'Besplatni ulaz u muzeje i kulturno-umjetničke ustanove': 'https://www.gmka.hr',
  'Kulturne aktivnosti prilagođene invaliditetu': 'https://www.gmka.hr',
  'Pristupačni smještaj': 'https://www.karlovac-tourism.hr',
  'Turističke olakšice': 'https://www.karlovac-tourism.hr',
  'Rekreacijski programi': 'https://www.labrador.hr',
  'Sportske aktivnosti za osobe s invaliditetom': 'https://www.labrador.hr',
}

/** Service naziv -> status-osobe naziv. Used when seeding text.status-osobe for filter. */
const SERVICE_STATUS_NAZIV: Record<string, string> = {
  'Sport za osobe s oštećenjem vida': 'Osoba oštećena vida',
  'Potpora gluhoj i nagluhu zajednici': 'Osoba oštećena sluha',
  'Potpora osobama s intelektualnim teškoćama': 'Osoba s intelektualnim teškoćama',
  'Potpora spinalno ozlijeđenima': 'Osoba s tjelesnim invaliditetom',
  'Potpora djeci i obiteljima': 'Dijete s teškoćama u razvoju',
  'Inkluzivno obrazovanje': 'Dijete s teškoćama u razvoju',
  'Poticaji za obrazovanje': 'Dijete s teškoćama u razvoju',
  'Dopunski doplatak za skrb': 'Roditelj njegovatelj',
  'Naknada za pomoć i njegu': 'Roditelj njegovatelj',
  'Informacije i zagovaranje prava': 'Član obitelji osobe s invaliditetom',
}

const DEFAULT_STATUS_NAZIV = 'Osoba s invaliditetom'

function getTextContent(serviceNaziv: string): string[] {
  return (
    SERVICE_TEXTS[serviceNaziv] ?? [
      `Ovo pravo/usluga obuhvaća: ${serviceNaziv}. Za detalje o uvjetima ostvarenja i pružateljima obratite se navedenim ustanovama u katalogu.`,
    ]
  )
}

/**
 * Updates existing texts with link URLs (by service). Runs once; skips texts that already have a link.
 */
export async function seedTextLinks() {
  const payload = await getPayload({ config })

  const { docs: texts } = await payload.find({
    collection: 'tekst',
    limit: 500,
    depth: 1,
    overrideAccess: true,
  })

  let updated = 0
  for (const t of texts) {
    if (t.link) continue
    const rel = t['prava-i-usluge']
    const serviceNaziv: string | null =
      typeof rel === 'object' && rel && 'naziv' in rel
        ? (rel as { naziv: string }).naziv
        : null
    if (!serviceNaziv) continue
    const link = SERVICE_LINKS[serviceNaziv]
    if (!link) continue
    await payload.update({ collection: 'tekst', id: t.id, data: { link } })
    updated++
  }
  console.log(`✅ Text links seeded (${updated} updated)`)
}

/**
 * Links texts to status-osobe so the status filter works. Skips texts that already have status.
 */
export async function seedTextStatusLinks() {
  const payload = await getPayload({ config })

  const { docs: texts } = await payload.find({
    collection: 'tekst',
    limit: 500,
    depth: 1,
    overrideAccess: true,
  })

  const { docs: statuses } = await payload.find({
    collection: 'status-osobe',
    limit: 50,
    depth: 0,
  })

  const statusByNaziv = new Map(statuses.map((s) => [s.naziv, s.id]))
  const defaultStatusId = statusByNaziv.get(DEFAULT_STATUS_NAZIV)

  let updated = 0
  for (const t of texts) {
    if (t['status-osobe']) continue
    const rel = t['prava-i-usluge']
    const serviceNaziv: string | null =
      typeof rel === 'object' && rel && 'naziv' in rel
        ? (rel as { naziv: string }).naziv
        : null
    if (!serviceNaziv) continue
    const statusNaziv = SERVICE_STATUS_NAZIV[serviceNaziv] ?? DEFAULT_STATUS_NAZIV
    const statusId = statusByNaziv.get(statusNaziv) ?? defaultStatusId
    if (!statusId) continue
    await payload.update({ collection: 'tekst', id: t.id, data: { 'status-osobe': statusId } })
    updated++
  }
  console.log(`✅ Text status links seeded (${updated} updated)`)
}

/**
 * Creates one default text (tekst) per service. The Texts hook auto-generates
 * slug from naslov. Naslov must be unique (slug is unique).
 */
export async function seedTexts() {
  const payload = await getPayload({ config })

  const { docs: services } = await payload.find({
    collection: 'prava-usluge',
    limit: 500,
    depth: 1,
  })

  // Build naziv -> count to detect duplicates (need unique slug per text)
  const nazivCount = new Map<string, number>()
  for (const s of services) {
    nazivCount.set(s.naziv, (nazivCount.get(s.naziv) ?? 0) + 1)
  }

  for (const service of services) {
    try {
      const existing = await payload.find({
        collection: 'tekst',
        where: { 'prava-i-usluge': { equals: service.id } },
        limit: 1,
      })

      if (existing.docs[0]) {
        console.log('Text already exists for service:', service.naziv)
        continue
      }

      const category =
        typeof service.kategorija === 'object' && service.kategorija && 'naziv' in service.kategorija
          ? (service.kategorija as { naziv: string }).naziv
          : null
      const needsSuffix = (nazivCount.get(service.naziv) ?? 0) > 1
      const naslov = needsSuffix && category ? `${service.naziv} – ${category}` : service.naziv

      const paragraphs = getTextContent(service.naziv)
      const defaultTekst =
        paragraphs.length > 1
          ? createLexicalFromParagraphs(paragraphs)
          : createLexicalFromText(paragraphs[0])

      const data: TekstCreateData = {
        'prava-i-usluge': service.id,
        naslov,
        slug: slugify(naslov),
        tekst: defaultTekst,
      }

      await payload.create({
        collection: 'tekst',
        data,
        draft: false,
      })

      console.log('Created text for service:', service.naziv)
    } catch (err) {
      if (isDuplicateError(err, 'slug')) {
        console.log('Text already exists for service:', service.naziv)
      } else {
        console.error(
          'Error seeding text for service:',
          service.naziv,
          JSON.stringify(err, null, 2),
        )
      }
    }
  }

  console.log('✅ All texts processed')
}
