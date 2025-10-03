import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Link from "next/link"

export default function AssetManagementPage() {
  return (
    <main>
      <SiteHeader />
      <section className="relative isolate overflow-hidden bg-muted/10">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-primary">Asset Management</h1>
              <p className="mt-4 text-foreground/85">
                We deploy capital through a disciplined, repeatable process emphasizing risk control, liquidity, and
                durable returns.
              </p>
              <ul className="mt-6 grid gap-2 text-foreground/85">
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Portfolio construction & monitoring
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Downside protection & hedging
                </li>
                <li className="flex items-start gap-3">
                  <span className="h-2 w-2 translate-y-2 rounded-full bg-primary" />
                  Transparent reporting cadence
                </li>
              </ul>
            </div>
            <div className="rounded-lg border bg-background p-2">
              <img
                alt="Leadspire asset management"
                className="h-64 w-full rounded-md object-cover"
                src="/financial-charts-with-measured-growth-on-dark-back.jpg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-primary">Our Framework</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">1. Define Mandate</h3>
            <p className="mt-2 text-foreground/85">Objectives, constraints, and risk budget align all decisions.</p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">2. Allocate & Rebalance</h3>
            <p className="mt-2 text-foreground/85">
              Evidence‑based allocations with systematic rebalancing and risk checks.
            </p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">3. Review & Report</h3>
            <p className="mt-2 text-foreground/85">Transparent reporting, KPI tracking, and continuous improvement.</p>
          </div>
        </div>
      </section>

      <section className="bg-muted/10">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold text-primary">By the Numbers</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">Risk‑First</div>
              <div className="mt-1 text-sm text-foreground/70">Capital Preservation</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">Rules‑Based</div>
              <div className="mt-1 text-sm text-foreground/70">Repeatable Process</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">Diversified</div>
              <div className="mt-1 text-sm text-foreground/70">Multi‑Asset Approach</div>
            </div>
            <div className="rounded-lg border bg-background p-6 text-center">
              <div className="text-3xl font-bold text-primary">Transparent</div>
              <div className="mt-1 text-sm text-foreground/70">Clear Reporting</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold text-primary">FAQs</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">What is your investment horizon?</h3>
            <p className="mt-2 text-foreground/85">
              Typically medium‑to‑long term with liquidity considerations matched to goals.
            </p>
          </div>
          <div className="rounded-lg border bg-background p-6">
            <h3 className="font-semibold">How do you report performance?</h3>
            <p className="mt-2 text-foreground/85">
              Standardized KPIs and periodic reviews, including risk metrics, not just returns.
            </p>
          </div>
        </div>
        <div className="mt-10">
          <Link
            href="/#contact"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Request a review
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
