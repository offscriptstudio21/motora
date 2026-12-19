import { useCallback, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import type { BodyType, Brand, Vehicle } from '../data/vehicles'
import { type Filters, emptyFilters } from '../lib/filters'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import VehicleInventory from '../components/VehicleInventory'
import VehicleDetails from '../components/VehicleDetails'
import FeaturedBrands from '../components/FeaturedBrands'
import WhyMotora from '../components/WhyMotora'
import About from '../components/About'
import HowItWorks from '../components/HowItWorks'
import Testimonials from '../components/Testimonials'
import CtaBanner from '../components/CtaBanner'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const goTo = (id: string) => {
  // Unmounting a dialog cancels an in-flight smooth scroll, so wait for its exit animation first.
  const delay = document.querySelector('[role="dialog"]') ? 480 : 0
  window.setTimeout(() => {
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, delay)
}

export default function Home() {
  const [filters, setFilters] = useState<Filters>(emptyFilters)
  const [selected, setSelected] = useState<Vehicle | null>(null)
  const [preset, setPreset] = useState({ id: '', nonce: 0 })

  const close = useCallback(() => setSelected(null), [])

  const enquire = useCallback((v: Vehicle) => {
    setSelected(null)
    setPreset((p) => ({ id: v.id, nonce: p.nonce + 1 }))
    goTo('contact')
  }, [])

  const filterBrand = (b: Brand) => {
    setFilters({ ...emptyFilters, brands: [b] })
    goTo('cars')
  }
  const filterBody = (b: BodyType) => {
    setFilters({ ...emptyFilters, bodies: [b] })
    goTo('cars')
  }

  return (
    <>
      <a
        href="#cars"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-accent focus:px-4 focus:py-3 focus:font-bold focus:text-ink"
      >
        Skip to available cars
      </a>
      <Navbar />
      <main>
        <Hero />
        <VehicleInventory
          filters={filters}
          onFiltersChange={setFilters}
          onClear={() => setFilters(emptyFilters)}
          onDetails={setSelected}
          onEnquire={enquire}
        />
        <FeaturedBrands onSelect={filterBrand} />
        <WhyMotora />
        <About />
        <HowItWorks />
        <Testimonials />
        <CtaBanner />
        <Contact presetVehicleId={preset.id} presetNonce={preset.nonce} />
      </main>
      <Footer onBrand={filterBrand} onBody={filterBody} />

      <AnimatePresence>
        {selected && <VehicleDetails key={selected.id} vehicle={selected} onClose={close} onEnquire={enquire} />}
      </AnimatePresence>
    </>
  )
}
