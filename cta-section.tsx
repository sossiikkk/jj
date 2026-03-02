import { Phone, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center lg:px-16 lg:py-20">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-primary-foreground font-[family-name:var(--font-heading)] lg:text-4xl text-balance">
            Потрібні вантажники?
          </h2>
          <p className="mx-auto mb-10 max-w-lg text-lg leading-relaxed text-primary-foreground/80">
            Зателефонуйте або залиште заявку — ми приїдемо протягом години.
            Безкоштовна оцінка вартості робіт.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              asChild
            >
              <a href="#contact">
                Залишити заявку
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              asChild
            >
              <a href="tel:+380991234567">
                <Phone className="h-4 w-4" />
                +38 (099) 123-45-67
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
