import { motion } from 'framer-motion'
import { Calendar, ArrowRight, Shield, Zap, HeadphonesIcon } from 'lucide-react'

const features = [
  { icon: Shield, title: 'Skúsenosti & Profesionalita', desc: 'Tím certifikovaných mechanikov s dlhoročnými skúsenosťami so všetkými značkami vozidiel.', highlight: false },
  { icon: HeadphonesIcon, title: 'Podpora 24/7', desc: 'Vždy k dispozícii. Núdzová pomoc a poradenstvo kedykoľvek potrebujete.', highlight: true },
  { icon: Zap, title: 'Bezplatná konzultácia', desc: 'Diagnostika a predbežné ocenenie prác úplne zadarmo pre každého zákazníka.', highlight: false },
]

export default function Hero() {
  return (
    <section id="domov" className="relative min-h-screen flex flex-col justify-center overflow-hidden hero-bg">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(220,38,38,1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 text-center overflow-hidden pointer-events-none select-none">
        <span className="font-display font-900 text-[20vw] leading-none text-white/[0.02] whitespace-nowrap">R&T SERVICE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full pt-20 pb-8">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <motion.div className="flex items-center gap-2 mb-6" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="h-px w-8 bg-red-600" />
              <span className="font-body text-red-500 text-sm font-600 tracking-[0.3em] uppercase">Jazdite s istotou</span>
            </motion.div>

            <motion.h1 className="font-display font-900 leading-none mb-6" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <span className="text-white text-5xl md:text-7xl block">Prémiová</span>
              <span className="text-red-500 text-5xl md:text-7xl block">Diagnostika</span>
              <span className="text-white text-5xl md:text-7xl block">&amp; Oprava</span>
              <span className="text-red-500 text-5xl md:text-7xl block">Vozidiel</span>
            </motion.h1>

            <motion.p className="font-body text-gray-400 text-lg leading-relaxed mb-10 max-w-md" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
              Kvalitný autoservis v Košiciach. Skúsení mechanici, moderné vybavenie a férové ceny — vaše auto je v dobrých rukách.
            </motion.p>

            <motion.div className="flex flex-wrap gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
              <motion.a href="#kontakt" className="flex items-center gap-2 px-8 py-4 bg-red-600 text-white font-display font-700 text-sm tracking-wider uppercase pulse-yellow" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Calendar size={16} />Objednať sa
              </motion.a>
              <motion.a href="#sluzby" className="flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-display font-600 text-sm tracking-wider uppercase hover:border-red-500 hover:text-red-500 transition-colors" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                Naše služby<ArrowRight size={16} />
              </motion.a>
            </motion.div>

            <motion.div className="flex gap-8 mt-12 pt-8 border-t border-white/10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
              {[{ num: '10+', label: 'Rokov skúseností' }, { num: '2000+', label: 'Spokojných zákazníkov' }, { num: '98%', label: 'Spokojnosť' }].map((s) => (
                <div key={s.label}>
                  <div className="font-display font-900 text-3xl text-red-500">{s.num}</div>
                  <div className="font-body text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Hero image - real facade photo */}
          <motion.div className="relative hidden md:block" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <motion.div className="absolute inset-0 border-2 border-dashed border-red-500/20 z-10 pointer-events-none" animate={{ rotate: [0, 0.5, 0, -0.5, 0] }} transition={{ duration: 8, repeat: Infinity }} />
              <img src="/images/facade.png" alt="R&T Autoservis Košice" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 bg-red-600 px-4 py-2 font-display font-700 text-white text-sm tracking-wider">
                ✓ Certifikovaný autoservis
              </div>
              <motion.div className="absolute top-4 right-4 bg-[#0d1117]/80 backdrop-blur border border-red-500/30 px-4 py-3" animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <div className="font-display font-700 text-white">AutoFIT Partner</div>
                <div className="font-body text-gray-400 text-xs">Košice, Slovensko</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Feature boxes */}
        <motion.div className="grid md:grid-cols-3 gap-4 mt-16" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}>
          {features.map((f) => (
            <motion.div key={f.title}
              className={`p-6 border ${f.highlight ? 'bg-red-600 border-red-500' : 'bg-[#161b22] border-[#21262d] hover:border-red-500/40'} transition-all duration-300`}
              whileHover={{ y: -4 }}>
              <f.icon size={28} className={`mb-3 ${f.highlight ? 'text-black' : 'text-red-500'}`} />
              <h3 className={`font-display font-700 text-lg mb-2 ${f.highlight ? 'text-black' : 'text-white'}`}>{f.title}</h3>
              <p className={`font-body text-sm leading-relaxed ${f.highlight ? 'text-black/70' : 'text-gray-500'}`}>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
