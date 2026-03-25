import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Pruzatelji } from '@/payload-types'
import { isDuplicateError } from '../lib/is-duplicate-error'
import { createLexicalFromText } from '../lib/lexical'

type PruzateljiCreateData = Required<Pick<Pruzatelji, 'naziv' | 'institucija'>> &
  Partial<Omit<Pruzatelji, 'id' | 'naziv' | 'institucija' | 'updatedAt' | 'createdAt'>>

type ProviderRow = {
  naziv: string
  institucija: string
  adresa?: string
  mjesto?: string
  'postanski-broj'?: string
  'uvjeti-pruzanja-usluge'?: string
  'radno-vrijeme-tekst'?: string
  telefon?: string
  'telefon-2'?: string
  fax?: string
  mail?: string
  link?: string
  predsjednik?: string
}

const PROVIDERS: ProviderRow[] = [
  {
    naziv: 'Gradski muzej Karlovac',
    institucija: 'Gradski muzej Karlovac',
    adresa: 'Strossmayerov trg 7',
    mjesto: 'Karlovac',
    'postanski-broj': '47 000',
    telefon: '047/615 980',
    fax: '047/615 981',
    mail: 'gradski-muzej@ka.t-com.hr',
    link: 'https://mgk.hr/',
  },
  {
    naziv: 'Zavičajni muzej Ozalj',
    institucija: 'Zavičajni muzej Ozalj',
    adresa: 'Cesta Zrinskih i Frankopana 2',
    mjesto: 'Ozalj',
    'postanski-broj': '47280',
    telefon: '047/732-271',
    mail: 'muzoz@ka.t-com.hr',
    link: 'https://www.zmo.hr/',
  },
  {
    naziv: 'Zavičajni muzej Ogulin',
    institucija: 'Zavičajni muzej Ogulin',
    adresa: 'Trg hrvatskih rodoljuba',
    mjesto: 'Ogulin',
    'postanski-broj': '47 000',
    telefon: '047 522 502',
    mail: 'muzejog@gmail.com',
    link: 'https://zavicajni-muzej-ogulin.hr/',
  },
  {
    naziv: 'Nacionalna i sveučilišna knjižnica u Zagrebu',
    institucija: 'Nacionalna i sveučilišna knjižnica u Zagrebu',
    adresa: 'Ulica Hrvatske bratske zajednice 4 p.p. 550',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    telefon: '385 1 616 4002',
    fax: '01/616-4040',
    mail: 'informacijski.centar@nsk.hr',
    link: 'https://www.nsk.hr/',
  },
  {
    naziv: 'Gradska knjižnica "Ivan Goran Kovačić" Karlovac',
    institucija: 'Gradska knjižnica "Ivan Goran Kovačić" Karlovac',
    adresa: 'Ljudevita Šestića 1',
    mjesto: 'Karlovac',
    'postanski-broj': '47 000',
    telefon: '047/412-377',
    mail: 'info@gkka.hr',
    link: 'https://gkka.hr/',
  },
  {
    naziv: 'Hrvatski zavod za mirovinsko osiguranje – Područni ured u Karlovcu',
    institucija: 'Hrvatski zavod za mirovinsko osiguranje – Područni ured u Karlovcu',
    adresa: 'Ulica Kralja Tomislava 8',
    mjesto: 'Karlovac',
    'postanski-broj': '47 000',
    telefon: '047/658-777',
    'telefon-2': '047/658-788',
    mail: 'karlovac@mirovinsko.hr',
  },
  {
    naziv: 'Udruga osoba s invaliditetom Karlovačke županije',
    institucija: 'Udruga osoba s invaliditetom Karlovačke županije',
    adresa: 'Banjavčićeva 20',
    mjesto: 'Karlovac',
    'postanski-broj': '47 000',
    telefon: '047/615-063',
    'telefon-2': '091/750-2711',
    mail: 'udruga@uosikazu.hr',
    link: 'https://uosikazu.hr/',
    predsjednik: 'Gordana Jurčević',
  },
  {
    naziv: 'Paraatletski klub Karlovac',
    institucija: 'Paraatletski klub Karlovac',
    adresa: 'Banjavčićeva 20',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'telefon-2': '098/950-4669',
    predsjednik: 'Juraj Škrtić',
  },
  {
    naziv: 'Društvo multiple skleroze Karlovačke županije',
    institucija: 'Društvo multiple skleroze Karlovačke županije',
    adresa: 'Banjavčićeva 20',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/412-998',
    mail: 'dms.karlovac@gmail.com',
    link: 'https://dms-karlovac.com/',
    predsjednik: 'Maja Liković Cipurić',
  },
  {
    naziv: 'Karlovačka udruga spinalno ozlijeđenih KaSpin',
    institucija: 'Karlovačka udruga spinalno ozlijeđenih KaSpin',
    adresa: 'Antuna Gustava Matoša 16',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'telefon-2': '098/670-434',
    mail: 'info@kaspin.hr',
    link: 'https://kaspin.hr/',
    predsjednik: 'Martina Benić',
  },
  {
    naziv: 'Klub viseće kuglane osoba s invaliditetom Karlovac',
    institucija: 'Klub viseće kuglane osoba s invaliditetom Karlovac',
    adresa: 'Banjavčićeva 20',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'telefon-2': '098/9006-121',
    predsjednik: 'Josip Mateša',
  },
  {
    naziv: 'Rajska ptica-udruga za pomoć osobama s intelektualnim teškoćama Karlovačke županije',
    institucija:
      'Rajska ptica-udruga za pomoć osobama s intelektualnim teškoćama Karlovačke županije',
    adresa: 'Vladimira Nazora 16',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/631-570',
    mail: 'rajska.ptica@ka.t-com.hr',
    predsjednik: 'Marica Palajsa',
  },
  {
    naziv: 'Sportsko društvo slijepih " 4 rijeke" Karlovac',
    institucija: 'Sportsko društvo slijepih " 4 rijeke" Karlovac',
    adresa: 'Trg Josipa Jurja Strossmayera 2',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/414-049',
    mail: 'udruga.slijepih@ka.t-com.hr',
    predsjednik: 'Denis Velimirović',
  },
  {
    naziv: 'Sportsko društvo slijepih Karlovac',
    institucija: 'Sportsko društvo slijepih Karlovac',
    adresa: 'Tadije Smičiklasa 16',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/414-932',
    predsjednik: 'Ana Čunović',
  },
  {
    naziv: 'Sportsko rekreativni centar " Labrador"',
    institucija: 'Sportsko rekreativni centar " Labrador"',
    adresa: 'Kralja Tomislava 9',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/412-616',
    mail: 'src.labrador@gmail.com',
    predsjednik: 'Mirsad Bećirović',
  },
  {
    naziv: 'Parastolnoteniski klub Karlovac',
    institucija: 'Parastolnoteniski klub Karlovac',
    adresa: 'Banjavčićeva 20',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    predsjednik: 'Juraj Škrtić',
  },
  {
    naziv: 'Udruga za djecu s teškoćama u razvoju " Zvončići"',
    institucija: 'Udruga za djecu s teškoćama u razvoju " Zvončići"',
    adresa: 'Trg Sv.Franje Ksaverskog 2',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/431-553',
    'telefon-2': '091/140-5969',
    mail: 'zvoncici.karlovac@gmail.com',
    predsjednik: 'Snježana Čop',
  },
  {
    naziv: 'Udruga Frendofon',
    institucija: 'Udruga Frendofon',
    adresa: 'Gornje Stative 93',
    mjesto: 'Gornje stative',
    'postanski-broj': '47000',
    'telefon-2': '098/178-1085',
    mail: 'frendofon@gmail.com',
    link: 'https://frendofon.hr/',
    predsjednik: 'Jasmina Kundić',
  },
  {
    naziv: 'Udruga gluhih i nagluhih Karlovačke županije',
    institucija: 'Udruga gluhih i nagluhih Karlovačke županije',
    adresa: 'Šebetićeva 3',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/615-408',
    mail: 'udruga.gluhihka@gmail.com',
    predsjednik: 'Anton Šegovac',
  },
  {
    naziv: 'Udruga invalida rada Grada Karlovca',
    institucija: 'Udruga invalida rada Grada Karlovca',
    adresa: 'Banjavčićeva 20',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/616-223',
    predsjednik: 'Josip Lukačić',
  },
  {
    naziv: 'Udruga invalida rada i drugih OSI grada Duga Rese',
    institucija: 'Udruga invalida rada i drugih OSI grada Duga Rese',
    adresa: 'Mrežnička obala 8',
    mjesto: 'Duga Resa',
    'postanski-broj': '47250',
    telefon: '047/844-790',
    mail: 'info@uir-dugaresa.com',
    predsjednik: 'Josipa Urem',
  },
  {
    naziv: 'Udruga invalida rada Karlovačke županije',
    institucija: 'Udruga invalida rada Karlovačke županije',
    adresa: 'Banjavčićeva 20',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'telefon-2': '091/223-3645',
    mail: 'uir.kazup@gmail.com',
    predsjednik: 'Mirjana Markešić',
  },
  {
    naziv: 'Udruga roditelja djece s poteškoćama u razvoju i osoba s invaliditetom Radost Ogulin',
    institucija:
      'Udruga roditelja djece s poteškoćama u razvoju i osoba s invaliditetom Radost Ogulin',
    adresa: 'Josipa Jurja Strossmayera 8',
    mjesto: 'Ogulin',
    'postanski-broj': '47300',
    telefon: '047/525-336',
    'telefon-2': '099/7910-375',
    mail: 'udruga.roditelja.djeceinvalida@ka.t-com.hr',
    predsjednik: 'Dragica Luketić',
  },
  {
    naziv: 'Udruga slijepih Karlovačke županije',
    institucija: 'Udruga slijepih Karlovačke županije',
    adresa: 'Josipa Jurja Strossmayera 2',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/614-242',
    mail: 'udruga.slijepih@ka.t-com.hr',
    predsjednik: 'Denis Velimirović',
  },
  {
    naziv: 'Udruga slijepih Ogulin',
    institucija: 'Udruga slijepih Ogulin',
    adresa: 'Josipa Jurja Strossmayera 8',
    mjesto: 'Ogulin',
    'postanski-broj': '47300',
    telefon: '047/522-104',
    mail: 'udruga.slijepih.ogulin@gmail.com',
    link: 'https://www.udrugaslijepihogulin.hr/',
    predsjednik: 'Miljenko Vučić',
  },
  {
    naziv: 'Udruga slijepih USKA',
    institucija: 'Udruga slijepih USKA',
    adresa: 'Kralja Tomislava 9',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'telefon-2': '091/6000-616',
    predsjednik: 'Mirsad Bećirević',
  },
  {
    naziv: 'Udruga za sport i rekreaciju osoba s tjelesnim invaliditetom',
    institucija: 'Udruga za sport i rekreaciju osoba s tjelesnim invaliditetom',
    adresa: 'Banjavčićeva 20',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    predsjednik: 'Petar Mihalić',
  },
  {
    naziv: 'Hrvatska odvjetnička komora',
    institucija: 'Hrvatska odvjetnička komora',
    adresa: 'Koturaška 53/II',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    telefon: '01/6165-200',
    mail: 'hok-cba@hok-cba.hr',
  },
  {
    naziv: 'Hrvatski zavod za mirovinsko osiguranje - Naknada za tjelesno oštećenje',
    institucija: 'Hrvatski zavod za mirovinsko osiguranje',
    adresa: 'Antuna Mihanovića 3',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    'uvjeti-pruzanja-usluge':
      'Pravo na naknadu zbog tjelesnog oštećenja može ostvariti osiguranik kod kojega je utvrđeno tjelesno oštećenje od najmanje 30%, a koje je nastalo kao posljedica ozljede na radu ili profesionalne bolesti. Postupak za priznavanje prava na naknadu za tjelesno oštećenje pokreće se podnošenjem zajtjeva u područnoj službi ,uredu ili ispostavi HZMO prema mjestu prebivališta/boravišta podnositelja . Zahtjevu je potrebno priložiti medicinsku dokumentaciju,popunjeni obrazac zahtjeva,potvrdu ozljede o radu ukoliko je osoba ima. Za više informacija o uvjetima ostvarivanja ovoga prava možete se obratiti Ispostavi HZMO-a prema mjestu Vašeg prebivališta.',
    telefon: '01/45 95 011',
  },
  {
    naziv:
      'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu-Ispostava u Dugoj Resi',
    institucija:
      'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu-Ispostava u Dugoj Resi',
    adresa: 'Bosiljevićeva 71',
    mjesto: 'Duga Resa',
    'postanski-broj': '47250',
    telefon: '047/844-632',
    fax: '047/844-632',
  },
  {
    naziv: 'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu-Ispostava u Ozlju',
    institucija:
      'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu-Ispostava u Ozlju',
    adresa: 'Zrinskih i Frankopana 8',
    mjesto: 'Ozalj',
    'postanski-broj': '47280',
    telefon: '047/732-278',
    fax: '047/732-278',
  },
  {
    naziv: 'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu- Ispostava u Ogulinu',
    institucija:
      'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu- Ispostava u Ogulinu',
    adresa: 'I.B.Mažuranić 1',
    mjesto: 'Ogulin',
    'postanski-broj': '47300',
    telefon: '047/522-553',
    fax: '047/522-553',
  },
  {
    naziv: 'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu-Ispostava u Slunju',
    institucija:
      'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu-Ispostava u Slunju',
    adresa: 'Školska 2',
    mjesto: 'Slunj',
    'postanski-broj': '47240',
    telefon: '047/777-216',
    fax: '047/777-424',
  },
  {
    naziv: 'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu-Ispostava u Vojniću',
    institucija:
      'Hrvatski zavod za mirovinsko osiguranje-Područni ured u Karlovcu-Ispostava u Vojniću',
    adresa: 'Trg Stjepana Radića 1',
    mjesto: 'Vojnić',
    'postanski-broj': '47420',
    telefon: '047/883-196',
    fax: '047/883-196',
  },
  {
    naziv: 'Hrvatski zavod za mirovinsko osiguranje - Svojstvo osiguranika',
    institucija: 'Hrvatski zavod za mirovinsko osiguranje',
    adresa: 'Antuna Mihanovića 3',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    'uvjeti-pruzanja-usluge':
      'Svojstvo osiguranika – osobe s invaliditetom utvrđuje se rješenjem Hrvatskog zavoda za mirovinsko osiguranje na temelju nalaza i mišljenja Zavoda za vještačenje, profesionalnu rehabilitaciju i zapošljavanje osoba s invaliditetom na zahtjev osiguranika – osobe s invaliditetom. Za više informacija o uvjetima ostvarivanja ovoga prava možete se obratiti Ispostavi HZMO-a prema mjestu Vašeg prebivališta.',
    telefon: '01/45 95 011',
  },
  {
    naziv: 'Hrvatski zavod za mirovinsko osiguranje - Profesionalna rehabilitacija invalida rada',
    institucija: 'Hrvatski zavod za mirovinsko osiguranje',
    adresa: 'Antuna Mihanovića 3',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    'uvjeti-pruzanja-usluge':
      'Pravo na profesionalnu rehabilitaciju imaju: • radnici i s njima prema posebnim propisima izjednačene osobe, obrtnici te osobe koje samostalno obavljaju profesionalnu djelatnost kod kojih je prije navršene 55. godine života nastalo smanjenje sposobnosti za rad uz preostalu radnu sposobnost • ako je smanjenje radne sposobnosti uz preostalu radnu sposobnost nastalo zbog ozljede izvan rada ili bolesti, osiguranik ima pravo na profesionalnu rehabilitaciju ako ispunjava uvjete mirovinskog staža za stjecanje prava na invalidsku mirovinu • ako je smanjenje radne sposobnosti uz preostalu radnu sposobnost nastalo zbog ozljede na radu ili profesionalne bolesti, osiguranik ima pravo na profesionalnu rehabilitaciju bez obzira na dužinu mirovinskog staža. Za više informacija o uvjetima ostvarivanja ovoga prava možete se obratiti Ispostavi HZMO-a prema mjestu Vašeg prebivališta.',
    telefon: '01/45 95 011',
  },
  {
    naziv: 'Karlovačka županija-Upravni odjel za opću upravu',
    institucija: 'Karlovačka županija-Upravni odjel za opću upravu',
    adresa: 'Križanićeva 11',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/656-165',
    fax: '047/656-165',
    mail: 'bpp@udukz.hr',
  },
  {
    naziv: 'Pravni fakultet-Pravna klinika Zagreb',
    institucija: 'Pravni fakultet-Pravna klinika Zagreb',
    adresa: 'Palmotićeva 30',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    'uvjeti-pruzanja-usluge':
      'Pravna klinika Zagreb je jedinica Pravnog fakulteta u okviru koje studenti uz podršku svojih voditelja pružaju besplatnu pravnu pomoć građanima kojima je ona potrebna. Klinika u prvom redu pruža pravne savjete, pomažući korisnicima da se snađu u pravnim problemima s kojima se suočavaju. Osim toga, klinika može pomoći i u sastavljanju raznih pismena i podnesaka u upravnom i drugim postupcima.',
    telefon: '01/4811-324',
    mail: 'klinika@pravo.hr',
  },
  {
    naziv: 'Pravobranitelj za osobe s invaliditetom',
    institucija: 'Pravobranitelj za osobe s invaliditetom',
    adresa: 'Savska cesta 41/3',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    'uvjeti-pruzanja-usluge':
      'Svi gradani Republike Hrvatske mogu se obratiti Uredu pravobraniteljice za osobe s invaliditetom i podnijeti prijedlog za razmatranje pitanja od značaja za zaštitu prava i interesa osoba s invaliditetom i djece s teškoćama u razvoju. Pravobraniteljica će sve vaše primjedbe, upite, prijedloge i pritužbe razmotriti, a ako nije nadležna za postupanje po njima, savjetovat će vas o tome koje bi vam tijelo moglo pomoći. Za prijavu je potrebno: ispuniti obrazac te priložiti preslike dokumentacije (medicinske nalaze, mišljenja, rješenja i sl.). Pravobraniteljica za osobe s invaliditetom dužna je u roku od 60 dana obavijestiti podnositelja o poduzetim aktivnostima. Sukladno Zakonu o pravobranitelju za osobe s invaliditetom (NN 107/07), pravobraniteljica za osobe s invaliditetom nije ovlaštena zastupati stranke u upravnim i sudskim postupcima.',
    telefon: '01/6102-170',
    mail: 'ured@posi.hr',
  },
  {
    naziv: 'Zajednica saveza osoba s invaliditetom Hrvatske',
    institucija: 'Zajednica saveza osoba s invaliditetom Hrvatske',
    adresa: 'Savska cesta 3/1',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    telefon: '01/48-13-999',
    mail: 'soih@soih.hr',
  },
  {
    naziv: 'Hotel Korana-Srakovčić',
    institucija: 'Hotel Korana-Srakovčić',
    adresa: 'Perivoj Josipa Vrbanića 8',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/609-090',
    'telefon-2': '091/521-6379',
  },
  {
    naziv: 'Restoran Lovački rog',
    institucija: 'Restoran Lovački rog',
    adresa: 'Zagrebačka 146',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/637-675',
  },
  {
    naziv: 'Hotel Europa',
    institucija: 'Hotel Europa',
    adresa: 'Banija 161',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/609-666',
    mail: 'rezervacije@hotel-europa.com.hr',
  },
  {
    naziv: 'Grad Karlovac',
    institucija: 'Grad Karlovac',
    adresa: 'Banjavčićeva 9',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
  },
  {
    naziv: 'Udruga turističkih vodiča Karlovačke županije " Bastion"',
    institucija: 'Udruga turističkih vodiča Karlovačke županije " Bastion"',
    adresa: 'Stjepana Seljana 48',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'telefon-2': '098/960-8955',
    mail: 'vodici.karlovac@gmail.com',
  },
  {
    naziv: 'Centar za profesionalnu rehabilitaciju Zagreb',
    institucija: 'Centar za profesionalnu rehabilitaciju Zagreb',
    adresa: 'Republike Austrije 1',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    telefon: '01/6461-230',
    fax: '01/6461-237',
    mail: 'info@cprz.hr',
  },
  {
    naziv: 'Centar za profesionalnu rehabilitaciju Rijeka',
    institucija: 'Centar za profesionalnu rehabilitaciju Rijeka',
    adresa: 'Republike Austrije 1',
    mjesto: 'Rijeka',
    'postanski-broj': '51000',
    telefon: '051/546-451',
    fax: '051/687-588',
    mail: 'info@cpr-rijeka.hr',
  },
  {
    naziv:
      'Zavod za vještačenje,profesionalnu rehabilitaciju i zapošljavanje osoba s invaliditetom',
    institucija:
      'Zavod za vještačenje,profesionalnu rehabilitaciju i zapošljavanje osoba s invaliditetom',
    adresa: 'Radnička cesta 1',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    telefon: '01/6040-495',
    mail: 'info@zosi.hr',
  },
  {
    naziv:
      'Zavod za vještačenje,profesionalnu rehabilitaciju i zapošljavanje osoba s invaliditetom-Izdvojeno mjesto rada Karlovac',
    institucija:
      'Zavod za vještačenje,profesionalnu rehabilitaciju i zapošljavanje osoba s invaliditetom-Izdvojeno mjesto rada Karlovac',
    adresa: 'Kralja Tomislava 8',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/658-820',
  },
  {
    naziv: 'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac',
    institucija: 'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac',
    adresa: 'Pavla Vitezovića 1',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/542-116',
    mail: 'karlovac_pu_pis@porezna-uprava.hr',
  },
  {
    naziv:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac-Ispostava Duga Resa',
    institucija:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac-Ispostava Duga Resa',
    adresa: 'Trg Sv.Jurja 1',
    mjesto: 'Duga Resa',
    'postanski-broj': '47250',
    telefon: '047/542-070',
    mail: 'dugaresa_pis@porezna-uprava.hr',
  },
  {
    naziv:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava.Područni ured Karlovac-Ispostava Karlovac',
    institucija:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava.Područni ured Karlovac-Ispostava Karlovac',
    adresa: 'Pavla Vitezovića 1',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/542-101',
    mail: 'karlovac_ipu_pis@porezna-uprava.hr',
  },
  {
    naziv:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac-Ispostava Karlovac,Samostalni izvršitelj Ozalj',
    institucija:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac-Ispostava Karlovac,Samostalni izvršitelj Ozalj',
    adresa: 'Kolodvorska 1a',
    mjesto: 'Ozalj',
    'postanski-broj': '47280',
    telefon: '047/542-041',
    mail: 'ozalj_pis@porezna-uprava.hr',
  },
  {
    naziv:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac,Ispostava Ogulin',
    institucija:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac,Ispostava Ogulin',
    adresa: 'B.Frankopana 11',
    mjesto: 'Ogulin',
    'postanski-broj': '47300',
    telefon: '047/542-055',
    mail: 'ogulin_pis@porezna-uprava.hr',
  },
  {
    naziv:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac.Ispostava Ogulin,Samostalni izvršitelj Slunj',
    institucija:
      'Ministarstvo financija Republike Hrvatske,Porezna uprava-Područni ured Karlovac.Ispostava Ogulin,Samostalni izvršitelj Slunj',
    adresa: 'Trg Dr. Franje Tuđmana 12',
    mjesto: 'Slunj',
    'postanski-broj': '47240',
    telefon: '047/542-186',
    mail: 'slunj_pis@porezna-uprava.hr',
  },
  {
    naziv:
      'Ministarstvo financija Republike Hrvatske, Porezna uprava-Područni ured Karlovac,Ispostava Ogulin,Samostalni izvršitelj Vojnić',
    institucija:
      'Ministarstvo financija Republike Hrvatske, Porezna uprava-Područni ured Karlovac,Ispostava Ogulin,Samostalni izvršitelj Vojnić',
    adresa: 'Trg Stjepana Radića 1',
    mjesto: 'Vojnić',
    'postanski-broj': '47220',
    telefon: '047/542-093',
    mail: 'vojnic_pis@porezna-uprava.hr',
  },
  {
    naziv: 'Hrvatski zavod za socijalni rad -županijska služba Karlovačke županije',
    institucija: 'Hrvatski zavod za socijalni rad -županijska služba Karlovačke županije',
    adresa: 'Vjekoslava Klaića 3',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'radno-vrijeme-tekst': 'ponedjeljak,utorak,četvrtak i petak od 8,00 do 13,00',
    telefon: '047/415-459',
    fax: '047/414-011',
    mail: 'zs-karlovacka@hzsr.hr',
  },
  {
    naziv: 'Hrvatski zavod za socijalni rad-Područni ured Karlovac',
    institucija: 'Hrvatski zavod za socijalni rad-Područni ured Karlovac',
    adresa: 'Vjekoslava Klaića 3',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'radno-vrijeme-tekst': 'ponedjeljak, srijeda i petak od 8,00 do 13,00',
    telefon: '047/415-459',
    fax: '047/414-011',
  },
  {
    naziv: 'Hrvatski zavod za socijalni rad-Područni ured Karlovac-Ozalj',
    institucija: 'Hrvatski zavod za socijalni rad-Područni ured Karlovac-Ozalj',
    adresa: 'Kurilovac 8',
    mjesto: 'Ozalj',
    'postanski-broj': '47280',
    telefon: '047/731-854',
    fax: '047/631-454',
  },
  {
    naziv: 'Hrvatski zavod za socijalni rad-Područni ured Karlovac-Vojnić',
    institucija: 'Hrvatski zavod za socijalni rad-Područni ured Karlovac-Vojnić',
    adresa: 'Stjepana Radića 1',
    mjesto: 'Vojnić',
    'postanski-broj': '47220',
    telefon: '047/883-058',
    fax: '047/883-210',
    mail: 'korisnik034@socskrb.hr',
  },
  {
    naziv: 'Hrvatski zavod za socijalni rad-Područni ured Ogulin',
    institucija: 'Hrvatski zavod za socijalni rad-Područni ured Ogulin',
    adresa: 'Vijenac Ive Marinkovića 1',
    mjesto: 'Ogulin',
    'postanski-broj': '47300',
    'radno-vrijeme-tekst': 'ponedjeljak,srijeda i petak od 8,00 do 12,00',
    telefon: '047/522-042',
    mail: 'korisnik056@socskrb.hr',
  },
  {
    naziv: 'Hrvatski zavod za socijalni rad- Područni ured Duga Resa',
    institucija: 'Hrvatski zavod za socijalni rad- Područni ured Duga Resa',
    adresa: '137. brigade 3',
    mjesto: 'Duga Resa',
    'postanski-broj': '47250',
    'radno-vrijeme-tekst': 'ponedjeljak, srijeda i petak od 8,00 do 13,00',
    telefon: '047/844-247',
    mail: 'korisnik019@socskrb.hr',
  },
  {
    naziv: 'Hrvatski zavod za socijalni rad-Područni ured Slunj',
    institucija: 'Hrvatski zavod za socijalni rad-Područni ured Slunj',
    adresa: 'Braće Radića 1',
    mjesto: 'Slunj',
    'postanski-broj': '47240',
    'radno-vrijeme-tekst': 'ponedjeljak, utorak i četvrtak od 7,00 do 15,00',
    telefon: '047/777-107',
    mail: 'korisnik079@socskrb.hr',
  },
  {
    naziv: 'Hrvatski zavod za zdravstveno osiguranje-Područna služba Karlovac',
    institucija: 'Hrvatski zavod za zdravstveno osiguranje-Područna služba Karlovac',
    adresa: 'Domobranska 4',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'radno-vrijeme-tekst': 'radnim danom od 8 do 16',
    telefon: '047/843-400',
    fax: '047/614-898',
    mail: 'pisarnica-karlovac@hzzo.hr',
  },
  {
    naziv: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Duga Resa',
    institucija: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Duga Resa',
    adresa: 'Trg Svetog Jurja 3',
    mjesto: 'Duga Resa',
    'postanski-broj': '47250',
    'radno-vrijeme-tekst': 'radnim danom od 8 do 16',
    telefon: '047/844-285',
    fax: '047/841-177',
    mail: 'pisarnica-karlovac@hzzo.hr',
  },
  {
    naziv: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Ogulin',
    institucija: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Ogulin',
    adresa: 'Ivane Brlić Mažuranić 3/e',
    mjesto: 'Ogulin',
    'postanski-broj': '47300',
    'radno-vrijeme-tekst': 'radnim danom od 8 do 16',
    telefon: '047/522-350',
    fax: '047/522-350',
    mail: 'pisarnica-karlovac@hzzo.hr',
  },
  {
    naziv: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Ozalj',
    institucija: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Ozalj',
    adresa: 'Trg braće Radića 5',
    mjesto: 'Ozalj',
    'postanski-broj': '47280',
    'radno-vrijeme-tekst': 'radnim danom od 8 do 16',
    telefon: '047/731-111',
    fax: '047/843-478',
    mail: 'pisarnica-karlovac@hzzo.hr',
  },
  {
    naziv: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Slunj',
    institucija: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Slunj',
    adresa: 'Školska 1',
    mjesto: 'Slunj',
    'postanski-broj': '47240',
    'radno-vrijeme-tekst': 'radnim danom od 7 do 15',
    telefon: '047/777-104',
    fax: '047/777-733',
    mail: 'pisarnica-karlovac@hzzo.hr',
  },
  {
    naziv: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Vojnić',
    institucija: 'Hrvatski zavod za zdravstveno osiguranje-Ispostava Vojnić',
    adresa: 'Trg S.Radića 1',
    mjesto: 'Vojnić',
    'postanski-broj': '44420',
    'radno-vrijeme-tekst': 'radnim danom od 7 do 15',
    telefon: '047/883-177',
    fax: '047/843-423',
    mail: 'pisarnica-karlovac@hzzo.hr',
  },
  {
    naziv: 'Hrvatski zavod za zdravstveno osiguranje-Područna služba Karlovac - Ugovaranje police',
    institucija: 'Hrvatski zavod za zdravstveno osiguranje-Područna služba Karlovac',
    adresa: 'Domobranska 4',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'uvjeti-pruzanja-usluge':
      'Ugovaranje police za ovu kategoriju osiguranika odobrava se temeljem predočenja izdanog rješenja nadležnog tijela iz kojega je vidljivo o kakvoj vrsti i stupnju oštećenja se radi.Ukoliko je u obrazloženju rješenja navedena i potreba novog kontrolnog vještačenja, tada HZZO izdaje policu na teret sredstava državnog proračuna na razdoblje od godinu dana. Temeljem istog rješenja, a na zahtjev osiguranika, HZZO produžuje postojeću policu ili izdaje novu policu sve do dana novog kontrolnog vještačenja. Stoga ukoliko je polica nakon godine dana istekla, a kontrolno vještačenje od strane Zavoda za vještačenje profesionalnu rehabilitaciju i zapošljavanje osoba s invaliditetom nije provedeno zbog čega nije niti doneseno novo rješenje o inkluzivnom dodatku, HZZO policu ne može produžiti odnosno ne može izdati novu policu bez potrebne dokumentacije, odnosno rješenja.Za više informacija o uvjetima ostvarivanja ovoga prava možete se obratiti Ispostavi HZMO-a prema mjestu Vašeg prebivališta.',
    'radno-vrijeme-tekst': 'radnim danom od 8 do 16',
    telefon: '047/843-400',
    fax: '047/614-898',
    mail: 'pisarnica-karlovac@hzzo.hr',
  },
  {
    naziv:
      'Hrvatski zavod za zdravstveno osiguranje-Područna služba Karlovac - Fizikalna terapija u kući',
    institucija: 'Hrvatski zavod za zdravstveno osiguranje-Područna služba Karlovac',
    adresa: 'Domobranska 4',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    'uvjeti-pruzanja-usluge':
      'Prijedlog za provođenje fizikalne terapije u kući osigurane osobe daje izabrani doktor primarne zdravstvene zaštite na osnovi mišljenja i nalaza doktora specijalista odgovarajuće specijalnosti. U nalazu doktor specijalist odgovarajuće specijalnosti obvezno određuje vrstu postupaka za fizikalnu terapiju u kući.Odobrenje za fizikalnu terapiju u kući osigurane osobe daje liječničko povjerenstvo Zavoda.Fizikalna terapija u kući osigurane osobe može trajati najdulje 15 dana (15 dolazaka), a može se produljiti za daljnjih 15 dana (15 dolazaka), na prijedlog doktora specijalista odgovarajuće specijalnosti nakon izvršenog pregleda osigurane osobe. U iznimnim slučajevima, prema prijedlogu doktora specijalista odgovarajuće specijalnosti, koji je ponovno pregledao osiguranu osobu, može se na osnovi odobrenja liječničkog povjerenstva Zavoda dodatno produljiti fizikalna terapija u kući.Za više informacija o uvjetima ostvarivanja ovoga prava možete se obratiti Ispostavi HZMO-a prema mjestu Vašeg prebivališta.',
    'radno-vrijeme-tekst': 'radnim danom od 8 do 16',
    telefon: '047/843-400',
    fax: '047/614-898',
    mail: 'pisarnica-karlovac@hzzo.hr',
  },
  {
    naziv: 'Agencija za komercijalnu djelatnost',
    institucija: 'Agencija za komercijalnu djelatnost',
    adresa: 'Savska cesta 31',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    'uvjeti-pruzanja-usluge':
      'Pravo na izdavanje Europske parkirališne karte za osobe s invaliditetom imaju; • osobe s invaliditetom s 80 % ili više postotaka tjelesnog oštećenja odnosno osobe s invaliditetom kod kojih je utvrđeno tjelesno oštećenje koje ima za posljedicu nesposobnost donjih ekstremiteta 60 % ili više • vozila udruga osoba s invaliditetom Ova karta vrijedi samo kada vozilom upravlja ili se nalazi u vozilu osoba s invaliditetom kojoj je priznato pravo na izdavanje Europske parkirališne karte .Europsku parkirališnu kartu za osobe s invaliditetom kao javnu ispravu po službenoj dužnosti ili na zahtjev stranke izdaje Agencija za komercijalnu djelatnost d.o.o. n na temelju službenih podataka dostavljenih iz Registra osoba s invaliditetom.',
    telefon: '01/3657-610',
    fax: '01/4843-523',
    mail: 'akd@akd.hr',
  },
  {
    naziv:
      'Hrvatski zavod za javno zdravstvo, Služba za javno zdravstvo,Registar osoba s invaliditetom',
    institucija:
      'Hrvatski zavod za javno zdravstvo, Služba za javno zdravstvo,Registar osoba s invaliditetom',
    adresa: 'Radnička cesta 22',
    mjesto: 'Zagreb',
    'postanski-broj': '10000',
    'uvjeti-pruzanja-usluge':
      'Osobe s invaliditetom samostalno mogu dopuniti svoje podatke podacima o telefonskim brojevima, mail adresama, preferiranom načinu komunikacije, detaljima vezanima uz adresu (koji kat, ulaz i slično) te podacima o skrbniku, prevoditelju ili asistentu. Osobe s invaliditetom upute za dopunu podataka pisanim putem mogu dobiti na broju 091 4683065 ili putem mail adrese: invaliditet@hzjz.hr.',
    telefon: '01/4863-222',
  },
  {
    naziv: 'Gradsko kazalište Zorin dom',
    institucija: 'Gradsko kazalište Zorin dom',
    adresa: 'Domobranska 1',
    mjesto: 'Karlovac',
    'postanski-broj': '47000',
    telefon: '047/614-950',
    'telefon-2': '091/614-95 00',
    mail: 'tajnistvo@zorin-dom.hr',
  },
]

export async function seedProviders() {
  const payload = await getPayload({ config })

  // Delete all existing providers first
  const existing = await payload.find({
    collection: 'pruzatelji',
    limit: 0,
    pagination: false,
  })
  const total = existing.totalDocs
  if (total > 0) {
    const all = await payload.find({
      collection: 'pruzatelji',
      limit: total,
      pagination: false,
    })
    for (const doc of all.docs) {
      await payload.delete({
        collection: 'pruzatelji',
        id: doc.id,
      })
    }
    console.log(`Deleted ${total} existing providers`)
  }

  for (const item of PROVIDERS) {
    try {
      const data: PruzateljiCreateData = {
        naziv: item.naziv,
        institucija: item.institucija,
        adresa: item.adresa?.trim() || undefined,
        mjesto: item.mjesto?.trim() || undefined,
        'postanski-broj': item['postanski-broj']?.trim() || undefined,
        telefon: item.telefon?.trim() || undefined,
        'telefon-2': item['telefon-2']?.trim() || undefined,
        fax: item.fax?.trim() || undefined,
        mail: item.mail?.trim() || undefined,
        link: item.link?.trim() || undefined,
        predsjednik: item.predsjednik?.trim() || undefined,
        'uvjeti-pruzanja-usluge': createLexicalFromText(
          item['uvjeti-pruzanja-usluge']?.trim() ?? '',
        ),
        'radno-vrijeme-tekst': item['radno-vrijeme-tekst']
          ? createLexicalFromText(item['radno-vrijeme-tekst'].trim())
          : undefined,
      }

      await payload.create({
        collection: 'pruzatelji',
        data,
      })

      console.log('Created provider:', item.naziv)
    } catch (err) {
      if (isDuplicateError(err, 'institucija') || isDuplicateError(err, 'naziv')) {
        console.log('Provider already exists:', item.naziv)
      } else {
        console.error('Error seeding provider:', item.naziv, JSON.stringify(err, null, 2))
      }
    }
  }

  console.log('✅ All providers processed')
}
