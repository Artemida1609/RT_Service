import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Phone, Clock, Mail, Facebook, Instagram, Wrench } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <>
      <section id="kontakt" className="py-24 section-alt relative overflow-hidden" ref={ref}>
        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-red-500/3 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px w-8 bg-red-600" />
                <span className="font-body text-red-500 text-xs font-600 tracking-[0.3em] uppercase">Kontaktujte nás</span>
              </div>
              <h2 className="font-display font-900 text-4xl md:text-5xl text-white leading-tight mb-6">
                Sme Tu Pre <span className="text-red-500">Vás</span>
              </h2>
              <p className="font-body text-gray-400 leading-relaxed mb-10">
                Neváhajte — objednajte sa na konzultáciu alebo opravu už dnes. Nájdeme čas pre každého zákazníka.
              </p>
              <div className="space-y-6 mb-8">
                {[
                  { icon: MapPin, label: 'Adresa', value: 'Košice, Slovensko' },
                  { icon: Phone, label: 'Telefón', value: '+421 XXX XXX XXX' },
                  { icon: Mail, label: 'Email', value: 'info@rtautoservis.sk' },
                  { icon: Clock, label: 'Pracovné hodiny', value: 'Po–Pi: 08:00–17:00' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-red-600/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                      <item.icon size={20} className="text-red-500" />
                    </div>
                    <div>
                      <div className="font-body text-xs text-gray-500 uppercase tracking-wider mb-0.5">{item.label}</div>
                      <div className="font-body text-white font-500">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Real facade photo in contact */}
              <div className="relative overflow-hidden mb-6">
                <img src="/images/facade.png" alt="R&T Autoservis" className="w-full h-40 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/60 to-transparent" />
                <div className="absolute bottom-3 left-3 bg-red-600 px-3 py-1 font-display font-700 text-white text-xs">
                  R&T Autoservis Košice
                </div>
              </div>

              <div className="flex gap-3">
                {[{ icon: Facebook, label: 'Facebook' }, { icon: Instagram, label: 'Instagram' }].map((s) => (
                  <motion.a key={s.label} href="#"
                    className="w-10 h-10 border border-[#21262d] flex items-center justify-center text-gray-500 hover:border-red-500 hover:text-red-500 transition-all"
                    whileHover={{ scale: 1.1, y: -2 }}>
                    <s.icon size={16} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
              {/* Map placeholder */}
              <div className="w-full h-64 bg-[#161b22] border border-[#21262d] flex items-center justify-center mb-6 relative overflow-hidden">
                <div className="text-center z-10">
                  <div className="text-5xl mb-3">📍</div>
                  <div className="font-display font-700 text-white">R&T Autoservis</div>
                  <div className="font-body text-gray-500 text-sm">Košice, Slovensko</div>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                    className="inline-block mt-3 px-4 py-1.5 border border-red-500/30 text-red-500 text-xs font-display font-600 tracking-wider hover:bg-red-600/10 transition-colors">
                    Otvoriť mapu →
                  </a>
                </div>
                <div className="absolute inset-0 opacity-[0.03]" style={{
                  backgroundImage: 'linear-gradient(rgba(220,38,38,1) 1px,transparent 1px),linear-gradient(90deg,rgba(220,38,38,1) 1px,transparent 1px)',
                  backgroundSize: '30px 30px',
                }} />
              </div>

              {/* Emergency card */}
              <div className="bg-red-600 p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-black/20 rounded-full flex items-center justify-center">
                  <Phone size={22} className="text-black" />
                </div>
                <div>
                  <div className="font-display font-700 text-black text-lg">Potrebujete pomoc?</div>
                  <div className="font-body text-black/70 text-sm">Zavolajte nám priamo teraz</div>
                </div>
                <div className="ml-auto">
                  <div className="font-display font-900 text-black text-xl">+421 XXX</div>
                </div>
              </div>

              {/* Workshop photo */}
              <div className="mt-6 relative overflow-hidden">
                <img src="/images/mercedes2.png" alt="Servis" className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="font-display font-700 text-white text-lg">Komplexný autoservis</div>
                  <div className="font-body text-gray-300 text-sm">Všetky značky vozidiel</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="bg-[#080a0d] border-t border-[#161b22] py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-red-600 flex items-center justify-center">
              <Wrench size={14} className="text-black" />
            </div>
            <span className="font-display font-800 text-white">
              R<span className="text-red-500">&</span>T SERVICE
            </span>
          </div>
          <div className="font-body text-gray-600 text-sm text-center">
            © {new Date().getFullYear()} R&T Autoservis. Všetky práva vyhradené. Košice, Slovensko.
          </div>
          <div className="flex gap-4">
            {['Domov', 'Služby', 'Recenzie', 'Kontakt'].map(item => (
              <a key={item} href="#" className="font-body text-xs text-gray-600 hover:text-red-500 transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}
