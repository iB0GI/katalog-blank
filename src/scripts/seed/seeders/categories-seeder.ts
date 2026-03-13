import path from 'path'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { slugify } from '@/utils/slugify'
import { isDuplicateError } from '../lib/is-duplicate-error'
import { createLexicalFromText } from '../lib/lexical'

/** Path to folder containing category icon SVGs (e.g. C:\\Users\\marko\\Desktop\\icons) */
const ICONS_PATH = process.env.ICONS_SEED_PATH ?? 'C:\\Users\\marko\\Desktop\\icons'

/** Category naziv -> icon filename. Icons from ICONS_PATH. */
const CATEGORY_ICON_MAP: Record<string, string> = {
  // Grupa 1 — Institucionalna prava
  'Izvanredne situacije i katastrofe': 'bell.svg',
  'Mobilnost i pristupačnost': 'human.svg',
  'Mirovinsko osiguranje': 'oldman.svg',
  'Odgoj i obrazovanje': 'graduation_cap.svg',
  'Porezne olakšice': 'money_sack.svg',
  'Pravna zaštita': 'legal.svg',
  'Rad i zapošljavanje': 'briefcase.svg',
  'Socijalna skrb': 'hand_heart.svg',
  Zdravstvo: 'health.svg',
  // Grupa 2 — Zajednica
  Kultura: 'mask.svg',
  'Sport i rekreacija': 'ball.svg',
  Turizam: 'umbrella.svg',
  'Život u zajednici': 'community.svg',
  // Grupa 3 — Udruge
  'Atletski klub osoba s invaliditetom Karlovac': 'ball.svg',
  'Društvo multiple skleroze Karlovačke županije': 'disability_chair.svg',
  'Karlovačka udruga spinalno ozlijeđenih KaSpin': 'disability_chair.svg',
  'Klub viseće kuglane osoba s invaliditetom Karlovac': 'disability_chair.svg',
  'Rajska ptica - Udruga za pomoć osobama s intelektualnim teškoćama': 'disability_chair.svg',
  'Sportsko društvo slijepih 4 rijeke Karlovac': 'ball.svg',
  'Sportsko društvo slijepih Karlovac': 'ball.svg',
  'Sportsko rekreativni centar LABRADOR': 'ball.svg',
  'Stolnoteniski klub osoba s invaliditetom Karlovac': 'ball.svg',
  'Udruga za djecu s teškoćama u razvoju Zvončići': 'star.svg',
  'Udruga Frendofon': 'star.svg',
  'Udruga gluhih i nagluhih Karlovačke županije': 'disability_chair.svg',
  'Udruga invalida rada grada Karlovca': 'disability_chair.svg',
  'Udruga invalida rada i ostalih osoba s invaliditetom grada Duga Rese': 'disability_chair.svg',
  'Udruga invalida rada Karlovačke županije': 'disability_chair.svg',
  'Udruga osoba s invaliditetom Karlovačke županije': 'disability_chair.svg',
}

/** Category naziv -> opis (short description). */
const CATEGORY_OPIS_MAP: Record<string, string> = {
  'Izvanredne situacije i katastrofe':
    'Prava i usluge u izvanrednim situacijama i katastrofama za osobe s invaliditetom.',
  'Mobilnost i pristupačnost':
    'Mobilnost, pristupačnost i prilagodbe za osobe s invaliditetom.',
  'Mirovinsko osiguranje': 'Mirovinsko osiguranje i invalidska mirovina.',
  'Odgoj i obrazovanje': 'Odgoj, obrazovanje i uključivanje u obrazovni sustav.',
  'Porezne olakšice': 'Porezne olakšice i beneficije za osobe s invaliditetom.',
  'Pravna zaštita': 'Pravna zaštita i pravna pomoć.',
  'Rad i zapošljavanje': 'Zapošljavanje, rehabilitacija i radna prava.',
  'Socijalna skrb': 'Socijalna skrb, naknade i pomoć.',
  Zdravstvo: 'Zdravstvena zaštita, rehabilitacija i zdravstvene usluge.',
  Kultura: 'Kulturno-umjetničke aktivnosti i uključivanje u kulturu.',
  'Sport i rekreacija': 'Sportske i rekreativne aktivnosti.',
  Turizam: 'Turističke usluge i prilagodbe putovanja.',
  'Život u zajednici': 'Potpora životu u zajednici i samostalnom životu.',
  'Atletski klub osoba s invaliditetom Karlovac': 'Atletski klub za osobe s invaliditetom.',
  'Društvo multiple skleroze Karlovačke županije': 'Potpora osobama s multiple sklerozom.',
  'Karlovačka udruga spinalno ozlijeđenih KaSpin': 'Potpora spinalno ozlijeđenima.',
  'Klub viseće kuglane osoba s invaliditetom Karlovac': 'Kuglanje za osobe s invaliditetom.',
  'Rajska ptica - Udruga za pomoć osobama s intelektualnim teškoćama':
    'Potpora osobama s intelektualnim teškoćama.',
  'Sportsko društvo slijepih 4 rijeke Karlovac': 'Sport za osobe s oštećenjem vida.',
  'Sportsko društvo slijepih Karlovac': 'Sport za osobe s oštećenjem vida.',
  'Sportsko rekreativni centar LABRADOR': 'Rekreacija i sport za osobe s invaliditetom.',
  'Stolnoteniski klub osoba s invaliditetom Karlovac': 'Stolni tenis za osobe s invaliditetom.',
  'Udruga za djecu s teškoćama u razvoju Zvončići': 'Potpora djeci s teškoćama u razvoju.',
  'Udruga Frendofon': 'Udruga za podršku osobama s invaliditetom.',
  'Udruga gluhih i nagluhih Karlovačke županije': 'Potpora gluhoj i nagluhu zajednici.',
  'Udruga invalida rada grada Karlovca': 'Potpora invalidima rada u Karlovcu.',
  'Udruga invalida rada i ostalih osoba s invaliditetom grada Duga Rese':
    'Potpora invalidima rada u Dugi Resi.',
  'Udruga invalida rada Karlovačke županije': 'Potpora invalidima rada u županiji.',
  'Udruga osoba s invaliditetom Karlovačke županije': 'Udruga osoba s invaliditetom Karlovačke županije.',
}

async function getOrCreateIconMedia(
  payload: Awaited<ReturnType<typeof getPayload>>,
  iconFilename: string,
  altText: string,
): Promise<number | null> {
  const localPath = path.join(ICONS_PATH, iconFilename)

  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: iconFilename } },
    limit: 1,
  })

  if (existing.docs[0]) {
    return typeof existing.docs[0].id === 'number' ? existing.docs[0].id : null
  }

  try {
    const media = await payload.create({
      collection: 'media',
      data: { alt: altText },
      filePath: localPath,
    })
    return typeof media.id === 'number' ? media.id : null
  } catch (e) {
    console.warn('Could not create media for', iconFilename, String(e))
    return null
  }
}

export async function seedCategories() {
  const payload = await getPayload({ config })

  const categories = [
    // ===============================
    // GRUPA 1 — Institucionalna prava
    // ===============================
    {
      grupacija: 'Institucionalna i zakonska prava na temelju invaliditeta',
      naziv: 'Izvanredne situacije i katastrofe',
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
      naziv: 'Rajska ptica - Udruga za pomoć osobama s intelektualnim teškoćama',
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

      const iconFilename = CATEGORY_ICON_MAP[cat.naziv]
      const iconId = iconFilename
        ? await getOrCreateIconMedia(payload, iconFilename, `Ikona: ${cat.naziv}`)
        : null

      const opisText = CATEGORY_OPIS_MAP[cat.naziv]
      const categoryData = {
        naziv: cat.naziv,
        slug: slugify(cat.naziv),
        grupacija: groupId,
        ...(iconId != null && { icon: iconId }),
        ...(opisText && { opis: createLexicalFromText(opisText) }),
      }

      const existing = await payload.find({
        collection: 'kategorija',
        where: {
          or: [{ naziv: { equals: cat.naziv } }, { slug: { equals: slugify(cat.naziv) } }],
        },
        limit: 1,
      })

      if (existing.docs[0]) {
        await payload.update({
          collection: 'kategorija',
          id: existing.docs[0].id,
          data: categoryData,
        })
        console.log('Updated category (icon):', cat.naziv)
      } else {
        await payload.create({
          collection: 'kategorija',
          data: categoryData,
        })
        console.log('Created category:', cat.naziv)
      }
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
