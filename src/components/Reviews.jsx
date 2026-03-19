import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const reviews = [
  { name: 'Milan Drotar', rating: 5, time: 'pred 5 mesiacmi', text: 'So službami som spokojný, hlavne rýchlosť a spoľahlivosť.' },
  { name: 'Branislav Balogh', rating: 5, time: 'pred 2 rokmi', text: 'Išiel som tam na základe recenzií a môžem potvrdiť tiež výbornú skúsenosť. Rýchle jednanie, našli mi termín ešte v ten istý týždeň... tiež seriózny prístup a aj po mesiaci som spokojný so servisom na svojej Mazde.' },
  { name: 'Michal Kovacik', rating: 5, time: 'pred 2 rokmi', text: 'Vynikajúci prístup k zákazníkovi a naozaj skvelá oprava. Tento autoservis nám zachránil auto, ďakujeme chlapci. Určite odporúčam všetkými desiatimi.' },
  { name: 'Mark Mark', rating: 5, time: 'pred 4 rokmi', text: 'Super prístup. Ochotní ľudia. Ceny reálne, žiadne prehnané ceny dielov. Menili zadné brzdy. Kontrola komplet bŕzd, a menené len to čo bolo naozaj potrebné.' },
  { name: 'Rastislav Serbin', rating: 5, time: 'pred 2 rokmi', text: 'Mám pocit, že jeden z mála servisov kde problému viac rozumejú a pokiaľ nie, tak sa mu snažia porozumieť. Ak je problém v riadiacej jednotke, nejdú hneď do výmeny, ale opravia ju, ak je to možné.' },
  { name: 'Mikuláš Benča', rating: 5, time: 'pred 6 rokmi', text: 'Prijímací technik komunikatívny. Mechanici šikovní. Menili mi na Škoda Octavia rozvody a spojku.' },
  { name: 'Róbert Dlhoš', rating: 5, time: 'pred 4 rokmi', text: 'Konečne som našiel servis na úrovni, rýchla oprava a seriózne jednanie, cena opravy tiež veľmi priaznivá, ďakujem za pomoc!' },
  { name: 'Peter Chalachan', rating: 5, time: 'pred rokom', text: 'Výborný servis, perfektné služby.' },
  { name: 'Miroslav Košík', rating: 5, time: 'pred 3 rokmi', text: 'Ochotný personál, dobré poradenstvo, zatiaľ spokojnosť so službami.' },
  { name: 'Stanislav Tóth', rating: 5, time: 'pred 5 rokmi', text: 'Bol som milo prekvapený, u mňa najlepší servis.' },
  { name: 'Luboslav Skovran', rating: 4, time: 'pred 3 rokmi', text: 'Super prístup a kvalitná práca. Vrelo odporúčam 👍👍👍' },
  { name: 'Dominik Janičkár', rating: 5, time: 'pred 4 rokmi', text: 'Dostal som náhradné auto. Všetko chválim.' },
  { name: 'martin kelemeca', rating: 5, time: 'pred 5 rokmi', text: 'Super servis, veľmi dobrí mechanici a veľmi ústretové vedenie.' },
  { name: 'Jon Parks', rating: 5, time: 'pred 4 rokmi', text: 'A great and affordable place to get your car taken care of!' },
  { name: 'Miroslava Kačuriková', rating: 5, time: 'pred 4 rokmi', text: 'Super odvedená práca a výborná cena.' },
  { name: 'Mária Suváková', rating: 5, time: 'pred 5 rokmi', text: 'Príjemné jednanie, dobrá práca a ochota :)' },
  { name: 'Rado Malejčik', rating: 5, time: 'pred 5 rokmi', text: 'Super, ochotní ľudia, spokojnosť 👍' },
  { name: 'Mobilik', rating: 5, time: 'pred 3 rokmi', text: 'Perfektný a ochotný personál!' },
  { name: 'Frantisek Wenzel', rating: 1, time: 'pred 9 mesiacmi', text: 'Tak nie som spokojný s posledným servisom!!! Auto po prehliadke pozriem zdola a celá vaňa od oleja a nikto sa ani slovom nezmienil. A cena za to čo robili…' },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={14} className={i <= rating ? 'text-red-500 fill-red-500' : 'text-gray-600 fill-gray-600'} />
      ))}
    </div>
  )
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
}

const CARDS_PER_PAGE = 6

export default function Reviews() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(reviews.length / CARDS_PER_PAGE)
  const currentReviews = reviews.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE)
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
  const fiveStarCount = reviews.filter(r => r.rating === 5).length

  return (
    <section id="recenzie" className="py-24 bg-[#0d1117] relative overflow-hidden" ref={ref}>
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-red-600/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.div className="flex items-center justify-center gap-2 mb-4" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.5 }}>
            <div className="h-px w-8 bg-red-600" />
            <span className="font-body text-red-500 text-xs font-600 tracking-[0.3em] uppercase">Recenzie zákazníkov</span>
            <div className="h-px w-8 bg-red-600" />
          </motion.div>
          <motion.h2 className="font-display font-900 text-4xl md:text-5xl text-white mb-4" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
            Čo Hovoria Naši <span className="text-red-500">Zákazníci</span>
          </motion.h2>
          <motion.div className="inline-flex items-center gap-6 mt-4 bg-[#161b22] border border-[#21262d] px-8 py-4" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="text-center">
              <div className="font-display font-900 text-4xl text-red-500">{avgRating}</div>
              <div className="flex gap-0.5 mt-1">{[1,2,3,4,5].map(i => <Star key={i} size={12} className="text-red-500 fill-red-500" />)}</div>
              <div className="font-body text-xs text-gray-500 mt-1">Priemerné hodnotenie</div>
            </div>
            <div className="w-px h-12 bg-[#21262d]" />
            <div className="text-center">
              <div className="font-display font-900 text-4xl text-white">{reviews.length}</div>
              <div className="font-body text-xs text-gray-500 mt-1">Celkom recenzií</div>
            </div>
            <div className="w-px h-12 bg-[#21262d]" />
            <div className="text-center">
              <div className="font-display font-900 text-4xl text-white">{fiveStarCount}</div>
              <div className="font-body text-xs text-gray-500 mt-1">5-hviezdičkových</div>
            </div>
            <div className="w-px h-12 bg-[#21262d] hidden md:block" />
            <div className="text-center hidden md:block">
              <img src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" alt="Google" className="h-6 mx-auto mb-1 opacity-70" />
              <div className="font-body text-xs text-gray-500">Google Recenzie</div>
            </div>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={page} className="grid md:grid-cols-3 gap-5 mb-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
            {currentReviews.map((r, i) => (
              <motion.div key={r.name + i}
                className={`p-6 border transition-all duration-300 hover:border-red-500/30 card-glow ${r.rating < 3 ? 'bg-[#1a1212] border-red-900/30' : 'bg-[#161b22] border-[#21262d]'}`}
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }} whileHover={{ y: -4 }}>
                <div className="flex items-start gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-700 text-sm flex-shrink-0 ${r.rating < 3 ? 'bg-red-900/40 text-red-400' : 'bg-red-600/10 text-red-500'}`}>
                    {getInitials(r.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-700 text-white text-sm truncate">{r.name}</div>
                    <div className="font-body text-gray-600 text-xs">{r.time}</div>
                  </div>
                  <StarRating rating={r.rating} />
                </div>
                <p className="font-body text-gray-400 text-sm leading-relaxed">{r.text}</p>
                <div className="mt-3 flex items-center gap-1.5">
                  <img src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" alt="G" className="h-3 opacity-40" />
                  <span className="font-body text-xs text-gray-600">Recenzia z Google</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-4">
          <motion.button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}
            className="w-10 h-10 border border-[#21262d] text-gray-400 hover:border-red-500 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
            whileHover={page > 0 ? { scale: 1.1 } : {}}>
            <ChevronLeft size={16} />
          </motion.button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i)}
                className={`h-2 rounded-full transition-all ${i === page ? 'bg-red-600 w-6' : 'bg-[#21262d] w-2 hover:bg-gray-600'}`} />
            ))}
          </div>
          <motion.button onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page === totalPages - 1}
            className="w-10 h-10 border border-[#21262d] text-gray-400 hover:border-red-500 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
            whileHover={page < totalPages - 1 ? { scale: 1.1 } : {}}>
            <ChevronRight size={16} />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
