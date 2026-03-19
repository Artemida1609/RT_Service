import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Reviews from './components/Reviews'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d1117]">
      <div className="noise-overlay" />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Reviews />
      <Contact />
    </div>
  )
}
