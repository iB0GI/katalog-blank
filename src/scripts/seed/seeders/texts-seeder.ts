import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Tekst } from '@/payload-types'
import { slugify } from '@/utils/slugify'
import { isDuplicateError } from '../lib/is-duplicate-error'
import { createLexicalFromParagraphs, createLexicalFromText } from '../lib/lexical'

type TekstCreateData = Required<
  Pick<Tekst, 'kategorija' | 'prava-i-usluge' | 'naslov' | 'slug'>
> &
  Partial<
    Omit<
      Tekst,
      | 'id'
      | 'kategorija'
      | 'prava-i-usluge'
      | 'naslov'
      | 'slug'
      | 'tekstSearch'
      | 'updatedAt'
      | 'createdAt'
    >
  >

const SERVICE_TEXTS: Record<string, string[]> = {
  'Izravan upis u dječji vrtić': [
    'Sukladno Pravilniku o upisu djece u Dječji vrtić Karlovac od 04. svibnja 2018. godine dijete s teškoćama u razvoju ne podliježe postupku bodovanja prilikom upisa u vrtić, odnosno ima izravan upis.',
    'O upisu djeteta s teškoćama u razvoju odlučuje Povjerenstvo za upis djece na temelju dokumentacije i procjene stručnog tima o psihofizičkom statusu i potrebama djeteta za odgovarajućim programima i uvjetima koje vrtić može ponuditi.',
    'Roditelj je dužan dostaviti vrtiću nalaz i mišljenje prvostupanjskog tijela vještačenja, uz obvezu odazivanja na poziv vrtića radi davanja mišljenja stručnog tima o postojanju uvjeta za integraciju djeteta u redovite programe ili uključivanje u drugi odgovarajući program koji vrtić može ponuditi.',
    'Ako dvoje ili više djece ostvari jednak broj bodova, prvenstvo upisa ima dijete starije kronološke dobi.',
    'U dječjem vrtiću Karlovac za potrebe djece s teškoćama u razvoju osiguravaju se pomagači u vrtiću.',
    'Dječji vrtić Karlovac za djecu sa motoričkim teškoćama provodi i program integracije djece s motoričkim teškoćama u redovne skupine.',
  ],
  'Prilagođena podrška za OSI': [
    'Registar osoba s invaliditetom kojega vodi Hrvatski zavod za javno zdravstvo prikuplja podatke osoba s invaliditetom kako bi im se omogućila prilagođena podrška u izvanrednim i kriznim situacijama u kojima je ugrožena njihova sigurnost, zdravlje i život. Podaci se prikupljaju putem portala e-Građani, direktno preko poveznice: https://hana.hzjz.hr.',
  ],
  'Besplatno članstvo': [
    'Osobe s invaliditetom i osobe u njihovoj pratnji oslobođene su plaćanja članarine uz predočenje potvrde o upisu u Registar osoba s invaliditetom.',
  ],
  'Pravo na korištenje parkirališnih mjesta obilježenih znakom pristupačnosti': [
    'Pravo na parkiranje vozila kojima se prevoze osobe s invaliditetom na parkirališno mjesto koje je za tu svrhu posebno obilježeno, a označava se simbolom znaka pristupačnosti imaju osobe s invaliditetom imatelji Europske parkirališne karte za osobe s invaliditetom.',
  ],
  'Oslobađanje plaćanja godišnje naknade za uporabu javnih cesta': [
    'Oslobođenje od plaćanja godišnje naknade za uporabu javnih cesta koja se plaća pri registraciji motornih i priključnih vozila ili prilikom produženja važenja prometne dozvole moguće je za jedan osobni automobil koji osoba s invaliditetom ima u svom vlasništvu odnosno koji koristi na temelju ugovora o leasingu.',
    'Maloljetne osobe i osobe s invaliditetom koje su lišene poslovne sposobnosti ili osobe s invaliditetom koje nemaju osobni automobil u svom vlasništvu odnosno automobil koji koriste na temelju ugovora o leasingu imaju pravo na oslobađanje od plaćanja godišnje naknade za uporabu javnih cesta za osobe s invaliditetom za jedan osobni automobil koji je u vlasništvu njihovih roditelja ili skrbnika odnosno za automobil koji roditelji/skrbnici koriste na temelju ugovora o leasingu.',
  ],
  'Oslobađanje plaćanja cestarine': [
    'Pravo se priznaje određenim kategorijama osoba s invaliditetom za osobni automobil kojim se prevozi i samo za prijevoz autocestom i objektom s naplatom koji se obavlja kao prijevoz za osobne potrebe osobe s invaliditetom.',
  ],
  'Naknada za tjelesno oštećenje': [
    'Tjelesno oštećenje postoji kada kod osiguranika nastane gubitak, bitnije oštećenje ili znatnija onesposobljenost pojedinog organa ili dijelova tijela, što otežava normalnu aktivnost organizma i zahtijeva veće napore u obavljanju životnih potreba, bez obzira na to uzrokuje li ili ne uzrokuje smanjenje ili gubitak radne sposobnosti.',
  ],
  'Staž mirovinskog osiguranja s povećanim trajanjem': [
    'Staž osiguranja s povećanim trajanjem računa se osiguranicima – osobama s invaliditetom: osobama oboljelim od distrofije i srodnih mišićnih i neuromišićnih bolesti, oboljelima od paraplegije, cerebralne i dječje paralize, multiple skleroze i srodnih bolesti, slijepim osobama, gluhim osobama, gluhoslijepim osobama, osobama oboljelim od reumatoidnog artritisa i drugih sustavnih upalnih bolesti zglobova i vezivnog tkiva (ankilozantni spondilitis, psorijatični artritis, seronegativni artritis, sistemski eritemski lupus, sklerodermija i polimiozitis/dermatomiozitis), osobama kod kojih postoje funkcionalni poremećaji zbog kojih se ne mogu samostalno kretati bez uporabe invalidskih kolica, te osobama s Downovim sindromom.',
    'Osiguranicima – osobama s invaliditetom svakih 12 mjeseci staža osiguranja računa se kao 15 mjeseci.',
  ],
  'Profesionalna rehabilitacija invalida rada': [
    'Profesionalna rehabilitacija je osposobljavanje invalida rada za rad radi očuvanja njegove preostale radne i opće sposobnosti, a obuhvaća skup mjera i aktivnosti prema propisima o profesionalnoj rehabilitaciji i zapošljavanju osoba s invaliditetom.',
    'Profesionalnu rehabilitaciju osiguranika provodi specijalizirana javna ustanova koja provodi profesionalnu rehabilitaciju osoba s invaliditetom.',
  ],
  'Besplatna pravna pomoć': [
    'Besplatna pravna pomoć se pruža prema odredbama Zakona o besplatnoj pravnoj pomoći sa svrhom ostvarenja jednakosti svih pred zakonom, osigurava građanima Republike Hrvatske i drugim osobama djelotvorno ostvarenje pravne zaštite te pristupa sudu i drugim javnopravnim tijelima pod jednakim uvjetima.',
    'Za ostvarivanje pravne pomoći uzima se u obzir i imovno stanje podnositelja zahtjeva. Pravna pomoć ostvaruje se kao primarna ili sekundarna pravna pomoć. Primarnu pravnu pomoć pružaju uredi, ovlaštene udruge i pravne klinike, a sekundarnu pravnu pomoć pružaju odvjetnici. Primarna pravna pomoć ostvaruje se izravnim obraćanjem pružatelju primarne pravne pomoći. Sekundarna pravna pomoć obuhvaća i oslobođenje od plaćanja troškova sudskog postupka i oslobođenje od plaćanja sudskih pristojbi.',
    'Bez utvrđivanja imovnog stanja pravna pomoć se može odobriti, između ostaloga, ako je osoba korisnik pomoći za uzdržavanje u skladu s posebnim propisima kojima je utvrđeno ostvarivanje prava iz sustava socijalne skrbi ili ako je osobi utvrđeno pravo na opskrbninu prema Zakonu o pravima hrvatskih branitelja iz Domovinskog rata i članova njihovih obitelji i Zakona o zaštiti vojnih i civilnih invalida rata.',
    'Postupak za odobravanje sekundarne pravne pomoći pokreće se podnošenjem zahtjeva na propisanom obrascu putem Upravnog odjela za opću upravu Karlovačke županije (za sve podnositelje zahtjeva koji na području županije imaju prebivalište ili boravište).',
  ],
  'Inkluzivni dodatak': [
    'Inkluzivni dodatak je novčana naknada namijenjena osobi s invaliditetom u svrhu prevladavanja različitih prepreka koje mogu sprječavati njezino puno i učinkovito sudjelovanje u društvu na ravnopravnoj osnovi s drugima.',
  ],
  'Pristupačan smještaj Hotel Korana-Srakovčić': [
    'U hotelskom predvorju uređen je WC za osobe s invaliditetom, a iz hotelskog predvorja postoji lift koji vodi do smještajnih jedinica. U sklopu smještajnih jedinica jedna soba u potpunosti je opremljena i namijenjena osobama s invaliditetom. Hotel ima online rezervacijski sustav.',
  ],
  'Pristupačan smještaj Hotel Europa': [
    'U hotelskom predvorju uređen je WC za osobe s invaliditetom, a iz hotelskog predvorja postoji lift koji vodi do smještajnih jedinica. Hotel ima online rezervacijski sustav preko web servisa www.booking.com.',
  ],
  'Pristupačno gradsko kupalište': [
    'U sklopu gradskog kupališta u Karlovcu, tzv. Foginovog kupališta, za osobe s invaliditetom osigurana je pristupačnost kroz podiznu platformu za ulazak u vodu, prilagođeni sanitarni čvor i svlačionicu te program plivanja uz pratnju spašavača.',
  ],
  'Turističko vođenje na hrvatsko znakovnom jeziku': [
    'Osobe s oštećenjem sluha imaju mogućnost korištenja usluge turističkog vođenja po gradu Karlovcu na hrvatskom znakovnom jeziku za gluhe osobe.',
  ],
  'Pravo na obvezno zdravstveno osiguranje': [
    'Djeca koja su status osigurane osobe stekla kao članovi obitelji osiguranika koja postanu potpuno i trajno nesposobna za samostalan život i rad, sukladno posebnim propisima, prije navršene 18. godine života, zadržavaju status osigurane osobe kao članovi obitelji osiguranika za sve vrijeme trajanja te nesposobnosti, ako pravo na obvezno zdravstveno osiguranje ne mogu ostvariti po drugoj osnovi.',
    'Pravo na obvezno zdravstveno osiguranje mogu steći i djeca osiguranika koja su nakon navršene 18. godine života postala potpuno i trajno nesposobna za samostalan život i rad, sukladno posebnim propisima, ako ih osiguranik uzdržava i ako pravo na obvezno zdravstveno osiguranje ne mogu ostvariti po drugoj osnovi.',
  ],
  'Dopunsko zdravstveno osiguranje na teret Republike Hrvatske': [
    'Za osigurane osobe s invaliditetom koje imaju 100 posto oštećenja organizma, odnosno tjelesnog oštećenja prema posebnim propisima, za osobe kod kojih je utvrđeno više vrsta oštećenja, te za osobe s tjelesnim ili mentalnim oštećenjem ili psihičkom bolešću zbog kojih ne mogu samostalno izvoditi aktivnosti primjerene životnoj dobi sukladno propisima o socijalnoj skrbi, sredstva za premiju dopunskoga zdravstvenog osiguranja koje provodi HZZO osiguravaju se u državnom proračunu.',
  ],
  'Fizikalna terapija u kući': [
    'Osigurana osoba može ostvariti pravo na provođenje fizikalne terapije u kući u slučaju kada je potpuno nepokretna, odnosno teško pokretna zbog: reumatskih ili neuroloških bolesti, politraume ili traume, kompliciranih kirurških ili ortopedskih zahvata i drugih stanja koja za svaki slučaj posebno utvrđuje liječničko povjerenstvo HZZO-a.',
  ],
}

function paragraphsToTekst(paragraphs: string[]) {
  return paragraphs.length > 1
    ? createLexicalFromParagraphs(paragraphs)
    : createLexicalFromText(paragraphs[0])
}

function hasSeederCopy(serviceNaziv: string): boolean {
  return Object.prototype.hasOwnProperty.call(SERVICE_TEXTS, serviceNaziv)
}

export async function seedTexts() {
  const payload = await getPayload({ config })

  const { docs: services } = await payload.find({
    collection: 'prava-usluge',
    limit: 500,
    depth: 1,
  })

  const nazivCount = new Map<string, number>()
  for (const s of services) {
    nazivCount.set(s.naziv, (nazivCount.get(s.naziv) ?? 0) + 1)
  }

  for (const service of services) {
    if (!hasSeederCopy(service.naziv)) {
      continue
    }

    const paragraphs = SERVICE_TEXTS[service.naziv]
    const tekst = paragraphsToTekst(paragraphs)

    try {
      const existing = await payload.find({
        collection: 'tekst',
        where: { 'prava-i-usluge': { equals: service.id } },
        limit: 1,
      })

      const existingDoc = existing.docs[0]
      if (existingDoc) {
        await payload.update({
          collection: 'tekst',
          id: existingDoc.id,
          data: { tekst },
        })
        console.log('Updated text body for service:', service.naziv)
        continue
      }

      const categoryId =
        typeof service.kategorija === 'number'
          ? service.kategorija
          : service.kategorija &&
              typeof service.kategorija === 'object' &&
              'id' in service.kategorija
            ? (service.kategorija as { id: number }).id
            : null

      if (categoryId == null) {
        console.warn('Skipping text seed: service has no category id:', service.naziv)
        continue
      }

      const categoryNaziv =
        typeof service.kategorija === 'object' &&
        service.kategorija &&
        'naziv' in service.kategorija
          ? (service.kategorija as { naziv: string }).naziv
          : null
      const needsSuffix = (nazivCount.get(service.naziv) ?? 0) > 1
      const naslov =
        needsSuffix && categoryNaziv ? `${service.naziv} – ${categoryNaziv}` : service.naziv

      const data: TekstCreateData = {
        kategorija: categoryId,
        'prava-i-usluge': service.id,
        naslov,
        slug: slugify(naslov),
        tekst,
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
