import { getPayload } from 'payload'
import config from '@/payload.config'
import { slugify } from '@/utils/slugify'
import { isDuplicateError } from '../lib/is-duplicate-error'

/**
 * Services to seed. Format: { categoryNaziv, naziv }.
 * Services are linked to categories by category naziv (looked up at runtime).
 */
const SERVICES = [
  // Grupa 1 — Institucionalna prava
  { categoryNaziv: 'Izvanredne situacije i katastrofe', naziv: 'Evakuacija u katastrofama' },
  { categoryNaziv: 'Izvanredne situacije i katastrofe', naziv: 'Hitna pomoć i upozorenja' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Invalidna kolica i pomagala' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Pristupačnost objekata' },
  { categoryNaziv: 'Mirovinsko osiguranje', naziv: 'Invalidska mirovina' },
  { categoryNaziv: 'Mirovinsko osiguranje', naziv: 'Dopunska mirovina' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Inkluzivno obrazovanje' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Poticaji za obrazovanje' },
  { categoryNaziv: 'Porezne olakšice', naziv: 'Porezne olakšice za osobe s invaliditetom' },
  { categoryNaziv: 'Pravna zaštita', naziv: 'Besplatna pravna pomoć' },
  { categoryNaziv: 'Rad i zapošljavanje', naziv: 'Kvota za zapošljavanje' },
  { categoryNaziv: 'Rad i zapošljavanje', naziv: 'Profesionalna rehabilitacija' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Dopunski doplatak za skrb' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Naknada za pomoć i njegu' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Zdravstvena rehabilitacija' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Lijekovi i medicinska pomagala' },
  // Grupa 2 — Zajednica
  { categoryNaziv: 'Kultura', naziv: 'Besplatni ulaz u muzeje i kulturno-umjetničke ustanove' },
  { categoryNaziv: 'Kultura', naziv: 'Kulturne aktivnosti prilagođene invaliditetu' },
  { categoryNaziv: 'Sport i rekreacija', naziv: 'Sportske aktivnosti za osobe s invaliditetom' },
  { categoryNaziv: 'Sport i rekreacija', naziv: 'Rekreacijski programi' },
  { categoryNaziv: 'Turizam', naziv: 'Pristupačni smještaj' },
  { categoryNaziv: 'Turizam', naziv: 'Turističke olakšice' },
  { categoryNaziv: 'Život u zajednici', naziv: 'Centar za socijalnu skrb' },
  { categoryNaziv: 'Život u zajednici', naziv: 'Usluge osobne asistencije' },
  // Grupa 3 — Udruge (jedna usluga po udruzi)
  {
    categoryNaziv: 'Atletski klub osoba s invaliditetom Karlovac',
    naziv: 'Članstvo i atletske aktivnosti',
  },
  {
    categoryNaziv: 'Društvo multiple skleroze Karlovačke županije',
    naziv: 'Informacije i podrška za osobe s MS',
  },
  {
    categoryNaziv: 'Karlovačka udruga spinalno ozlijeđenih KaSpin',
    naziv: 'Potpora spinalno ozlijeđenima',
  },
  {
    categoryNaziv: 'Klub viseće kuglane osoba s invaliditetom Karlovac',
    naziv: 'Kuglanje za osobe s invaliditetom',
  },
  {
    categoryNaziv: 'Rajska ptica - Udruga za pomoć osobama s intelektualnim teškoćama',
    naziv: 'Potpora osobama s intelektualnim teškoćama',
  },
  {
    categoryNaziv: 'Sportsko društvo slijepih 4 rijeke Karlovac',
    naziv: 'Sport za osobe s oštećenjem vida',
  },
  {
    categoryNaziv: 'Sportsko društvo slijepih Karlovac',
    naziv: 'Sport za osobe s oštećenjem vida',
  },
  {
    categoryNaziv: 'Sportsko rekreativni centar LABRADOR',
    naziv: 'Rekreacijski programi',
  },
  {
    categoryNaziv: 'Stolnoteniski klub osoba s invaliditetom Karlovac',
    naziv: 'Stolni tenis za osobe s invaliditetom',
  },
  {
    categoryNaziv: 'Udruga za djecu s teškoćama u razvoju Zvončići',
    naziv: 'Potpora djeci i obiteljima',
  },
  { categoryNaziv: 'Udruga Frendofon', naziv: 'Podrška i aktivnosti' },
  {
    categoryNaziv: 'Udruga gluhih i nagluhih Karlovačke županije',
    naziv: 'Potpora gluhoj i nagluhu zajednici',
  },
  {
    categoryNaziv: 'Udruga invalida rada grada Karlovca',
    naziv: 'Potpora invalidima rada',
  },
  {
    categoryNaziv: 'Udruga invalida rada i ostalih osoba s invaliditetom grada Duga Rese',
    naziv: 'Potpora invalidima rada u Dugi Resi',
  },
  {
    categoryNaziv: 'Udruga invalida rada Karlovačke županije',
    naziv: 'Potpora invalidima rada u županiji',
  },
  {
    categoryNaziv: 'Udruga osoba s invaliditetom Karlovačke županije',
    naziv: 'Informacije i zagovaranje prava',
  },
]

export async function seedServices() {
  const payload = await getPayload({ config })

  for (const item of SERVICES) {
    try {
      const catRes = await payload.find({
        collection: 'kategorija',
        where: { naziv: { equals: item.categoryNaziv } },
        limit: 1,
      })

      if (!catRes.docs[0]) {
        console.log('Category not found:', item.categoryNaziv)
        continue
      }

      const categoryId = catRes.docs[0].id

      const existing = await payload.find({
        collection: 'prava-usluge',
        where: {
          and: [
            { naziv: { equals: item.naziv } },
            { kategorija: { equals: categoryId } },
          ],
        },
        limit: 1,
      })

      if (existing.docs[0]) {
        console.log('Service already exists:', item.naziv)
        continue
      }

      await payload.create({
        collection: 'prava-usluge',
        data: {
          naziv: item.naziv,
          slug: slugify(item.naziv),
          kategorija: categoryId,
        },
      })

      console.log('Created service:', item.naziv)
    } catch (err) {
      if (isDuplicateError(err, 'slug') || isDuplicateError(err, 'naziv')) {
        console.log('Service already exists:', item.naziv)
      } else {
        console.error('Error seeding service:', item.naziv, JSON.stringify(err, null, 2))
      }
    }
  }

  console.log('✅ All services processed')
}
