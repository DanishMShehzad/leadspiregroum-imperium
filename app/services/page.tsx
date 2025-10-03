import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ServiceCard } from "@/components/service-card"

export default function ServicesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="mb-6 text-3xl font-bold">Our Services</h1>
        <div className="grid gap-6 sm:grid-cols-2">
          <ServiceCard
            title="Real Estate"
            description="Acquisition, value-add strategies, and long-term holdings for resilient returns."
            href="/services/real-estate"
          />
          <ServiceCard
            title="Car Rentals"
            description="Fleet operations with disciplined utilization and market-driven pricing."
            href="/services/car-rentals"
          />
          <ServiceCard
            title="Asset Management"
            description="Principled capital allocation and diligent risk management."
            href="/services/asset-management"
          />
          <ServiceCard
            title="E‑Commerce"
            description="Product sourcing, branding, and scalable digital storefronts."
            href="/services/e-commerce"
          />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
