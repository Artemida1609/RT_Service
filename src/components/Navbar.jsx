import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Clock, Percent, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Domov', href: '#domov' },
    { label: 'O nás', href: '#o-nas' },
    { label: 'Služby', href: '#sluzby' },
    { label: 'Recenzie', href: '#recenzie' },
    { label: 'Kontakt', href: '#kontakt' },
  ]

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#0a0c0f] border-b border-[#1e2330] py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><MapPin size={12} className="text-red-500" />Košice, Slovensko</span>
            <span className="flex items-center gap-1.5"><Phone size={12} className="text-red-500" />+421 XXX XXX XXX</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-red-500 font-semibold"><Percent size={12} />10% zľava na prvý servis</span>
            <span className="flex items-center gap-1.5"><Clock size={12} className="text-red-500" />08:00 – 17:00</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <motion.nav
        className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0d1117]/95 backdrop-blur-xl border-b border-red-500/10 shadow-2xl' : 'bg-[#0d1117]'}`}
        initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Real logo */}
          <motion.a href="#domov" className="flex items-center cursor-pointer" whileHover={{ scale: 1.02 }}>
            <img src="/images/logo.png" alt="R&T Autoservis" className="h-10 w-auto object-contain brightness-0 invert" />
          </motion.a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <motion.a key={item.label} href={item.href}
                className="font-body text-sm font-medium text-gray-300 hover:text-red-500 transition-colors relative group"
                whileHover={{ y: -1 }}>
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.a href="#kontakt"
              className="px-5 py-2 bg-red-600 text-white font-display font-700 text-sm tracking-wider uppercase hover:bg-red-500 transition-colors"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Objednať sa
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="fixed inset-0 z-40 bg-[#0d1117] flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{ duration: 0.3 }}>
            <img src="/images/logo.png" alt="R&T" className="h-12 brightness-0 invert mb-4" />
            {navLinks.map((item, i) => (
              <motion.a key={item.label} href={item.href}
                className="font-display text-4xl font-800 text-white hover:text-red-500 transition-colors"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                onClick={() => setMobileOpen(false)}>{item.label}</motion.a>
            ))}
            <motion.a href="#kontakt"
              className="mt-4 px-10 py-3 bg-red-600 text-white font-display font-700 text-xl tracking-wider uppercase"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              Objednať sa
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
