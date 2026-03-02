import { Clock, Shield, BadgeDollarSign, Users, ThumbsUp, Headphones } from "lucide-react"

const advantages = [
  {
    icon: Clock,
    title: "Виїзд за 1 годину",
    description: "Оперативний виїзд бригади вантажників протягом години після підтвердження замовлення.",
  },
  {
    icon: Shield,
    title: "Гарантія збереження",
    description: "Відповідаємо за збереження ваших речей під час навантаження, транспортування та розвантаження.",
  },
  {
    icon: BadgeDollarSign,
    title: "Чесні ціни",
    description: "Прозоре ціноутворення без прихованих платежів. Вартість озвучуємо до початку робіт.",
  },
  {
    icon: Users,
    title: "Досвідчена команда",
    description: "Кожен вантажник має мінімум 3 роки досвіду роботи з переїздами та вантажними операціями.",
  },
  {
    icon: ThumbsUp,
    title: "Акуратна робота",
    description: "Використовуємо пакувальні матеріали, ремені та спеціальне обладнання для захисту речей.",
  },
  {
    icon: Headphones,
    title: "Підтримка 24/7",
    description: "Приймаємо замовлення цілодобово. Працюємо без вихідних та свят.",
  },
]

export function Advantages() {
  return (
    <section id="advantages" className="bg-foreground py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            Чому ми
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-primary-foreground font-[family-name:var(--font-heading)] lg:text-4xl text-balance">
            Наші переваги
          </h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-primary-foreground/70">
            Ми цінуємо довіру кожного клієнта та працюємо так, щоб ви
            рекомендували нас друзям.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {advantages.map((advantage) => (
            <div
              key={advantage.title}
              className="flex gap-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/10 text-accent">
                <advantage.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold text-primary-foreground font-[family-name:var(--font-heading)]">
                  {advantage.title}
                </h3>
                <p className="text-sm leading-relaxed text-primary-foreground/60">
                  {advantage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
