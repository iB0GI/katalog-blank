import { getPayload } from 'payload'
import config from '@/payload.config'
import { slugify } from '@/utils/slugify'
import { isDuplicateError } from '../lib/is-duplicate-error'

/**
 * Services to seed. Format: { categoryNaziv, naziv }.
 * categoryNaziv must match `kategorija.naziv` from categories-seeder.
 */
const SERVICES = [
  {
    categoryNaziv: 'Izvanredne situacije i katastrofe',
    naziv: 'Prilagođena podrška za OSI',
  },
  // Mirovinsko osiguranje
  { categoryNaziv: 'Mirovinsko osiguranje', naziv: 'Naknada za tjelesno oštećenje' },
  {
    categoryNaziv: 'Mirovinsko osiguranje',
    naziv:
      'Pravo roditelja djeteta s težim smetnjama u razvoju na dopust ili skraćeno radno vrijeme',
  },
  { categoryNaziv: 'Mirovinsko osiguranje', naziv: 'Profesionalna rehabilitacija invalida rada' },
  {
    categoryNaziv: 'Mirovinsko osiguranje',
    naziv: 'Staž mirovinskog osiguranja s povećanim trajanjem',
  },
  { categoryNaziv: 'Mirovinsko osiguranje', naziv: 'Uvećani doplatak za djecu' },
  { categoryNaziv: 'Mirovinsko osiguranje', naziv: 'Povoljnija cijena ulaznica' },

  // Odgoj i obrazovanje
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Asistenti za studente s invaliditetom' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Izravan upis u dječji vrtić' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Naknada za troškove prijevoza' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Organizirani prijevoz studenata' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Plaćanje troškova smještaja' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Podrška daktilografa' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Pomoćnici u nastavi' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Povoljnija cijena vrtića' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Pravo na besplatan vrtić' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Prednost pri upisu u dječji vrtić' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Prilagodba ispitne literature' },
  { categoryNaziv: 'Odgoj i obrazovanje', naziv: 'Smještaj studenata s invaliditetom' },
  {
    categoryNaziv: 'Odgoj i obrazovanje',
    naziv: 'Stipendiranje učenika/studenata s invaliditetom',
  },

  // Porezne olakšice
  { categoryNaziv: 'Porezne olakšice', naziv: 'Niža stopa PDV-a' },
  { categoryNaziv: 'Porezne olakšice', naziv: 'Oslobođenje plaćanja carine' },
  {
    categoryNaziv: 'Porezne olakšice',
    naziv: 'Oslobođenje plaćanja posebnog poreza na automobile',
  },
  { categoryNaziv: 'Porezne olakšice', naziv: 'Povlastice u plaćanju poreza na dohodak' },
  { categoryNaziv: 'Porezne olakšice', naziv: 'Uvećanje osobnog odbitka' },

  // Pravna zaštita
  { categoryNaziv: 'Pravna zaštita', naziv: 'Besplatna pravna pomoć' },

  // Rad i zapošljavanje
  { categoryNaziv: 'Rad i zapošljavanje', naziv: 'Financiranje troškova stručne podrške' },
  { categoryNaziv: 'Rad i zapošljavanje', naziv: 'Naknada za doprinose' },
  {
    categoryNaziv: 'Rad i zapošljavanje',
    naziv: 'Subvencija plaće osobe s invaliditetom koja se samozapošljava',
  },
  { categoryNaziv: 'Rad i zapošljavanje', naziv: 'Pravo prednosti kod zapošljavanja' },
  { categoryNaziv: 'Rad i zapošljavanje', naziv: 'Subvencija plaće osobe s invaliditetom' },
  { categoryNaziv: 'Rad i zapošljavanje', naziv: 'Sufinanciranje arhitektonske prilagodbe' },
  { categoryNaziv: 'Rad i zapošljavanje', naziv: 'Sufinanciranje troškova obrazovanja' },
  {
    categoryNaziv: 'Rad i zapošljavanje',
    naziv: 'Sufinanciranje troškova za prilagodbu uvjeta rada – tehnička prilagodba',
  },
  { categoryNaziv: 'Rad i zapošljavanje', naziv: 'Zapošljavanje osoba s invaliditetom' },
  {
    categoryNaziv: 'Rad i zapošljavanje',
    naziv: 'Sufinanciranje razumne prilagodbe radnog mjesta',
  },

  // Socijalna skrb
  { categoryNaziv: 'Socijalna skrb', naziv: 'Boravak' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Inkluzivni dodatak' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Naknada do zaposlenja' },
  {
    categoryNaziv: 'Socijalna skrb',
    naziv: 'Naknada za osobne potrebe korisnika smještaja',
  },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Naknada za ugroženog kupca energenata' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Organizirano stanovanje' },
  {
    categoryNaziv: 'Socijalna skrb',
    naziv: 'Oslobađanje/subvencija plaćanja komunalne naknade',
  },
  {
    categoryNaziv: 'Socijalna skrb',
    naziv: 'Pomoć pri uključivanju u programe odgoja i redovitog obrazovanja (integracija)',
  },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Pomoć u kući' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Pomoć za nabavu ogrijeva' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Prva socijalna usluga' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Psihosocijalna podrška' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Rana intervencija' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Savjetovanje i informiranje' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Savjetovanje i pomaganje pojedincu' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Smještaj' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Socijalno mentorstvo' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Status njegovatelja' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Roditelj njegovatelj/njegovatelj' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Subvencija troškova centralnog grijanja' },
  { categoryNaziv: 'Socijalna skrb', naziv: 'Subvencija troškova električne energije' },

  // Zdravstvo
  { categoryNaziv: 'Zdravstvo', naziv: 'Besplatna zdravstvena zaštita' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Pravo na obvezno zdravstveno osiguranje' },
  {
    categoryNaziv: 'Zdravstvo',
    naziv: 'Dopunsko zdravstveno osiguranje na teret Republike Hrvatske',
  },
  { categoryNaziv: 'Zdravstvo', naziv: 'Fizikalna terapija u kući' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Logopedska terapija' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Naknada troškova prijevoza' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Neurofeedback terapija' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Ortopedska i druga pomagala' },
  {
    categoryNaziv: 'Zdravstvo',
    naziv: 'Oslobođenje od plaćanja dijela troškova zdravstvene zaštite - participacije',
  },
  { categoryNaziv: 'Zdravstvo', naziv: 'Posudionica ortopedskih i medicinskih pomagala' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Pravo na bolničku rehabilitaciju (toplice)' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Psihološko savjetovanje' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Radna terapija za djecu' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Sanitetski prijevoz' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Savjetovalište za zaštitu mentalnog zdravlja' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Senzorna integracija' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Ultrazvuk po Saltzeru' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Usluge fizioterapije za djecu' },
  { categoryNaziv: 'Zdravstvo', naziv: 'Zdravstvena njega u kući' },

  // Kultura
  { categoryNaziv: 'Kultura', naziv: 'Besplatni ulaz' },
  { categoryNaziv: 'Kultura', naziv: 'Povlaštena cijena ulaznica' },
  { categoryNaziv: 'Kultura', naziv: 'Besplatno članstvo' },
  {
    categoryNaziv: 'Kultura',
    naziv: 'Audio vodič za slijepe i slabovidne osobe',
  },
  {
    categoryNaziv: 'Kultura',
    naziv: 'Taktilni vodič za slijepe i slabovidne osobe',
  },
  {
    categoryNaziv: 'Kultura',
    naziv: 'Čitateljski klub za slijepe i slabovidne osobe',
  },
  { categoryNaziv: 'Kultura', naziv: 'Elektronički čitač teksta' },
  { categoryNaziv: 'Kultura', naziv: 'Računalo sa govornom jedinicom' },

  // Sport i rekreacija
  {
    categoryNaziv: 'Sport i rekreacija',
    naziv: 'Borilačke vještine za osobe s invaliditetom',
  },
  { categoryNaziv: 'Sport i rekreacija', naziv: 'Elektronski (govorni) pikado' },
  { categoryNaziv: 'Sport i rekreacija', naziv: 'Kuglanje' },
  { categoryNaziv: 'Sport i rekreacija', naziv: 'Ples i plesna rekreacija' },
  { categoryNaziv: 'Sport i rekreacija', naziv: 'Sportsko streljaštvo za osobe s invaliditetom' },
  { categoryNaziv: 'Sport i rekreacija', naziv: 'Stolni tenis za osobe s invaliditetom' },
  { categoryNaziv: 'Sport i rekreacija', naziv: 'Viseća kuglana' },

  // Turizam
  { categoryNaziv: 'Turizam', naziv: 'Menu na Braillovom pismu' },
  { categoryNaziv: 'Turizam', naziv: 'Prilagođena parkirališna mjesta' },
  { categoryNaziv: 'Turizam', naziv: 'Pristupačan smještaj Hotel Korana-Srakovčić' },
  { categoryNaziv: 'Turizam', naziv: 'Pristupačan smještaj Hotel Europa' },
  { categoryNaziv: 'Turizam', naziv: 'Pristupačno gradsko kupalište' },
  { categoryNaziv: 'Turizam', naziv: 'Turističko vođenje na hrvatsko znakovnom jeziku' },

  // Mobilnost i pristupačnost
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Oslobađanje plaćanja cestarine' },
  {
    categoryNaziv: 'Mobilnost i pristupačnost',
    naziv: 'Oslobađanje plaćanja godišnje naknade za uporabu javnih cesta',
  },
  {
    categoryNaziv: 'Mobilnost i pristupačnost',
    naziv: 'Oslobođenje od plaćanja boravišne pristojbe',
  },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Osposobljavanje za vozače amatere' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Parkiranje bez naplate' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Popust na članarinu u HAK-u' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Povlastice u prijevozu' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Povlastice u telekomunikaciji' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Povlašteno plaćanje RTV pristojbe' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Prijevoz osoba s invaliditetom' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Prijevoz prilagođenim kombi vozilom' },
  { categoryNaziv: 'Mobilnost i pristupačnost', naziv: 'Prilagodba vozila' },
  {
    categoryNaziv: 'Mobilnost i pristupačnost',
    naziv: 'Putovanje autobusom s kolicima u prtljažniku',
  },
  {
    categoryNaziv: 'Mobilnost i pristupačnost',
    naziv: 'Sufinanciranje godišnje karte u javnom prijevozu',
  },
  {
    categoryNaziv: 'Mobilnost i pristupačnost',
    naziv: 'Sufinanciranje mjesečnih karata za javni prijevoz',
  },
  {
    categoryNaziv: 'Mobilnost i pristupačnost',
    naziv: 'Sufinanciranje troškova prijevoza na rehabilitaciju',
  },
  {
    categoryNaziv: 'Mobilnost i pristupačnost',
    naziv: 'Sufinanciranje troškova prijevoza radi školovanja',
  },
  {
    categoryNaziv: 'Mobilnost i pristupačnost',
    naziv: 'Pravo na korištenje parkirališnih mjesta obilježenih znakom pristupačnosti',
  },

  // Život u zajednici
  { categoryNaziv: 'Život u zajednici', naziv: 'Glasovanje' },
  { categoryNaziv: 'Život u zajednici', naziv: 'Informiranje osoba s invaliditetom' },
  { categoryNaziv: 'Život u zajednici', naziv: 'Organiziranje slobodnog vremena' },
  { categoryNaziv: 'Život u zajednici', naziv: 'Prevođenje na hrvatski znakovni jezik' },
  { categoryNaziv: 'Život u zajednici', naziv: 'Prilagođeno informiranje' },
  { categoryNaziv: 'Život u zajednici', naziv: 'Usluga osobne asistencije' },
  { categoryNaziv: 'Život u zajednici', naziv: 'Videći pratitelj za slijepe osobe' },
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
          and: [{ naziv: { equals: item.naziv } }, { kategorija: { equals: categoryId } }],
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
