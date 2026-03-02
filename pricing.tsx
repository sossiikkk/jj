import { Check, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Базовий",
    description: "Для невеликих завдань",
    price: "250",
    unit: "грн/год",
    features: [
      "1 вантажник",
      "Допомога з навантаженням",
      "Перенесення речей",
      "Виїзд протягом 2 годин",
    ],
    popular: false,
  },
  {
    name: "Переїзд",
    description: "Найпопулярніший варіант",
    price: "800",
    unit: "грн/год",
    features: [
      "2 вантажники",
      "Пакування та захист речей",
      "Збирання/розбирання меблів",
      "Виїзд протягом 1 години",
      "Матеріали для пакування",
      "Страхування майна",
    ],
    popular: true,
  },
  {
    name: "Комерційний",
    description: "Для бізнесу та великих об'ємів",
    price: "1500",
    unit: "грн/год",
    features: [
      "4+ вантажники",
      "Офісні та складські переїзди",
      "Спеціальне обладнання",
      "Пріоритетний виїзд",
      "Повне пакування",
      "Розширена страховка",
    ],
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Тарифи
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground font-[family-name:var(--font-heading)] lg:text-4xl text-balance">
            Прозорі ціни без сюрпризів
          </h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
            Обирайте тариф під ваше завдання. Фінальну вартість озвучуємо після
            оцінки обсягу робіт.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                plan.popular
                  ? "border-primary bg-card shadow-xl shadow-primary/10"
                  : "border-border bg-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5">
                    <Star className="h-3.5 w-3.5 fill-primary-foreground text-primary-foreground" />
                    <span className="text-xs font-semibold text-primary-foreground">
                      Популярний
                    </span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground font-[family-name:var(--font-heading)]">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold text-foreground font-[family-name:var(--font-heading)]">
                  {plan.price}
                </span>
                <span className="ml-2 text-sm text-muted-foreground">
                  {plan.unit}
                </span>
              </div>

              <ul className="mb-8 flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                  asChild
                >
                  <a href="#contact">Замовити</a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
