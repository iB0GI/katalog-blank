import { getPayload } from 'payload'
import config from '@/payload.config'
import { slugify } from '@/utils/slugify'
import { isDuplicateError } from '../lib/is-duplicate-error'

export async function seedCategories() {
  const payload = await getPayload({ config })

  const categories = [
    // ===============================
    // GRUPA 1 — Institucionalna prava
    // ===============================
    {
      grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta',
      naziv: 'Izvanredne situacije, humanitarne krize i katastrofe',
    },
    {
      grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta',
      naziv: 'Mobilnost i pristupačnost',
    },
    {
      grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta',
      naziv: 'Mirovinsko osiguranje',
    },
    {
      grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta',
      naziv: 'Odgoj i obrazovanje',
    },
    {
      grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta',
      naziv: 'Porezne olakšice',
    },
    {
      grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta',
      naziv: 'Pravna zaštita',
    },
    {
      grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta',
      naziv: 'Rad i zapošljavanje',
    },
    {
      grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta',
      naziv: 'Socijalna skrb',
    },
    { grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta', naziv: 'Zdravstvo' },

    // ===============================
    // GRUPA 2 — Zajednica
    // ===============================
    { grupacija: 'Prava i usluge u zajednici', naziv: 'Kultura' },
    { grupacija: 'Prava i usluge u zajednici', naziv: 'Sport i rekreacija' },
    { grupacija: 'Prava i usluge u zajednici', naziv: 'Turizam' },
    { grupacija: 'Prava i usluge u zajednici', naziv: 'Život u zajednici' },

    // ===============================
    // GRUPA 3 — Udruge
    // ===============================
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Atletski klub osoba s invaliditetom Karlovac',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Društvo multiple skleroze Karlovačke županije',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Karlovačka udruga spinalno ozlijeđenih KaSpin',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Klub viseće kuglane osoba s invaliditetom Karlovac',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv:
        'Rajska ptica - Udruga za pomoć osobama s intelektualnim teškoćama Karlovačke županije',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Sportsko društvo slijepih 4 rijeke Karlovac',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Sportsko društvo slijepih Karlovac',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Sportsko rekreativni centar LABRADOR',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Stolnoteniski klub osoba s invaliditetom Karlovac',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Udruga za djecu s teškoćama u razvoju Zvončići',
    },
    { grupacija: 'Udruge osoba s invaliditetom u KAŽUP', naziv: 'Udruga Frendofon' },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Udruga gluhih i nagluhih Karlovačke županije',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Udruga invalida rada grada Karlovca',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Udruga invalida rada i ostalih osoba s invaliditetom grada Duga Rese',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Udruga invalida rada Karlovačke županije',
    },
    {
      grupacija: 'Udruge osoba s invaliditetom u KAŽUP',
      naziv: 'Udruga osoba s invaliditetom Karlovačke županije',
    },
  ]

  for (const cat of categories) {
    try {
      const group = await payload.find({
        collection: 'grupacija',
        where: { naziv: { equals: cat.grupacija } },
      })

      if (!group.totalDocs) {
        console.log('Group not found:', cat.grupacija)
        continue
      }

      const groupId = group.docs[0].id

      await payload.create({
        collection: 'kategorija',
        data: {
          naziv: cat.naziv,
          slug: slugify(cat.naziv),
          grupacija: groupId,
        },
      })

      console.log('Created category:', cat.naziv)
    } catch (err) {
      if (isDuplicateError(err, 'naziv') || isDuplicateError(err, 'slug')) {
        console.log('Category already exists:', cat.naziv)
      } else {
        console.error('Error seeding category:', cat.naziv, JSON.stringify(err, null, 2))
      }
    }
  }

  console.log('✅ All categories processed')
}
