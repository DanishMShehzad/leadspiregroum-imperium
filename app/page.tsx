import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Link from "next/link"
import { ServiceCard } from "@/components/service-card"
import { ProductCard } from "@/components/product-card"
import { products as catalog } from "@/lib/products"

export default function HomePage() {
  return (
    <main>
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <img src="/images/leadspire-logo.png" alt="Leadspire Group logo" className="mx-auto mb-6 h-16 w-auto" />
          <h1 className="text-balance text-3xl font-bold md:text-5xl">
            Building financial freedom with discipline, perseverance, and ownership
          </h1>
          <p className="mt-4 text-foreground/80">
            We invest and operate across Real Estate, Car Rentals, Asset Management, and E‑Commerce — and we’re building
            technology products next.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/services"
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Explore Services
            </Link>
            <Link
              href="/shop"
              className="rounded-md border border-border px-5 py-2.5 text-sm font-semibold hover:border-primary"
            >
              Visit Shop
            </Link>
            <a
              href="#contact"
              className="rounded-md border border-border px-5 py-2.5 text-sm font-semibold hover:border-primary"
            >
              Let’s connect
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-services" className="mx-auto max-w-6xl px-4 pb-12">
        <h2 id="featured-services" className="mb-6 text-2xl font-semibold text-primary">
          Featured Services
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ServiceCard
            title="Real Estate"
            description="Buy-and-hold, rehab, and cash-flow-first opportunities."
            href="/services/real-estate"
          />
          <ServiceCard
            title="Car Rentals"
            description="Fleet operations focused on utilization and unit economics."
            href="/services/car-rentals"
          />
          <ServiceCard
            title="Asset Management"
            description="Capital allocation and risk-adjusted growth across vehicles."
            href="/services/asset-management"
          />
          <ServiceCard
            title="E‑Commerce"
            description="Lean DTC systems and marketplace storefront operations."
            href="/services/e-commerce"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-3 text-2xl font-semibold text-primary">Who we are</h2>
            <p className="text-pretty text-foreground/85">
              Leadspire Group was established in 2021 with the goal of building financial freedom. We firmly believe
              discipline, perseverance along with ownership will build the foundation we need to fulfill our goal. As
              serial entrepreneurs we have chosen many different avenues to pursue the growth of our wealth. We are
              invested Real Estate, Car Rentals, Asset Management & E‑Commerce. We are also working on developing
              Technology Products. If you are like minded with experience in any of these industries we would love to
              connect and build the network. If you do not have any experience we would still love to connect and help
              you along your journey as well. Lets connect.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-3 text-2xl font-semibold text-primary">Services</h2>
            <ul className="space-y-2 text-foreground/85">
              <li>
                <Link className="hover:text-primary" href="/services/real-estate">
                  Real Estate
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary" href="/services/car-rentals">
                  Car Rentals
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary" href="/services/asset-management">
                  Asset Management
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary" href="/services/e-commerce">
                  E‑Commerce
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="our-edge" className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 id="our-edge" className="mb-6 text-2xl font-semibold text-primary">
            Our Edge
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold">Ownership Mindset</h3>
              <p className="text-foreground/80">
                We operate like owners. Discipline and accountability compound into durable outcomes.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold">Disciplined Growth</h3>
              <p className="text-foreground/80">
                Measurable targets, playbooks, and review cycles ensure we scale with intention.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-2 text-lg font-semibold">Network & Mentorship</h3>
              <p className="text-foreground/80">
                We collaborate with operators and invite newcomers to learn, build, and grow with us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="by-the-numbers" className="mx-auto max-w-6xl px-4 py-12">
        <h2 id="by-the-numbers" className="mb-6 text-2xl font-semibold text-primary">
          By the Numbers
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-border bg-card p-5 text-center">
            <p className="text-3xl font-bold text-primary">2021</p>
            <p className="mt-1 text-sm text-foreground/70">Year founded</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 text-center">
            <p className="text-3xl font-bold text-primary">4</p>
            <p className="mt-1 text-sm text-foreground/70">Business verticals</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 text-center">
            <p className="text-3xl font-bold text-primary">100%</p>
            <p className="mt-1 text-sm text-foreground/70">Ownership mentality</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 text-center">
            <p className="text-3xl font-bold text-primary">Open</p>
            <p className="mt-1 text-sm text-foreground/70">To collaborate & mentor</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="from-the-shop" className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex items-end justify-between">
          <h2 id="from-the-shop" className="mb-6 text-2xl font-semibold text-primary">
            From the Shop
          </h2>
          <a href="/shop" className="mb-6 text-sm font-semibold text-primary hover:opacity-90">
            View all
          </a>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard {...catalog[0]} />
          <ProductCard {...catalog[1]} />
          <ProductCard {...catalog[2]} />
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-3 text-2xl font-semibold text-primary">Contact</h2>
          <address className="not-italic leading-6 text-foreground/85">
            18121 E Hampden Ave
            <br />
            Unit C-777
            <br />
            Aurora, CO 80013
          </address>
          <div className="mt-4 space-y-1">
            <p>
              Phone:{" "}
              <a className="hover:text-primary" href="tel:+17202955444">
                720-295-5444
              </a>
            </p>
            <p>
              Phone:{" "}
              <a className="hover:text-primary" href="tel:+17202957444">
                720-295-7444
              </a>
            </p>
            <p>
              Email:{" "}
              <a className="hover:text-primary" href="mailto:admin@leadspiregroup.com">
                admin@leadspiregroup.com
              </a>
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
