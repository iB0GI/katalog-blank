import config from '@/payload.config'
import { getPayload } from 'payload'
import { isDuplicateError } from '../lib/is-duplicate-error'
import { createLexicalFromParagraphs } from '../lib/lexical'

const LEGAL_ITEMS = [
  {
    type: 'about' as const,
    naziv: 'O katalogu',
    paragraphs: [
      'Izrada Kataloga prava i usluga za osobe s invaliditetom potaknuta je našim dugogodišnjim iskustvom pružanja usluga osobama s invaliditetom kao i iskustvom suradnje sa brojnim pružateljima usluga različitih sektora. Katalog sadrži popis prava i usluga koje osobe s invaliditetom mogu ostvariti na temelju svoga invaliditeta, a koje im omogućuju propisi sa lokalne razine kao i propisi doneseni na državnoj razini.',
      'Katalog sadrži podatke o vrsti i sadržaju prava/usluge ,uvjetima i načinu ostvarenja prava/usluge te o pružateljima usluga koji su podijeljeni po različitim tematskim područjima.',
      'Katalog je primarno namijenjen osobama s invaliditetom i njihovim obiteljima ali smatramo da može biti koristan i drugim dionicima koji se kroz svoju djelatnost bave osobama s invaliditetom. Ovakav Katalog usluga je jedinstven primjer u našoj zajednici iz razloga što je interaktivan i ima mogućnost brzog i jednostavnog unošenja novih usluga od strane samoga pružatelja.',
      'Zahvaljujući Karlovačkoj županiji koja je financijski podržala ideju izrade Kataloga i Ministarstvu za demografiju, obitelj, mlade i socijalnu politike koje je podržalo nadogradnju Kataloga, u našoj županiji imamo stvorenu on line platformu za razvoj usluga za osobe s invaliditetom koja može poslužiti kao model u daljnjem osiguravanju pristupačnosti podataka i informacija osobama s invaliditetom.',
    ],
  },
  {
    type: 'privacy' as const,
    naziv: 'Politika privatnosti',
    paragraphs: [
      '1. Podaci koje prikupljamo\nPrikupljamo samo one podatke koji su nužni za pružanje naših usluga:\n\nOsobni podaci: Ime, prezime, adresa e-pošte, broj telefona (ako ispunite kontakt formu ili se registrirate).\nTehnički podaci: IP adresa, vrsta preglednika i kolačići (cookies) koji nam pomažu razumjeti kako koristite našu stranicu.',
      '2. Svrha prikupljanja podataka\nVaše podatke koristimo isključivo u sljedeće svrhe:\n\nOdgovaranje na vaše upite putem kontakt forme.\nPoboljšanje korisničkog iskustva na našoj web stranici.\nSlanje newslettera (samo ako ste dali izričitu privolu).\nIspunjenje zakonskih obveza (npr. izdavanje računa).',
      '3. Dijeljenje podataka s trećim stranama\nVaše osobne podatke ne prodajemo niti iznajmljujemo trećim stranama. Možemo ih dijeliti samo s pouzdanim partnerima koji nam pomažu u radu (npr. servis za slanje e-mailova ili hosting provajder), pod uvjetom da oni jamče sigurnost podataka prema GDPR standardima.',
      '4. Kolačići (Cookies)\nNaša stranica koristi kolačiće kako bi radila ispravno. Možete ih isključiti u postavkama svog preglednika, ali to može utjecati na funkcionalnost stranice.',
      '5. Vaša prava\nU svakom trenutku imate pravo na:\n\nPristup svojim podacima.\nIspravak netočnih podataka.\nBrisanje podataka ("pravo na zaborav").\nPovlačenje privole za obradu podataka.',
      '6. Kontakt\nZa sva pitanja vezana uz vašu privatnost, možete nas kontaktirati na:\n\nEmail: [tvoj@email.com]\nAdresa: [Adresa tvrtke, ako je primjenjivo]',
    ],
  },
  {
    type: 'terms' as const,
    naziv: 'Uvjeti korištenja',
    paragraphs: [
      '1. Intelektualno vlasništvo\nSav sadržaj na ovoj stranici (tekstovi, grafike, logotipi, slike, video zapisi) vlasništvo je [Naziv tvrtke/obrta] ili naših partnera. Zabranjeno je kopiranje, distribucija ili prodaja bilo kojeg dijela sadržaja bez naše izričite pismene dozvole.',
      '2. Pravila ponašanja korisnika\nKorištenjem stranice pristajete da nećete:\n\nObjavljivati nezakonit, uvredljiv ili štetan sadržaj.\nPokušavati hakirati stranicu ili ometati njezin rad.\nKoristiti automatske sustave (botove) za prikupljanje podataka bez dopuštenja.',
      '3. Ograničenje odgovornosti\nTrudimo se da sve informacije na stranici budu točne i ažurne. Međutim:\n\nSadržaj na stranici služi isključivo u informativne svrhe.\nNe preuzimamo odgovornost za bilo kakvu štetu (izravnu ili neizravnu) nastalu korištenjem informacija s ove stranice.\nStranica može sadržavati poveznice na vanjske web stranice na čiji sadržaj nemamo utjecaj.',
      '4. Registracija i korisnički računi (ako je primjenjivo)\nAko kreirate račun na našoj stranici:\n\nOdgovorni ste za čuvanje tajnosti svoje lozinke.\nDužni ste nam dati točne i istinite podatke.\nZadržavamo pravo da ugasimo račun korisnicima koji krše ove uvjete.',
      '5. Prodaja i povrati (ako imaš Web Shop)\nCijene: Sve cijene su izražene u [Valuta] i uključuju [navedi porez, npr. PDV].\nDostava: Rokovi dostave su okvirni i ovise o dostavnim službama.\nPovrat: Sukladno Zakonu o zaštiti potrošača, imate pravo na povrat robe u roku od 14 dana od primitka, bez navođenja razloga (uz određene iznimke).',
      '6. Izmjene uvjeta\nZadržavamo pravo izmjene ovih Uvjeta korištenja u bilo kojem trenutku. Sve promjene stupaju na snagu trenutkom objave na web stranici.',
      '7. Nadležnost suda\nU slučaju spora, pokušat ćemo ga riješiti mirnim putem. Ako to nije moguće, nadležan je sud u [Tvoj grad, npr. Zagrebu].',
    ],
  },
  {
    type: 'cookie' as const,
    naziv: 'Politika kolačića',
    paragraphs: [
      '1. Što su kolačići?\nKolačići su male tekstualne datoteke koje web stranica pohranjuje na vaše računalo ili mobilni uređaj kada je posjetite. Oni omogućuju stranici da "zapamti" vaše radnje ili postavke (poput prijave, jezika ili veličine fonta) kroz određeno vrijeme.',
      '2. Vrste kolačića koje koristimo\nKolačiće dijelimo prema njihovoj svrsi:\n\nNeophodni kolačići: Nužni su za pravilan rad stranice (npr. košarica u web shopu ili sigurnosna prijava). Bez njih stranica ne može funkcionirati.\nAnalitički kolačići: Pomažu nam razumjeti kako posjetitelji koriste stranicu (npr. Google Analytics). Svi podaci su anonimni.\nFunkcionalni kolačići: Omogućuju stranici da zapamti vaše odabire (npr. tamni način rada ili jezik).\nMarketinški kolačići: Koriste se za praćenje posjetitelja kroz web stranice kako bi se prikazivali oglasi koji su relevantni i zanimljivi pojedinom korisniku.',
      '3. Popis kolačića (primjer tablice)\nAko koristiš specifične alate, preporučljivo je navesti.',
      '4. Kako možete upravljati kolačićima?\nVećina preglednika omogućuje vam da blokirate ili izbrišete kolačiće putem postavki:\n\nGoogle Chrome: Postavke > Privatnost i sigurnost > Kolačići.\nMozilla Firefox: Postavke > Privatnost i sigurnost > Kolačići i podaci web-mjesta.\nSafari: Postavke > Privatnost > Blokiraj sve kolačiće.\n\nNapomena: Ako blokirate sve kolačiće, određeni dijelovi naše web stranice možda neće raditi ispravno.',
      '5. Promjene u politici\nZadržavamo pravo izmjene ove Politike kolačića u bilo kojem trenutku. Sve promjene bit će objavljene na ovoj stranici.',
    ],
  },
]

export async function seedLegal() {
  const payload = await getPayload({ config })

  for (const item of LEGAL_ITEMS) {
    try {
      const existing = await payload.find({
        collection: 'legal',
        where: { type: { equals: item.type } },
        limit: 1,
      })

      if (existing.docs[0]) {
        await payload.update({
          collection: 'legal',
          id: existing.docs[0].id,
          data: {
            naziv: item.naziv,
            tekst: createLexicalFromParagraphs(item.paragraphs),
          },
        })
        console.log('Updated legal:', item.type)
      } else {
        await payload.create({
          collection: 'legal',
          data: {
            type: item.type,
            naziv: item.naziv,
            tekst: createLexicalFromParagraphs(item.paragraphs),
          },
        })
        console.log('Created legal:', item.type)
      }
    } catch (err) {
      if (isDuplicateError(err, 'type')) {
        console.log('Legal already exists:', item.type)
      } else {
        console.error('Error seeding legal:', item.type, JSON.stringify(err, null, 2))
      }
    }
  }

  console.log('✅ All legal documents processed')
}
