import { SEO } from '@components/common'
import { Hero, StatsBar, AboutPreview, DepartmentsGrid, FacilitiesGrid, EventsCarousel, PlacementsShowcase, Testimonials, NewsTicker, CTASection } from '@components/sections'
import { OrganizationSchema } from '@components/common/SEO'

export default function Home() {
  return (
    <>
      <SEO
        structuredData={OrganizationSchema()}
      />
      <Hero />
      <StatsBar />
      <AboutPreview />
      <DepartmentsGrid />
      <FacilitiesGrid />
      <EventsCarousel />
      <PlacementsShowcase />
      <Testimonials />
      <NewsTicker />
      <CTASection />
    </>
  )
}