import Image from 'next/image'
import AutoScrollCarousel from '../components/AutoScrollCarousel'
import AnimatedCounter from '../components/AnimatedCounter'

export default function Home() {
  const topRowLogos = [
    { src: '/reklaampartnerid/autosõit.svg', alt: 'Autosõit' },
    { src: '/reklaampartnerid/tallinna ülikool.svg', alt: 'Tallinna Ülikool' },
    { src: '/reklaampartnerid/tallinna_ehituskool_logo_vector_mp.svg', alt: 'Tallinna Ehituskool' },
    { src: '/reklaampartnerid/tartu ülikool.svg', alt: 'Tartu Ülikool' },
    { src: '/reklaampartnerid/kaitsevägi.svg', alt: 'Kaitsevägi' },
    { src: '/reklaampartnerid/peaasi.svg', alt: 'MTÜ Peaasi' },
    { src: '/reklaampartnerid/bfm-kaksik-eng.svg', alt: 'BFM' }
  ]
  const bottomRowLogos =  [
    { src: '/reklaampartnerid/okoloogia-ja-maateaduste-instituut.webp', alt: 'Ökoloogia ja maateaduste instituut' },
    { src: '/reklaampartnerid/johan_skytte.png', alt: 'Johan Skytte' },
    { src: '/reklaampartnerid/venividivici.png', alt: 'VeniVidiVici' },
    { src: '/reklaampartnerid/üti.webp', alt: 'ÜTI' },
    { src: '/reklaampartnerid/tktk.png', alt: 'Tallinna Tehnikakõrgkool' },
    { src: '/reklaampartnerid/tallinna tervishoiu kõrgkool.png', alt: 'Tallinna Tervishoiu Kõrgkool' },
  ]

  const schoolLogos = [
    { src: '/koolid/gag-logo.svg', alt: 'Gustav Adolfi Gümnaasium' },
    { src: '/koolid/loksa-logo.svg', alt: 'Loksa Gümnaasium' },
    { src: '/koolid/kehra-logo.svg', alt: 'Kehra Gümnaasium' },
    { src: '/koolid/tamme-logo.svg', alt: 'Tartu Tamme Kool' },
    { src: '/koolid/hugo-logo.svg', alt: 'Hugo Treffneri Gümnaasium' },
    { src: '/koolid/peterson-logo.svg', alt: 'Tartu Karlova Kool / Peterson' },
    { src: '/koolid/laagna-logo.svg', alt: 'Laagna Gümnaasium' },
    { src: '/koolid/mustamäe-logo-1.svg', alt: 'Mustamäe Gümnaasium' },
    { src: '/koolid/westholm-logo.svg', alt: 'Tallinna Westholmi Gümnaasium' },
    { src: '/koolid/arte-logo.svg', alt: 'Tallinna Arte Gümnaasium' },
    { src: '/koolid/härma-logo.svg', alt: 'Miina Härma Gümnaasium' },
    { src: '/koolid/taiskasvanute-tartu-logo.svg', alt: 'Tartu Täiskasvanute Gümnaasium' },
    { src: '/koolid/lähte-logo.svg', alt: 'Lähte Kool' },
    { src: '/koolid/nõo-logo.svg', alt: 'Nõo Reaalgümnaasium' },
    { src: '/koolid/merekool-logo.svg', alt: 'Merekool' },
    { src: '/koolid/annelinna-logo.svg', alt: 'Annelinna Gümnaasium' },
    { src: '/koolid/jaan poska gümnaasium 1.svg', alt: 'Jaan Poska Gümnaasium' },
    { src: '/koolid/keila-logo.svg', alt: 'Keila Kool' },
    { src: '/koolid/pelgulinna-logo.svg', alt: 'Pelgulinna Gümnaasium' },
    { src: '/koolid/luunja-logo.svg', alt: 'Luunja Kool' },
    { src: '/koolid/mustamäe-logo.svg', alt: 'Mustamäe Kool' },
    { src: '/koolid/kose-logo.svg', alt: 'Kose Gümnaasium' },
    { src: '/koolid/vanalinna-täiskasvanute-logo.svg', alt: 'Vanalinna Täiskasvanute Gümnaasium' },
    { src: '/koolid/tabasalu-logo.svg', alt: 'Tabasalu Kool' },
    { src: '/koolid/elva-logo.svg', alt: 'Elva Gümnaasium' },
    { src: '/koolid/õismäe-logo.svg', alt: 'Õismäe Kool' },
    { src: '/koolid/ülenurme-logo.svg', alt: 'Ülenurme Gümnaasium' },
    { src: '/koolid/rõngu-logo.svg', alt: 'Rõngu Keskkool' },
  ]

  const schoolMidpoint = Math.ceil(schoolLogos.length / 2)
  const schoolTopRow = schoolLogos.slice(0, schoolMidpoint)
  const schoolBottomRow = schoolLogos.slice(schoolMidpoint)

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="border-b border-slate-200/80 bg-gradient-to-b from-slate-100 from-[35%] to-slate-200">
        <section className="pb-8 md:pb-16">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 pt-24 pb-8 md:flex-row md:items-start md:pb-0">
            <div className="flex-1 space-y-6 text-center md:text-left">
              <div className="flex justify-center md:justify-start mb-12">
                <Image
                  src="/vihku%20logo.svg"
                  alt="Vihku logo"
                  width={220}
                  height={59}
                  className="h-14 w-auto"
                  priority
                />
              </div>
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Jagame <em className="font-semibold italic text-blue-600">sinu reklaamidega</em> tasuta vihikuid
                gümnasistidele
              </h1>
            </div>
            <div className="flex-1 md:mt-[8rem]">
              <Image
                src="/Group%2070.web.svg"
                alt=""
                width={960}
                height={720}
                className="w-full h-auto object-contain scale-110 origin-top"
                priority
              />
            </div>
          </div>
        </section>

        <section className="pt-4 pb-20 md:-mt-28 md:pt-0">
          <div className="mx-auto max-w-5xl px-4 sm:px-8">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start md:gap-12">
              <div className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200/60 md:relative md:z-10">
                <Image
                  src="/vihikud-murus.webp"
                  alt="Vihikud murus"
                  width={1200}
                  height={1600}
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center md:pt-40">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">Mis on vihku?</h2>
                <div className="h-1 w-12 rounded-full bg-blue-500 mb-6" aria-hidden />
                <div className="mb-6 flex flex-wrap items-baseline gap-2 text-blue-600">
                  <span className="text-xl font-semibold sm:text-2xl text-slate-700">
                    Iga aasta leiab omaniku
                  </span>
                  <AnimatedCounter
                    to={20000}
                    durationMs={2000}
                    className="text-4xl font-extrabold sm:text-5xl text-blue-600"
                  />
                  <span className="text-xl font-semibold sm:text-2xl text-slate-700">
                    vihikut
                  </span>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Vihku on tasuta vihik gümnasistidele, mida saame jagada tänu vihikutes olevatele reklaamidele.
                </p>
                <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                  Vihkus on valemileht ja joonlaud. Vihkus on vaid kasulikud reklaamid: reklaamime vaid sotsiaalreklaame,
                  huviharidust ning edasiõppimisvõimalusi.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="py-20 border-b border-slate-200/80 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">Soovid hakata koostööpartneriks?</h2>
          <div className="h-1 w-12 rounded-full bg-blue-500 mb-8" aria-hidden />
          <div className="mt-10">
            <h3 className="text-xl font-semibold text-slate-800 mb-2">Hinnakiri</h3>
            <p className="mb-8 text-lg text-slate-600">
              Hinnad on 5&nbsp;000 vihiku kaupa.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[
                { src: '/hinnakiri/esikaas.webp', alt: 'Esikaas hinnakiri' },
                { src: '/hinnakiri/tagakaas.webp', alt: 'Tagakaas hinnakiri' },
                { src: '/hinnakiri/tagakaane-sisekulg.webp', alt: 'Tagakaane sisekülg hinnakiri' },
                { src: '/hinnakiri/tavaleht.webp', alt: 'Tavaleht hinnakiri' },
                { src: '/hinnakiri/valemileht.webp', alt: 'Valemileht hinnakiri' },
                { src: '/hinnakiri/vaheleht.webp', alt: 'Vaheleht hinnakiri' },
              ].map(({ src, alt }) => (
                <div key={src} className="overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200/60">
                  <Image
                    src={src}
                    alt={alt}
                    width={1200}
                    height={650}
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-b border-slate-200/80 bg-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">Eelnevad reklaampartnerid</h2>
          <div className="h-1 w-12 rounded-full bg-blue-500 mb-8" aria-hidden />
          <div className="mt-4">
            <AutoScrollCarousel images={topRowLogos} wrapperClassName="w-full" />
            <AutoScrollCarousel images={bottomRowLogos} wrapperClassName="w-full" />
          </div>
        </div>
      </section>

      <section className="py-20 border-b border-slate-200/80 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">Vihikute jagamine</h2>
          <div className="h-1 w-12 rounded-full bg-blue-500 mb-8" aria-hidden />
          <div className="space-y-10">
            <div className="space-y-4 max-w-2xl">
              <p className="text-lg text-slate-600 leading-relaxed">
                Kaustikud jõuavad gümnaasiumiõpilasteni koostöös Eesti Õpilasesinduste Liiduga – pole vaja muretseda,
                et Vihkud kapi peale tolmu koguma jäävad.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Paigutame vihikud hästi ligipääsetavatesse kohtadesse – raamatukogudesse, fuajeedesse, aatriumitesse ja
                sagedamini kasutatavatesse koridoridesse –, et õpilased saaks neid vabalt võtta.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center">
              <div className="relative min-w-0 w-full overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200/60 shadow-sm aspect-[3/4]">
                <Image
                  src="/vihikud%20treffneris.webp"
                  alt="Vihikud koolis õpilastele kättesaadaval"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <div className="min-w-0 w-full overflow-hidden space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Mõned koolid, kus Vihkud õpilasteni jõuavad
                </p>
                <AutoScrollCarousel images={schoolTopRow} wrapperClassName="w-full" />
                <AutoScrollCarousel images={schoolBottomRow} wrapperClassName="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-b border-slate-200/80 bg-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">Meie tiim</h2>
          <div className="h-1 w-12 rounded-full bg-blue-500 mb-10" aria-hidden />
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
            {[
              { src: '/meie fotod/august.webp', name: 'August Roosi' },
              { src: '/meie fotod/joonatan.webp', name: 'Joonatan Ristmäe' },
              { src: '/meie fotod/Salme.webp', name: 'Salme Neeme' },
            ].map(({ src, name }) => (
              <div key={name} className="flex flex-col items-center text-center group">
                <div className="h-40 w-40 overflow-hidden rounded-full bg-slate-200 ring-4 ring-white shadow-lg shadow-slate-200/50">
                  <Image
                    src={src}
                    alt={name}
                    width={480}
                    height={480}
                    sizes="160px"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="mt-5 text-lg font-semibold text-slate-800">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-10 bg-slate-900 text-slate-300">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <span className="font-medium text-slate-400">© {new Date().getFullYear()} Vihku</span>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <a href="mailto:info@vihku.ee" className="hover:text-white transition-colors">
              info@vihku.ee
            </a>
            <a href="tel:+37253048150" className="hover:text-white transition-colors">
              +372 5304 8150
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}