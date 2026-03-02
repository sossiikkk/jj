import Image from "next/image"
import { Phone, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 lg:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-movers.jpg"
          alt="Професійні вантажники за роботою"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex min-h-[85vh] flex-col items-start justify-center py-20 lg:max-w-2xl lg:py-32">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5">
            <span className="text-xs font-medium tracking-wide text-primary-foreground/90">
              Працюємо по всьому Дніпру та області
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-primary-foreground font-[family-name:var(--font-heading)] md:text-5xl lg:text-6xl text-balance">
            Професійні вантажники у Дніпрі
          </h1>

          <p className="mb-10 max-w-lg text-lg leading-relaxed text-primary-foreground/80">
            Квартирні та офісні переїзди, навантаження та розвантаження, перенесення
            важких речей. Працюємо швидко, акуратно та за доступними цінами.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button size="lg" className="gap-2 text-base" asChild>
              <a href="#contact">
                Замовити вантажників
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 border-primary-foreground/30 bg-transparent text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              asChild
            >
              <a href="tel:+380991234567">
                <Phone className="h-4 w-4" />
                Зателефонувати
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-primary-foreground/20 pt-8">
            <div>
              <p className="text-3xl font-bold text-primary-foreground font-[family-name:var(--font-heading)] lg:text-4xl">
                7+
              </p>
              <p className="mt-1 text-sm text-primary-foreground/70">Років досвіду</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-foreground font-[family-name:var(--font-heading)] lg:text-4xl">
                3000+
              </p>
              <p className="mt-1 text-sm text-primary-foreground/70">Виконаних замовлень</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-foreground font-[family-name:var(--font-heading)] lg:text-4xl">
                98%
              </p>
              <p className="mt-1 text-sm text-primary-foreground/70">Задоволених клієнтів</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
