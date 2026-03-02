import { Phone, MapPin } from "lucide-react"

const links = [
  { label: "Послуги", href: "#services" },
  { label: "Переваги", href: "#advantages" },
  { label: "Ціни", href: "#pricing" },
  { label: "Відгуки", href: "#testimonials" },
  { label: "Контакти", href: "#contact" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">В</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold leading-tight text-foreground font-[family-name:var(--font-heading)]">
                  ВАНТАЖНИКИ
                </span>
                <span className="text-xs leading-tight text-muted-foreground">Дніпро</span>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Професійна команда вантажників у Дніпрі. Швидко, надійно та за
              доступними цінами.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground font-[family-name:var(--font-heading)]">
              Навігація
            </h4>
            <nav className="flex flex-col gap-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground font-[family-name:var(--font-heading)]">
              Контакти
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+380991234567"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4 text-primary" />
                +38 (099) 123-45-67
              </a>
              <a
                href="tel:+380671234567"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4 text-primary" />
                +38 (067) 123-45-67
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                м. Дніпро та область
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            {'2026 Вантажники Дніпро. Всі права захищені.'}
          </p>
        </div>
      </div>
    </footer>
  )
}
