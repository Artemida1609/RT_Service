import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Users, ShieldCheck, Phone, ArrowRight } from 'lucide-react'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="o-nas" className="py-24 bg-[#0d1117] relative overflow-hidden" ref={ref}>
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-red-500/3 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div initial={{ opacity: 0, x: -50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-red-600" />
              <span className="font-body text-red-500 text-xs font-600 tracking-[0.3em] uppercase">Kto sme?</span>
            </div>
            <h2 className="font-display font-900 text-4xl md:text-5xl text-white leading-tight mb-6">
              Autoservis &amp; Diagnostika<br /><span className="text-red-500">Ktorému Môžete Dôverovať</span>
            </h2>
            <p className="font-body text-gray-400 leading-relaxed mb-6">
              R&T Service je tím skúsených mechanikov v Košiciach, kde každé vozidlo dostane pozornosť a servis najvyššej kvality. Nielen opravujeme — staráme sa o vašu bezpečnosť na ceste.
            </p>
            <p className="font-body text-gray-500 leading-relaxed mb-8">
              Od technickej prehliadky až po komplexnú opravu motora — náš servis je vybavený moderným zariadením a kvalifikovanými odborníkmi.
            </p>

            {/* Real workshop photos grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <div className="relative overflow-hidden aspect-video">
                <img src="/images/workshop1.png" alt="Dielňa R&T" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="relative overflow-hidden aspect-video">
                <img src="/images/workshop2.png" alt="R&T servis" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="relative overflow-hidden aspect-video">
                <img src="/images/reception.png" alt="Recepcia R&T" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="relative overflow-hidden aspect-video">
                <img src="/images/mercedes1.png" alt="Mercedes servis" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>

            {/* Progress bars */}
            <div className="space-y-4 mb-8">
              {[
                { label: 'Spokojnosť zákazníkov', pct: 90 },
                { label: 'Kvalita vykonania', pct: 96 },
                { label: 'Včasné dokončenie', pct: 94 },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between mb-1">
                    <span className="font-body text-sm text-gray-300">{bar.label}</span>
                    <span className="font-body text-sm text-red-500 font-600">{bar.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-red-600 rounded-full" initial={{ width: 0 }}
                      animate={inView ? { width: `${bar.pct}%` } : {}} transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-[#161b22] border border-[#21262d]">
                <div className="w-10 h-10 bg-red-600/10 rounded flex items-center justify-center">
                  <Users size={20} className="text-red-500" />
                </div>
                <div>
                  <div className="font-display font-700 text-white text-sm">Profesionálny tím</div>
                  <div className="font-body text-xs text-gray-500">Certifikovaní mechanici</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#161b22] border border-[#21262d]">
                <div className="w-10 h-10 bg-red-600/10 rounded flex items-center justify-center">
                  <ShieldCheck size={20} className="text-red-500" />
                </div>
                <div>
                  <div className="font-display font-700 text-white text-sm">Záruka</div>
                  <div className="font-body text-xs text-gray-500">Na všetky práce</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <motion.a href="#sluzby" className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-display font-700 text-sm tracking-wider uppercase" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                Viac info <ArrowRight size={16} />
              </motion.a>
              <a href="tel:+421000000000" className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors">
                <Phone size={16} />
                <span className="font-body text-sm">+421 XXX XXX XXX</span>
              </a>
            </div>
          </motion.div>

          {/* Right - Contact form */}
          <motion.div className="bg-[#161b22] border border-[#21262d] p-8" initial={{ opacity: 0, x: 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
            <h3 className="font-display font-800 text-2xl text-white mb-2">Objednať sa na Servis</h3>
            <p className="font-body text-gray-500 text-sm mb-6">Vyplňte formulár a my vás kontaktujeme čo najskôr</p>
            <div className="space-y-4">
              <div>
                <label className="font-body text-xs text-gray-400 uppercase tracking-wider mb-1.5 block">Vaše meno</label>
                <input type="text" placeholder="Ján Novák" className="w-full bg-[#0d1117] border border-[#21262d] text-white px-4 py-3 font-body text-sm focus:outline-none focus:border-red-500/50 transition-colors placeholder:text-gray-600" />
              </div>
              <div>
                <label className="font-body text-xs text-gray-400 uppercase tracking-wider mb-1.5 block">Email / Telefón</label>
                <input type="text" placeholder="Váš kontakt" className="w-full bg-[#0d1117] border border-[#21262d] text-white px-4 py-3 font-body text-sm focus:outline-none focus:border-red-500/50 transition-colors placeholder:text-gray-600" />
              </div>
              <div>
                <label className="font-body text-xs text-gray-400 uppercase tracking-wider mb-1.5 block">Značka a model vozidla</label>
                <input type="text" placeholder="napr. Škoda Octavia 2019" className="w-full bg-[#0d1117] border border-[#21262d] text-white px-4 py-3 font-body text-sm focus:outline-none focus:border-red-500/50 transition-colors placeholder:text-gray-600" />
              </div>
              <div>
                <label className="font-body text-xs text-gray-400 uppercase tracking-wider mb-1.5 block">Popis problému</label>
                <textarea placeholder="Opíšte váš problém alebo požadované práce..." rows={4} className="w-full bg-[#0d1117] border border-[#21262d] text-white px-4 py-3 font-body text-sm focus:outline-none focus:border-red-500/50 transition-colors placeholder:text-gray-600 resize-none" />
              </div>
              <motion.button className="w-full py-4 bg-red-600 text-white font-display font-700 text-sm tracking-wider uppercase flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                ✈ Odoslať žiadosť
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
