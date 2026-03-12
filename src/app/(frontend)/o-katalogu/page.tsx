import React from 'react'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <section className="bg-katalog-white w-full">
      <div className="mx-auto max-w-[1440px] px-5 pt-5 pb-16 sm:px-6 lg:px-16 lg:pt-16">
        <div className="flex flex-col-reverse gap-12 lg:flex-row lg:px-16 xl:gap-32">
          {/* LEFT */}
          <div className="flex w-full flex-1 flex-col gap-6 lg:max-w-[528px]">
            <h1 className="h2 lg:h1">O Katalogu</h1>

            <p className="paragraph-14 lg:paragraph-16">
              Izrada Kataloga prava i usluga za osobe s invaliditetom potaknuta je našim
              dugogodišnjim iskustvom pružanja usluga osobama s invaliditetom kao i iskustvom
              suradnje sa brojnim pružateljima usluga različitih sektora. Kataloga sadrži popis
              prava i usluga koje osobe s invaliditetom mogu ostvariti na temelju svoga invaliditeta
              a koje im omogućuju propisi sa lokalne razine kao i propisi doneseni na državnoj
              razini.
              <br />
              <br />
              Katalog sadrži podatke o vrsti i sadržaju prava/usluge ,uvjetima i načinu ostvarenja
              prava/usluge te o pružateljima usluga koji su podijeljeni po različitim tematskim
              područjima.
              <br />
              <br />
              Katalog je primarno namijenjen osobama s invaliditetom i njihovim obiteljima ali
              smatramo da može biti koristan i drugim dionicima koji se kroz svoju djelatnost bave
              osobama s invaliditetom. Ovakav Katalog usluga je jedinstven primjer u našoj zajednici
              iz razloga što je interaktivan i ima mogućnost brzog i jednostavnog unošenja novih
              usluga od strane samoga pružatelja.
              <br />
              <br />
              Zahvaljujući Karlovačkoj županiji koja je financijski podržala ideju izrade Kataloga i
              Ministarstvu za demografiju,obitelj ,mlade i socijalnu politike koje je podržalo
              nadogradnju Kataloga, u našoj županiji imamo stvorenu on line platformu za razvoj
              usluga za osobe s invaliditetom koja može poslužiti kao model u daljnjem osiguravanju
              pristupačnosti podataka i informacija osobama s invaliditetom.
            </p>
          </div>

          {/* RIGHT */}
          <div className="flex flex-1 overflow-hidden rounded-[16px]">
            <Image
              src="/api/media/file/contact.png"
              alt="Kontakt"
              width={529}
              height={634}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
