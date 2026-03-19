import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Wrench, Zap, Settings, Wind, Disc, Car, Gauge, Eye } from 'lucide-react'

const services = [
  {
    icon: Car,
    title: 'Opravy všetkých značiek',
    desc: 'Opravy a servis motorových vozidiel všetkých značiek. Skúsenosti s osobnými aj úžitkovými vozidlami.',
    img: '/images/mercedes2.png',
  },
  {
    icon: Settings,
    title: 'Diagnostika vozidiel',
    desc: 'Počítačová diagnostika motorových vozidiel. Rýchle a presné odhalenie závad moderným vybavením.',
    img: '/images/workshop1.png',
  },
  {
    icon: Wind,
    title: 'Pneuservis',
    desc: 'Montáž, demontáž, vyvažovanie pneumatík. Predaj a skladovanie pneumatík všetkých rozmerov.',
    img: '/images/subaru.png',
  },
  {
    icon: Wrench,
    title: 'Oprava motora & prevodovky',
    desc: 'Výmena rozvodového remeňa, spojky, oprava motora a automatickej prevodovky.',
    img: '/images/mercedes1.png',
  },
  {
    icon: Zap,
    title: 'Klimatizácia',
    desc: 'Servis a plnenie klimatizácie. Kontrola tesnosti, dopĺňanie chladiva, čistenie systému.',
    img: '/images/workshop2.png',
  },
  {
    icon: Eye,
    title: 'Geometria náprav 3D',
    desc: 'Nastavenie geometrie náprav 3D technológiou. Presná kontrola a korekcia odchýlok.',
    img: '/images/ford_fiesta.png',
  },
  {
    icon: Gauge,
    title: 'Príprava na STK a EK',
    desc: 'Kompletná príprava vozidla na technickú a emisnú kontrolu. Oprava závad pred STK.',
    img: '/images/workshop1.png',
  },
  {
    icon: Disc,
    title: 'Nastavenie svetiel',
    desc: 'Nastavenie svetlometov (halogén, xenón, LED, laser). Profesionálna regulácia osvetlenia.',
    img: '/images/reception.png',
  },
  {
    icon: Settings,
    title: 'Testovanie autobatérií',
    desc: 'Odborné testovanie stavu autobatérií. Diagnostika nabíjacieho systému alternátora.',
    img: '/images/mercedes2.png',
  },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="sluzby" className="py-24 section-alt relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-red-500/30" />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-end mb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-red-600" />
              <span className="font-body text-red-500 text-xs font-600 tracking-[0.3em] uppercase">Naše Služby</span>
            </div>
            <h2 className="font-display font-900 text-4xl md:text-5xl text-white leading-tight">
              Poskytujeme <span className="text-red-500">Kvalitné</span><br />Opravy a Servis
            </h2>
          </motion.div>
          <motion.p className="font-body text-gray-400 leading-relaxed" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            Od pravidelného servisu až po komplexné opravy — ponúkame kompletný rozsah služieb pre vaše vozidlo. Moderné vybavenie a kvalifikovaní mechanici zaručujú kvalitu každej práce.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title}
              className="group relative bg-[#161b22] border border-[#21262d] overflow-hidden cursor-pointer card-glow transition-all duration-300 hover:border-red-500/30"
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -6 }}>
              {/* Real photo */}
              <div className="relative h-48 overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-[#161b22]/40 to-transparent" />
                <div className="absolute top-4 right-4 w-10 h-10 bg-red-600 flex items-center justify-center">
                  <s.icon size={18} className="text-black" />
                </div>
                <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="font-display font-700 text-lg text-white mb-2 group-hover:text-red-500 transition-colors">{s.title}</h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="flex items-center gap-1.5 text-red-500 font-body text-sm font-600 group-hover:gap-3 transition-all">
                  Viac info <ArrowRight size={14} />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
