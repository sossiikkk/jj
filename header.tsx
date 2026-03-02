"use client"

import { useState } from "react"
import { Phone, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Послуги", href: "#services" },
  { label: "Переваги", href: "#advantages" },
  { label: "Ціни", href: "#pricing" },
  { label: "Відгуки", href: "#testimonials" },
  { label: "Контакти", href: "#contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-bold text-primary-foreground">В</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold leading-tight text-foreground font-[family-name:var(--font-heading)]">
                ВАНТАЖНИКИ
              </span>
              <span className="text-xs leading-tight text-muted-foreground">Дніпро</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="tel:+380991234567"
              className="flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              <Phone className="h-4 w-4 text-primary" />
              +38 (099) 123-45-67
            </a>
            <Button asChild>
              <a href="#contact">Замовити</a>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Закрити меню" : "Відкрити меню"}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <nav className="mx-auto max-w-7xl px-4 py-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 border-t border-border pt-4">
                <a
                  href="tel:+380991234567"
                  className="mb-3 flex items-center gap-2 px-3 text-sm font-semibold text-foreground"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  +38 (099) 123-45-67
                </a>
                <Button className="w-full" asChild>
                  <a href="#contact">Замовити</a>
                </Button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
