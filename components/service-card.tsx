import Link from "next/link"

export function ServiceCard({
  title,
  description,
  href,
}: {
  title: string
  description: string
  href: string
}) {
  return (
    <Link
      href={href}
      className="block rounded-lg border border-border bg-card p-5 transition hover:border-primary"
      aria-label={title}
    >
      <h3 className="mb-2 text-lg font-semibold text-primary">{title}</h3>
      <p className="text-sm text-foreground/80">{description}</p>
    </Link>
  )
}
